export enum AppScreen {
  LOGIN = 'LOGIN',
  MAIN = 'MAIN',
  PREMIUM = 'PREMIUM',
}

export enum ConnectionState {
  DISCONNECTED = 'DISCONNECTED',
  CONNECTING = 'CONNECTING',
  CONNECTED = 'CONNECTED',
}

export type LanguageCode = 'en' | 'es' | 'fr' | 'de';

export type DnsOption = 'automatic' | '8.8.8.8' | '1.1.1.1';

export interface VpnServer {
  name: string;
  flag: string;
  ping: number;
  isPremium: boolean;
  lat: number;
  lng: number;
  load: number;
  favorite?: boolean;
}

export interface RecentServer {
  name: string;
  flag: string;
  isPremium: boolean;
}
