"use client";

import { useState, useEffect, useCallback } from "react";
import { Block } from "../components/Block";
import type { BlockComponent } from "../types";
import {
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  RefreshCw,
  Loader2,
  ExternalLink,
  ChevronDown,
} from "lucide-react";
import type {
  BillionaireWealthBlockProps,
  BillionaireProfile,
  BillionaireLatest,
} from "./types";
import { POPULAR_BILLIONAIRES } from "./types";

const API_BASE =
  "https://raw.githubusercontent.com/komed3/rtb-api/main/api/profile";

/** Format large numbers as currency (e.g., $450.2B) */
function formatWealth(value: number): string {
  if (value >= 1e12) {
    return `$${(value / 1e12).toFixed(2)}T`;
  }
  if (value >= 1e9) {
    return `$${(value / 1e9).toFixed(1)}B`;
  }
  if (value >= 1e6) {
    return `$${(value / 1e6).toFixed(1)}M`;
  }
  return `$${value.toLocaleString()}`;
}

/** Format change as +/- amount */
function formatChange(value: number): string {
  const prefix = value >= 0 ? "+" : "";
  if (Math.abs(value) >= 1e9) {
    return `${prefix}$${(value / 1e9).toFixed(2)}B`;
  }
  if (Math.abs(value) >= 1e6) {
    return `${prefix}$${(value / 1e6).toFixed(1)}M`;
  }
  return `${prefix}$${value.toLocaleString()}`;
}

/** Calculate meter fill percentage (max at $2T reference) */
function getMeterPercentage(networthInMillions: number): number {
  const maxReference = 2000000; // $2T in millions as 100%
  return Math.min((networthInMillions / maxReference) * 100, 100);
}

