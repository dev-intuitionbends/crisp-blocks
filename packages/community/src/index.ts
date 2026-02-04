/**
 * @intuition-bends/crisp-blocks
 *
 * Core components and community blocks for the Crisp prediction market dashboard.
 *
 * To add a new block:
 * 1. Create a folder in src/ with your block name (kebab-case)
 * 2. Export your block from this file
 * 3. Submit a pull request
 *
 * See README.md for detailed contribution guidelines.
 */

// ============================================================================
// Core Components
// ============================================================================

// Block Component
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

// ============================================================================
// Community Blocks
// ============================================================================

export { FederalStatusBlock } from './federal-status';
export type { FederalStatusBlockProps, FederalOperatingStatus } from './federal-status';

export { BillionaireWealthBlock } from './billionaire-wealth';
export type { BillionaireWealthBlockProps } from './billionaire-wealth';
export { POPULAR_BILLIONAIRES } from './billionaire-wealth';
