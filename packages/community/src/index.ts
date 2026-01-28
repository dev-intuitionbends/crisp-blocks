/**
 * @intuition-bends/community-blocks
 *
 * Community-contributed blocks for the Crisp prediction market dashboard.
 *
 * To add a new block:
 * 1. Create a folder in src/ with your block name (kebab-case)
 * 2. Export your block from this file
 * 3. Submit a pull request
 *
 * See README.md for detailed contribution guidelines.
 */

// Export community blocks here as they are added
export { FederalStatusBlock } from './federal-status';
export type { FederalStatusBlockProps, FederalOperatingStatus } from './federal-status';
