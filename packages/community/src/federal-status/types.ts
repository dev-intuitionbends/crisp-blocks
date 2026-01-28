import type { BlockProps } from '@intuition-bends/core-blocks';

/**
 * Federal government operating status from OPM API
 */
export interface FederalOperatingStatus {
  Id: number;
  Title: string;
  Location: string;
  StatusSummary: string;
  StatusWebPage: string;
  ShortStatusMessage: string;
  LongStatusMessage: string;
  ExtendedInformation: string;
  DateStatusPosted: string;
  CurrentDate: string;
  DateStatusComplete: string | null;
  AppliesTo: string;
  Icon: string;
  StatusType: string;
  StatusTypeGuid: string;
  Url: string;
}

export interface FederalStatusBlockProps extends BlockProps {
  /** Related market event slug for navigation */
  marketSlug?: string;
  /** Callback when market link is clicked */
  onMarketClick?: (slug: string) => void;
  /** Polling interval in ms (default: 60000 - 1 minute) */
  refreshInterval?: number;
}
