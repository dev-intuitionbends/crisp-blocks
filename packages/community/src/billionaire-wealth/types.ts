export interface BillionaireWealthBlockProps {
  /** Billionaire URI identifier (e.g., "elon-musk", "jeff-bezos") */
  billionaireUri?: string;
  /** Refresh interval in milliseconds (default: 60000 = 1 minute) */
  refreshInterval?: number;
  /** Callback when block is removed */
  onRemove?: () => void;
}

export interface BillionaireProfile {
  name: string;
  image?: string;
  country?: string;
  industry?: string;
}

export interface BillionaireLatest {
  rank: number;
  /** Net worth in millions (e.g., 774601.062 = $774.6B) */
  networth: number;
  /** Change can be null if not available */
  change: {
    day?: number;
    week?: number;
    month?: number;
    ytd?: number;
  } | null;
  date: string;
}

/** List of popular billionaires with their URIs */
export const POPULAR_BILLIONAIRES = [
  { uri: "elon-musk", name: "Elon Musk" },
  { uri: "jeff-bezos", name: "Jeff Bezos" },
  { uri: "bernard-arnault", name: "Bernard Arnault" },
  { uri: "mark-zuckerberg", name: "Mark Zuckerberg" },
  { uri: "larry-ellison", name: "Larry Ellison" },
  { uri: "warren-buffett", name: "Warren Buffett" },
  { uri: "bill-gates", name: "Bill Gates" },
  { uri: "larry-page", name: "Larry Page" },
  { uri: "sergey-brin", name: "Sergey Brin" },
  { uri: "steve-ballmer", name: "Steve Ballmer" },
] as const;
