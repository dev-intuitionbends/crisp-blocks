import type { BlockMetadata } from '../types/block';

/**
 * Event context for block targeting
 */
export interface EventContext {
  /** Event slug (e.g., 'will-there-be-another-us-government-shutdown-by-january-31') */
  slug: string;
  /** Event tags (e.g., ['politics', 'us-government']) */
  tags?: string[];
}

/**
 * Check if a block should be automatically shown for a given event.
 *
 * @param metadata - Block metadata with targeting configuration
 * @param event - Event context to match against
 * @returns true if the block should be automatically displayed
 *
 * @example
 * ```ts
 * const shouldShow = matchBlockToEvent(FederalStatusBlock.metadata, {
 *   slug: 'will-there-be-another-us-government-shutdown-by-january-31',
 *   tags: ['politics', 'us-government']
 * });
 * ```
 */
export function matchBlockToEvent(
  metadata: BlockMetadata,
  event: EventContext
): boolean {
  const { targeting } = metadata;

  // No targeting config means block is manual-add only
  if (!targeting) {
    return false;
  }

  // Common blocks show for all events
  if (targeting.common) {
    return true;
  }

  // Check event slug match
  if (targeting.eventSlugs?.includes(event.slug)) {
    return true;
  }

  // Check event tag match (any tag matches)
  if (targeting.eventTags && event.tags) {
    const hasMatchingTag = targeting.eventTags.some((tag) =>
      event.tags!.includes(tag)
    );
    if (hasMatchingTag) {
      return true;
    }
  }

  return false;
}

/**
 * Filter an array of blocks to only those that match a given event.
 *
 * @param blocks - Array of block components with metadata
 * @param event - Event context to match against
 * @returns Blocks that should be automatically displayed for this event
 */
export function getBlocksForEvent<T extends { metadata: BlockMetadata }>(
  blocks: T[],
  event: EventContext
): T[] {
  return blocks.filter((block) => matchBlockToEvent(block.metadata, event));
}
