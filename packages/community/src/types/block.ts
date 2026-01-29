import type { ReactNode, JSX } from 'react';

/**
 * Metadata that describes a block component
 */
export interface BlockMetadata {
  /** Unique identifier for the block */
  id: string;
  /** Display name of the block */
  name: string;
  /** Brief description of what the block does */
  description: string;
  /** GitHub username or organization of the block author */
  author: string;
  /** Semantic version of the block */
  version: string;
  /** Block category - 'community' for open source blocks, 'official' for Crisp-maintained blocks */
  category: 'official' | 'community';
  /** Tags for categorization and search */
  tags: string[];
  /** Dependencies required by this block */
  dependencies: {
    /** Data providers needed (e.g., 'markets', 'portfolio') */
    dataProviders?: ('markets' | 'portfolio' | 'leaderboard' | 'trading')[];
    /** Features that must be enabled (e.g., 'trading', 'alerts') */
    features?: ('trading' | 'alerts')[];
  };
  /** Layout constraints for grid systems */
  layout: {
    /** Minimum width in grid units */
    minWidth: number;
    /** Minimum height in grid units */
    minHeight: number;
    /** Default width in grid units */
    defaultWidth: number;
    /** Default height in grid units */
    defaultHeight: number;
  };
  /**
   * Targeting configuration for automatic block display.
   * If not specified, block is only available for manual addition.
   */
  targeting?: {
    /** Show this block for all events automatically */
    common?: boolean;
    /** Show for events that have any of these tags (e.g., 'politics', 'sports', 'crypto') */
    eventTags?: string[];
    /** Show for specific event slugs only */
    eventSlugs?: string[];
  };
}

/**
 * Base props that all blocks receive
 */
export interface BlockProps {
  /** Callback when the block's remove button is clicked */
  onRemove?: () => void;
  /** Additional CSS class names */
  className?: string;
}

/**
 * A block component with attached metadata
 */
export interface BlockComponent<P extends BlockProps = BlockProps> {
  (props: P): JSX.Element;
  /** Block metadata for registration and discovery */
  metadata: BlockMetadata;
}

/**
 * Props for the base Block wrapper component
 */
export interface BaseBlockProps {
  /** Title displayed in the block header */
  title: string;
  /** Icon displayed next to the title */
  icon?: ReactNode;
  /** Block content */
  children: ReactNode;
  /** Additional CSS class names */
  className?: string;
  /** Callback when remove button is clicked */
  onRemove?: () => void;
  /** Custom header class name */
  headerClassName?: string;
  /** Custom title class name */
  titleClassName?: string;
  /** Custom border class name */
  borderClassName?: string;
  /** Additional content for the header right side */
  headerRight?: ReactNode;
}
