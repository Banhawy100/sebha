export interface DhikrItem {
  id: 'alhamdulillah' | 'allahuakbar' | 'subhanallah';
  title: string;
  transliteration?: string;
  count: number;
  color: string;
  ringColor: string;
}

export interface SebhaState {
  mainCount: number;
  alhamdulillahCount: number;
  allahuakbarCount: number;
  subhanallahCount: number;
  totalOverallCount: number;
  lastResetDate: string;
}
