"use client";

import { useState, useEffect, useCallback } from "react";
import { Block } from "../components/Block";
import type { BlockComponent } from "../types";
import {
  Building2,
  AlertTriangle,
  CheckCircle,
  Clock,
  XCircle,
  ExternalLink,
  RefreshCw,
  Loader2,
} from "lucide-react";
import type { FederalStatusBlockProps, FederalOperatingStatus } from "./types";

const OPM_API_URL = "https://www.opm.gov/json/operatingstatus.json";
const DEFAULT_MARKET_SLUG =
  "will-there-be-another-us-government-shutdown-by-january-31";

/**
 * Get status icon and color based on OPM status
 */
function getStatusDisplay(status: string, icon: string) {
  const iconLower = icon?.toLowerCase() || "";
  const statusLower = status?.toLowerCase() || "";

  if (
    iconLower.includes("closed") ||
    statusLower.includes("closed") ||
    statusLower.includes("shutdown")
  ) {
    return {
      icon: XCircle,
      colorClass: "text-accent-red",
      bgClass: "bg-accent-red/10",
      label: "Closed",
    };
  }

  if (iconLower.includes("delay") || statusLower.includes("delay")) {
    return {
      icon: Clock,
      colorClass: "text-accent-yellow",
      bgClass: "bg-accent-yellow/10",
      label: "Delayed",
    };
  }

  if (
    iconLower.includes("early") ||
    statusLower.includes("early") ||
    statusLower.includes("departure")
  ) {
    return {
      icon: AlertTriangle,
      colorClass: "text-accent-yellow",
      bgClass: "bg-accent-yellow/10",
      label: "Early Departure",
    };
  }

  if (iconLower.includes("open") || statusLower.includes("open")) {
    return {
      icon: CheckCircle,
      colorClass: "text-accent-green",
      bgClass: "bg-accent-green/10",
      label: "Open",
    };
  }

  // Default/unknown status
  return {
    icon: AlertTriangle,
    colorClass: "text-muted",
    bgClass: "bg-muted/10",
    label: status || "Unknown",
  };
}

