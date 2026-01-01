
export interface QRConfig {
  value: string;
  size: number;
  fgColor: string;
  bgColor: string;
  level: 'L' | 'M' | 'Q' | 'H';
  includeMargin: boolean;
}

// Added Suggestion interface to fix module export error
export interface Suggestion {
  title: string;
  content: string;
  reason: string;
}
