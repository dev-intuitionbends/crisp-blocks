'use client';

import { useState, useEffect, useCallback, CSSProperties } from 'react';
import { Block, BlockComponent } from '@crisp-blocks/core';
import {
  Building2,
  AlertTriangle,
  CheckCircle,
  Clock,
  XCircle,
  ExternalLink,
  RefreshCw,
  Loader2,
} from 'lucide-react';
import type { FederalStatusBlockProps, FederalOperatingStatus } from './types';

const OPM_API_URL = 'https://www.opm.gov/json/operatingstatus.json';
const DEFAULT_MARKET_SLUG = 'will-there-be-another-us-government-shutdown-by-january-31';

/**
 * Get status icon and color based on OPM status
 */
function getStatusDisplay(status: string, icon: string) {
  const iconLower = icon?.toLowerCase() || '';
  const statusLower = status?.toLowerCase() || '';

  if (iconLower.includes('closed') || statusLower.includes('closed') || statusLower.includes('shutdown')) {
    return {
      icon: XCircle,
      color: 'var(--crisp-accent-red)',
      bgColor: 'rgba(248, 113, 113, 0.1)',
      label: 'Closed',
    };
  }

  if (iconLower.includes('delay') || statusLower.includes('delay')) {
    return {
      icon: Clock,
      color: 'var(--crisp-accent-yellow)',
      bgColor: 'rgba(250, 204, 21, 0.1)',
      label: 'Delayed',
    };
  }

  if (iconLower.includes('early') || statusLower.includes('early') || statusLower.includes('departure')) {
    return {
      icon: AlertTriangle,
      color: 'var(--crisp-accent-yellow)',
      bgColor: 'rgba(250, 204, 21, 0.1)',
      label: 'Early Departure',
    };
  }

  if (iconLower.includes('open') || statusLower.includes('open')) {
    return {
      icon: CheckCircle,
      color: 'var(--crisp-accent-green)',
      bgColor: 'rgba(74, 222, 128, 0.1)',
      label: 'Open',
    };
  }

  // Default/unknown status
  return {
    icon: AlertTriangle,
    color: 'var(--crisp-text-muted)',
    bgColor: 'rgba(102, 102, 102, 0.1)',
    label: status || 'Unknown',
  };
}

// Reusable styles using CSS variables
const styles = {
  textMuted: { color: 'var(--crisp-text-muted)' } as CSSProperties,
  textSecondary: { color: 'var(--crisp-text-secondary)' } as CSSProperties,
  textPrimary: { color: 'var(--crisp-text-primary)' } as CSSProperties,
  textAccentRed: { color: 'var(--crisp-accent-red)' } as CSSProperties,
  textAccentCyan: { color: 'var(--crisp-accent-cyan)' } as CSSProperties,
  bgSecondary: { backgroundColor: 'var(--crisp-surface-secondary)' } as CSSProperties,
  bgHover: { backgroundColor: 'var(--crisp-surface-hover)' } as CSSProperties,
  borderPrimary: { borderColor: 'var(--crisp-border-primary)' } as CSSProperties,
  borderSecondary: { borderColor: 'var(--crisp-border-secondary)' } as CSSProperties,
};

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
      setError(err instanceof Error ? err.message : 'Failed to fetch status');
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

  const statusDisplay = status ? getStatusDisplay(status.StatusSummary, status.Icon) : null;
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
          className="p-1 rounded transition-colors disabled:opacity-50"
          style={{
            color: refreshHover ? 'var(--crisp-text-primary)' : 'var(--crisp-text-muted)',
            backgroundColor: refreshHover ? 'var(--crisp-surface-hover)' : 'transparent',
          }}
          title="Refresh status"
        >
          <RefreshCw size={12} className={isRefreshing ? 'animate-spin' : ''} />
        </button>
      }
    >
      <div className="space-y-3">
        {/* Loading State */}
        {isLoading && (
          <div className="flex items-center justify-center py-8">
            <Loader2 size={24} className="animate-spin" style={styles.textMuted} />
          </div>
        )}

        {/* Error State */}
        {error && !isLoading && (
          <div className="flex flex-col items-center justify-center py-6 text-center">
            <AlertTriangle size={24} className="mb-2" style={styles.textAccentRed} />
            <p className="text-sm" style={styles.textAccentRed}>Failed to load status</p>
            <p className="text-xs mt-1" style={styles.textMuted}>{error}</p>
            <button
              onClick={handleRefresh}
              className="mt-3 px-3 py-1 text-xs rounded transition-colors"
              style={styles.bgSecondary}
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
              className="p-4 rounded-lg border"
              style={{
                backgroundColor: statusDisplay.bgColor,
                borderColor: 'var(--crisp-border-primary)',
              }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="p-2 rounded-full"
                  style={{ backgroundColor: statusDisplay.bgColor }}
                >
                  <StatusIcon size={24} style={{ color: statusDisplay.color }} />
                </div>
                <div>
                  <div
                    className="text-lg font-bold"
                    style={{ color: statusDisplay.color }}
                  >
                    {status.StatusSummary}
                  </div>
                  <div className="text-xs" style={styles.textMuted}>
                    {status.Location}
                  </div>
                </div>
              </div>

              <p className="text-sm leading-relaxed" style={styles.textSecondary}>
                {status.ShortStatusMessage}
              </p>
            </div>

            {/* Details */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-2 rounded" style={styles.bgSecondary}>
                <div className="mb-1" style={styles.textMuted}>Applies To</div>
                <div className="font-medium" style={styles.textPrimary}>
                  {status.AppliesTo}
                </div>
              </div>
              <div className="p-2 rounded" style={styles.bgSecondary}>
                <div className="mb-1" style={styles.textMuted}>Status Type</div>
                <div className="font-medium" style={styles.textPrimary}>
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
                className="w-full p-3 rounded-lg border transition-colors text-left"
                style={{
                  backgroundColor: 'var(--crisp-surface-secondary)',
                  borderColor: marketHover
                    ? 'var(--crisp-border-secondary)'
                    : 'var(--crisp-border-primary)',
                }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div
                      className="text-[10px] uppercase mb-1"
                      style={styles.textMuted}
                    >
                      Related Market
                    </div>
                    <div
                      className="text-sm"
                      style={{
                        color: marketHover
                          ? 'var(--crisp-accent-cyan)'
                          : 'var(--crisp-text-primary)',
                      }}
                    >
                      Government Shutdown by Jan 31?
                    </div>
                  </div>
                  <ExternalLink
                    size={14}
                    style={{
                      color: marketHover
                        ? 'var(--crisp-accent-cyan)'
                        : 'var(--crisp-text-muted)',
                    }}
                  />
                </div>
              </button>
            )}

            {/* OPM Source Link */}
            <div
              className="flex items-center justify-between pt-2 border-t"
              style={styles.borderPrimary}
            >
              <div className="text-[10px]" style={styles.textMuted}>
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
                className="text-[10px] hover:underline flex items-center gap-1"
                style={styles.textAccentCyan}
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
  id: 'federal-status',
  name: 'Federal Government Status',
  description: 'Live federal government operating status from OPM.gov - useful for government shutdown markets',
  author: 'crisp-community',
  version: '1.0.0',
  category: 'community',
  tags: ['government', 'shutdown', 'politics', 'live-data'],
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
    eventSlugs: ['will-there-be-another-us-government-shutdown-by-january-31'],
  },
};