export const BillionaireWealthBlock: BlockComponent<BillionaireWealthBlockProps> = ({
  billionaireUri = "elon-musk",
  refreshInterval = 60000,
  onRemove,
}) => {
  const [profile, setProfile] = useState<BillionaireProfile | null>(null);
  const [latest, setLatest] = useState<BillionaireLatest | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [refreshHover, setRefreshHover] = useState(false);
  const [selectedUri, setSelectedUri] = useState(billionaireUri);
  const [showDropdown, setShowDropdown] = useState(false);

  const fetchData = useCallback(
    async (showRefreshing = false) => {
      if (showRefreshing) setIsRefreshing(true);

      try {
        // Fetch both profile info and latest data
        const [profileRes, latestRes] = await Promise.all([
          fetch(`${API_BASE}/${selectedUri}/info`),
          fetch(`${API_BASE}/${selectedUri}/latest`),
        ]);

        if (!profileRes.ok || !latestRes.ok) {
          throw new Error(`HTTP ${profileRes.status || latestRes.status}`);
        }

        const profileData = await profileRes.json();
        const latestData = await latestRes.json();

        setProfile(profileData);
        setLatest(latestData);
        setError(null);
        setLastUpdated(new Date());
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch data");
      } finally {
        setIsLoading(false);
        setIsRefreshing(false);
      }
    },
    [selectedUri]
  );

  // Initial fetch and when selection changes
  useEffect(() => {
    setIsLoading(true);
    fetchData();
  }, [fetchData]);

  // Polling
  useEffect(() => {
    if (refreshInterval <= 0) return;

    const interval = setInterval(() => {
      fetchData(false);
    }, refreshInterval);

    return () => clearInterval(interval);
  }, [fetchData, refreshInterval]);

  const handleRefresh = () => {
    fetchData(true);
  };

  const handleSelectBillionaire = (uri: string) => {
    setSelectedUri(uri);
    setShowDropdown(false);
  };

  // Convert from millions to dollars for display, handle null change
  const dailyChangeInMillions = latest?.change?.day ?? 0;
  const dailyChange = dailyChangeInMillions * 1e6; // Convert to dollars
  const isPositive = dailyChange >= 0;
  const meterPercentage = latest ? getMeterPercentage(latest.networth) : 0;
  const networthInDollars = latest ? latest.networth * 1e6 : 0;

  return (
    <Block
      title="Billionaire Wealth"
      icon={<TrendingUp size={14} />}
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
          title="Refresh data"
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
            <p className="text-sm text-accent-red">Failed to load data</p>
            <p className="text-xs mt-1 text-muted">{error}</p>
            <button
              onClick={handleRefresh}
              className="mt-3 px-3 py-1 text-xs rounded transition-colors bg-surface-secondary hover:bg-surface-hover text-primary"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Content */}
        {profile && latest && !isLoading && !error && (
          <>
            {/* Billionaire Selector */}
            <div className="relative">
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="w-full p-2 rounded-lg bg-surface-secondary hover:bg-surface-hover transition-colors flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <span className="text-xs px-1.5 py-0.5 rounded bg-accent-cyan/10 text-accent-cyan font-mono">
                    #{latest.rank}
                  </span>
                  <span className="text-sm font-medium text-primary">
                    {profile.name}
                  </span>
                </div>
                <ChevronDown
                  size={14}
                  className={`text-muted transition-transform ${showDropdown ? "rotate-180" : ""}`}
                />
              </button>

              {/* Dropdown */}
              {showDropdown && (
                <div className="absolute top-full left-0 right-0 mt-1 py-1 rounded-lg bg-surface-secondary border border-border-primary z-10 max-h-48 overflow-y-auto">
                  {POPULAR_BILLIONAIRES.map((b) => (
                    <button
                      key={b.uri}
                      onClick={() => handleSelectBillionaire(b.uri)}
                      className={`w-full px-3 py-2 text-left text-sm transition-colors hover:bg-surface-hover ${
                        b.uri === selectedUri
                          ? "text-accent-cyan"
                          : "text-primary"
                      }`}
                    >
                      {b.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Wealth Meter */}
            <div className="p-4 rounded-lg bg-surface-secondary border border-border-primary">
              {/* Net Worth Display */}
              <div className="text-center mb-4">
                <div className="text-3xl font-bold text-primary">
                  {formatWealth(networthInDollars)}
                </div>
                <div className="text-xs text-muted mt-1">Net Worth</div>
              </div>

              {/* Meter Bar */}
              <div className="relative h-4 rounded-full bg-surface-hover overflow-hidden mb-3">
                <div
                  className="absolute inset-y-0 left-0 rounded-full transition-all duration-500"
                  style={{
                    width: `${meterPercentage}%`,
                    background: `linear-gradient(90deg, var(--color-accent-cyan) 0%, var(--color-accent-pink) 100%)`,
                  }}
                />
                {/* Meter Scale Marks */}
                <div className="absolute inset-0 flex justify-between px-1 items-center pointer-events-none">
                  {[0, 25, 50, 75, 100].map((mark) => (
                    <div
                      key={mark}
                      className="w-px h-2 bg-surface-primary opacity-50"
                    />
                  ))}
                </div>
              </div>

              {/* Meter Scale Labels */}
              <div className="flex justify-between text-[10px] text-muted mb-4">
                <span>$0</span>
                <span>$500B</span>
                <span>$1T</span>
                <span>$1.5T</span>
                <span>$2T</span>
              </div>

              {/* Daily Change */}
              <div
                className={`flex items-center justify-center gap-2 p-2 rounded-lg ${
                  isPositive ? "bg-accent-green/10" : "bg-accent-red/10"
                }`}
              >
                {isPositive ? (
                  <TrendingUp
                    size={16}
                    className="text-accent-green"
                  />
                ) : (
                  <TrendingDown size={16} className="text-accent-red" />
                )}
                <span
                  className={`text-sm font-medium ${
                    isPositive ? "text-accent-green" : "text-accent-red"
                  }`}
                >
                  {formatChange(dailyChange)} today
                </span>
              </div>
            </div>

            {/* Additional Stats */}
            {latest.change && (latest.change.week !== undefined ||
              latest.change.ytd !== undefined) && (
              <div className="grid grid-cols-2 gap-2 text-xs">
                {latest.change.week !== undefined && (
                  <div className="p-2 rounded bg-surface-secondary">
                    <div className="text-muted mb-1">7 Day</div>
                    <div
                      className={`font-medium ${
                        latest.change.week >= 0
                          ? "text-accent-green"
                          : "text-accent-red"
                      }`}
                    >
                      {formatChange(latest.change.week * 1e6)}
                    </div>
                  </div>
                )}
                {latest.change.ytd !== undefined && (
                  <div className="p-2 rounded bg-surface-secondary">
                    <div className="text-muted mb-1">YTD</div>
                    <div
                      className={`font-medium ${
                        latest.change.ytd >= 0
                          ? "text-accent-green"
                          : "text-accent-red"
                      }`}
                    >
                      {formatChange(latest.change.ytd * 1e6)}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Source Footer */}
            <div className="flex items-center justify-between pt-2 border-t border-border-primary">
              <div className="text-[10px] text-muted">
                Source: Forbes via RTB
                {lastUpdated && (
                  <span className="ml-2">
                    Updated {lastUpdated.toLocaleTimeString()}
                  </span>
                )}
              </div>
              <a
                href={`https://realtimebillionaires.de/profile/${selectedUri}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] hover:underline flex items-center gap-1 text-accent-cyan"
              >
                View Profile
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
BillionaireWealthBlock.metadata = {
  id: "billionaire-wealth",
  name: "Billionaire Wealth Meter",
  description:
    "Real-time billionaire net worth tracker with visual wealth meter - data from Forbes via RTB",
  author: "crisp-community",
  version: "1.0.0",
  category: "community",
  tags: ["finance", "wealth", "billionaires", "live-data", "meter"],
  dependencies: {
    dataProviders: [],
    features: [],
  },
  layout: {
    minWidth: 3,
    minHeight: 3,
    defaultWidth: 4,
    defaultHeight: 4,
  },
};
