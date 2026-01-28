// Components
export { Block } from './components/Block';

// Context & Hooks
export { CrispProvider, useCrisp, useCrispOptional } from './context/CrispProvider';
export type { CrispConfig, CrispContextValue } from './context/CrispProvider';

// Types
export type {
  // Block types
  BlockMetadata,
  BlockProps,
  BlockComponent,
  BaseBlockProps,
  // Market types
  Market,
  MarketQuery,
  MarketDataProvider,
  // Trading types
  Position,
  Order,
  Trade,
  Trader,
  PortfolioDataProvider,
  LeaderboardDataProvider,
} from './types';

// Utils
export { matchBlockToEvent, getBlocksForEvent } from './utils';
export type { EventContext } from './utils';
