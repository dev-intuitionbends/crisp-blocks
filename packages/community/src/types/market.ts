/**
 * Represents a prediction market
 */
export interface Market {
  /** Unique market identifier */
  id: string;
  /** Parent event identifier */
  eventId?: string;
  /** Market display name */
  name: string;
  /** URL-friendly slug */
  slug: string;
  /** Market image URL */
  image?: string;
  /** Current price (0-100) */
  price: number;
  /** Total volume traded */
  volume: number;
  /** Volume in the last 24 hours */
  volume24h?: number;
  /** Outcome names (e.g., ['Yes', 'No']) */
  outcomes: string[];
  /** Current prices for each outcome (0-100) */
  outcomePrices: number[];
  /** Whether the market is closed for trading */
  isClosed: boolean;
  /** CLOB token IDs for each outcome */
  clobTokenIds?: string[];
}

/**
 * Parameters for querying markets
 */
export interface MarketQuery {
  /** Search term */
  search?: string;
  /** Filter by category */
  category?: string;
  /** Sort field */
  sortBy?: 'volume' | 'price' | 'newest' | 'endDate';
  /** Sort direction */
  sortOrder?: 'asc' | 'desc';
  /** Maximum results to return */
  limit?: number;
  /** Results to skip (for pagination) */
  offset?: number;
}

/**
 * Provider interface for market data
 */
export interface MarketDataProvider {
  /** Get a single market by ID */
  useMarket(id: string): {
    data: Market | null;
    isLoading: boolean;
    error: Error | null;
  };
  /** Get multiple markets with query parameters */
  useMarkets(params?: MarketQuery): {
    data: Market[];
    isLoading: boolean;
    error: Error | null;
  };
}