export const FederalStatusBlock: BlockComponent<FederalStatusBlockProps> = ({
  marketSlug = DEFAULT_MARKET_SLUG,
  onMarketClick,
  onRemove,
  refreshInterval = 60000,
}) => {
  const [status, setStatus] = useState<FederalOperatingStatus | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [refreshHover, setRefreshHover] = useState(false);
  const [marketHover, setMarketHover] = useState(false);

  const fetchStatus = useCallback(async (showRefreshing = false) => {
    if (showRefreshing) setIsRefreshing(true);

    try {
      const response = await fetch(OPM_API_URL);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      setStatus(data);
      setError(null);
      setLastUpdated(new Date());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch status");
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  // Initial fetch
  useEffect(() => {
    fetchStatus();
  }, [fetchStatus]);

  // Polling
  useEffect(() => {
    if (refreshInterval <= 0) return;

    const interval = setInterval(() => {
      fetchStatus(false);
    }, refreshInterval);

    return () => clearInterval(interval);
  }, [fetchStatus, refreshInterval]);

  const handleMarketClick = () => {
    if (onMarketClick) {
      onMarketClick(marketSlug);
    }
  };

  const handleRefresh = () => {
    fetchStatus(true);
  };

  const statusDisplay = status
    ? getStatusDisplay(status.StatusSummary, status.Icon)
    : null;
  const StatusIcon = statusDisplay?.icon || AlertTriangle;

  return (
    <Block
      title="Federal Gov Status"
      icon={<Building2 size={14} />}
      onRemove={onRemove}
      headerRight={
        <button
          onClick={handleRefresh}
          disabled={isRefreshing}
          onMouseEnter={() => setRefreshHover(true)}
          onMouseLeave={() => setRefreshHover(false)}
          className={`p-1 rounded transition-colors disabled:opacity-50 ${
            refreshHover
              ? "text-primary bg-surface-hover"
              : "text-muted bg-transparent"
          }`}
          title="Refresh status"
        >
          <RefreshCw size={12} className={isRefreshing ? "animate-spin" : ""} />
        </button>
      }
    >
      <div className="space-y-3">
        {/* Loading State */}
        {isLoading && (
          <div className="flex items-center justify-center py-8">
            <Loader2 size={24} className="animate-spin text-muted" />
          </div>
        )}

        {/* Error State */}
        {error && !isLoading && (
          <div className="flex flex-col items-center justify-center py-6 text-center">
            <AlertTriangle size={24} className="mb-2 text-accent-red" />
            <p className="text-sm text-accent-red">Failed to load status</p>
            <p className="text-xs mt-1 text-muted">{error}</p>
            <button
              onClick={handleRefresh}
              className="mt-3 px-3 py-1 text-xs rounded transition-colors bg-surface-secondary hover:bg-surface-hover text-primary"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Status Display */}
        {status && !isLoading && !error && statusDisplay && (
          <>
            {/* Main Status Card */}
            <div
              className={`p-4 rounded-lg border border-border-primary ${statusDisplay.bgClass}`}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className={`p-2 rounded-full ${statusDisplay.bgClass}`}>
                  <StatusIcon size={24} className={statusDisplay.colorClass} />
                </div>
                <div>
                  <div className={`text-lg font-bold ${statusDisplay.colorClass}`}>
                    {status.StatusSummary}
                  </div>
                  <div className="text-xs text-muted">{status.Location}</div>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-secondary">
                {status.ShortStatusMessage}
              </p>
            </div>

            {/* Details */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-2 rounded bg-surface-secondary">
                <div className="mb-1 text-muted">Applies To</div>
                <div className="font-medium text-primary">
                  {status.AppliesTo}
                </div>
              </div>
              <div className="p-2 rounded bg-surface-secondary">
                <div className="mb-1 text-muted">Status Type</div>
                <div className="font-medium text-primary">
                  {status.StatusType}
                </div>
              </div>
            </div>

            {/* Related Market Link */}
            {marketSlug && (
              <button
                onClick={handleMarketClick}
                onMouseEnter={() => setMarketHover(true)}
                onMouseLeave={() => setMarketHover(false)}
                className={`w-full p-3 rounded-lg border transition-colors text-left bg-surface-secondary ${
                  marketHover
                    ? "border-border-secondary"
                    : "border-border-primary"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[10px] uppercase mb-1 text-muted">
                      Related Market
                    </div>
                    <div
                      className={`text-sm ${marketHover ? "text-accent-cyan" : "text-primary"}`}
                    >
                      Government Shutdown by Jan 31?
                    </div>
                  </div>
                  <ExternalLink
                    size={14}
                    className={marketHover ? "text-accent-cyan" : "text-muted"}
                  />
                </div>
              </button>
            )}

            {/* OPM Source Link */}
            <div className="flex items-center justify-between pt-2 border-t border-border-primary">
              <div className="text-[10px] text-muted">
                Source: OPM.gov
                {lastUpdated && (
                  <span className="ml-2">
                    Updated {lastUpdated.toLocaleTimeString()}
                  </span>
                )}
              </div>
              <a
                href={status.Url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] hover:underline flex items-center gap-1 text-accent-cyan"
              >
                View Full Details
                <ExternalLink size={10} />
              </a>
            </div>
          </>
        )}
      </div>
    </Block>
  );
};

// Block metadata for registry
FederalStatusBlock.metadata = {
  id: "federal-status",
  name: "Federal Government Status",
  description:
    "Live federal government operating status from OPM.gov - useful for government shutdown markets",
  author: "crisp-community",
  version: "1.0.0",
  category: "community",
  tags: ["government", "shutdown", "politics", "live-data"],
  dependencies: {
    dataProviders: [],
    features: [],
  },
  layout: {
    minWidth: 3,
    minHeight: 2,
    defaultWidth: 4,
    defaultHeight: 3,
  },
  // Auto-show for government shutdown market
  targeting: {
    eventSlugs: ["will-there-be-another-us-government-shutdown-by-january-31"],
  },
};
