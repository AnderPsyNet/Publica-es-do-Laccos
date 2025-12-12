export interface Article {
  id: string;
  authors: string;
  year: string;
  title: string;
  journalData: string; // The rest of the citation after the title
  period: string; // The grouping header (e.g., "1999 – 2007")
  raw: string; // The full raw string for fallback searching
}

export type PeriodFilter = string | 'TODOS';