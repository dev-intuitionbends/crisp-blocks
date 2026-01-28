'use client';

import { createContext, useContext, ReactNode } from 'react';
import type {
  MarketDataProvider,
  PortfolioDataProvider,
  LeaderboardDataProvider,
} from '../types';

/**
 * Configuration for the CrispProvider
 */
export interface CrispConfig {
  /** Theme mode */
  theme?: 'dark' | 'light' | 'system';

  /** Navigation callbacks for block interactions */
  navigation: {
    /** Called when a market should be opened */
    openMarket: (marketId: string, name: string, slug?: string) => void;
    /** Called when a trader profile should be opened */
    openTrader: (traderId: string, name: string) => void;
  };

  /** Optional data providers for automatic data fetching */
  dataProviders?: {
    markets?: MarketDataProvider;
    portfolio?: PortfolioDataProvider;
    leaderboard?: LeaderboardDataProvider;
  };

  /** Feature flags */
  features?: {
    /** Enable trading functionality */
    trading?: boolean;
    /** Enable alerts functionality */
    alerts?: boolean;
  };
}

/**
 * Context value provided to blocks
 */
export interface CrispContextValue {
  theme: 'dark' | 'light' | 'system';
  navigation: CrispConfig['navigation'];
  dataProviders?: CrispConfig['dataProviders'];
  features: {
    trading: boolean;
    alerts: boolean;
  };
}

const CrispContext = createContext<CrispContextValue | null>(null);

/**
 * Provider component that wraps your application to enable Crisp Blocks
 */
export function CrispProvider({
  children,
  config,
}: {
  children: ReactNode;
  config: CrispConfig;
}) {
  const value: CrispContextValue = {
    theme: config.theme ?? 'dark',
    navigation: config.navigation,
    dataProviders: config.dataProviders,
    features: {
      trading: config.features?.trading ?? false,
      alerts: config.features?.alerts ?? false,
    },
  };

  return (
    <CrispContext.Provider value={value}>
      {children}
    </CrispContext.Provider>
  );
}

/**
 * Hook to access the Crisp context
 * @throws Error if used outside of CrispProvider
 */
export function useCrisp(): CrispContextValue {
  const context = useContext(CrispContext);

  if (!context) {
    throw new Error('useCrisp must be used within a CrispProvider');
  }

  return context;
}

/**
 * Hook to access the Crisp context, returning null if not available
 * Useful for blocks that can work without the provider
 */
export function useCrispOptional(): CrispContextValue | null {
  return useContext(CrispContext);
}
