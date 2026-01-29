/**
 * Represents a user's position in a market
 */
export interface Position {
  /** Condition ID from the protocol */
  conditionId: string;
  /** Market/event title */
  title: string;
  /** Outcome name (e.g., 'Yes', 'No') */
  outcome: string;
  /** Index of the outcome (0 or 1 for binary markets) */
  outcomeIndex: number;
  /** Number of shares held */
  size: number;
  /** Average entry price (0-100) */
  avgPrice: number;
  /** Current market price (0-100) */
  curPrice: number;
  /** Current position value in USD */
  currentValue: number;
  /** Unrealized P&L in USD */
  cashPnl: number;
  /** Unrealized P&L as percentage */
  percentPnl: number;
  /** Event slug for navigation */
  eventSlug: string;
  /** Market end date */
  endDate: string;
  /** Market icon URL */
  icon?: string;
}

/**
 * Represents an open order
 */
export interface Order {
  /** Unique order identifier */
  id: string;
  /** CLOB token ID */
  tokenId: string;
  /** Buy or sell */
  side: 'BUY' | 'SELL';
  /** Order type */
  type: 'market' | 'limit';
  /** Limit price (0-1) */
  price: number;
  /** Total order size in shares */
  size: number;
  /** Amount filled so far */
  filledSize: number;
  /** Order status */
  status: 'open' | 'filled' | 'cancelled' | 'expired';
  /** Outcome name for display */
  outcome?: string;
  /** When the order was created */
  createdAt?: string;
}

/**
 * Represents a completed trade
 */
export interface Trade {
  /** Transaction hash */
  transactionHash: string;
  /** Timestamp (unix seconds) */
  timestamp: number;
  /** Trade type */
  type: string;
  /** Number of shares */
  size: number;
  /** USD value */
  usdcSize: number;
  /** Execution price (0-1) */
  price: number;
  /** Buy or sell */
  side: 'BUY' | 'SELL';
  /** Market title */
  title: string;
  /** Outcome name */
  outcome: string;
}

/**
 * Represents a trader on the leaderboard
 */
export interface Trader {
  /** Trader's proxy wallet address */
  proxyWallet: string;
  /** Display username */
  userName?: string;
  /** Profile image URL */
  profileImage?: string;
  /** Profit and loss */
  pnl: number;
  /** Trading volume */
  vol: number;
  /** Leaderboard rank */
  rank: string;
  /** Whether the account is verified */
  verifiedBadge?: boolean;
}

/**
 * Provider interface for portfolio data
 */
export interface PortfolioDataProvider {
  /** Get user's open positions */
  usePositions(): {
    data: Position[];
    isLoading: boolean;
    error: Error | null;
  };
  /** Get user's open orders with cancel capability */
  useOrders(): {
    data: Order[];
    isLoading: boolean;
    error: Error | null;
    cancelOrder: (orderId: string) => Promise<void>;
    isCancelling: boolean;
  };
  /** Get user's trade history */
  useActivity(): {
    data: Trade[];
    isLoading: boolean;
    error: Error | null;
  };
}

/**
 * Provider interface for leaderboard data
 */
export interface LeaderboardDataProvider {
  /** Get leaderboard traders */
  useLeaderboard(params: {
    timePeriod: 'DAY' | 'WEEK' | 'MONTH' | 'ALL';
    orderBy?: 'PNL' | 'VOLUME';
    limit?: number;
  }): {
    data: Trader[];
    isLoading: boolean;
    error: Error | null;
  };
}
