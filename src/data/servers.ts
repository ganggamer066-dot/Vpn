import { VpnServer } from '../types/vpn';

export const USER_LOCATION = { lat: 20.5937, lng: 78.9629 };

export const INITIAL_SERVERS: VpnServer[] = [
  { name: 'United States', flag: '🇺🇸', ping: 45, isPremium: false, lat: 37.0902, lng: -95.7129, load: 34 },
  { name: 'United Kingdom', flag: '🇬🇧', ping: 85, isPremium: false, lat: 55.3781, lng: -3.436, load: 42 },
  { name: 'Germany', flag: '🇩🇪', ping: 110, isPremium: false, lat: 51.1657, lng: 10.4515, load: 58 },
  { name: 'Japan', flag: '🇯🇵', ping: 150, isPremium: false, lat: 36.2048, lng: 138.2529, load: 47 },
  { name: 'Australia', flag: '🇦🇺', ping: 210, isPremium: false, lat: -25.2744, lng: 133.7751, load: 29 },
  { name: 'Singapore', flag: '🇸🇬', ping: 180, isPremium: false, lat: 1.3521, lng: 103.8198, load: 63 },
  { name: 'Canada', flag: '🇨🇦', ping: 60, isPremium: false, lat: 56.1304, lng: -106.3468, load: 38 },
  { name: 'France', flag: '🇫🇷', ping: 100, isPremium: false, lat: 46.2276, lng: 2.2137, load: 51 },
  { name: 'Brazil', flag: '🇧🇷', ping: 190, isPremium: false, lat: -14.235, lng: -51.9253, load: 44 },
  { name: 'India', flag: '🇮🇳', ping: 220, isPremium: false, lat: 20.5937, lng: 78.9629, load: 72 },
  { name: 'South Korea', flag: '🇰🇷', ping: 145, isPremium: false, lat: 35.9078, lng: 127.7669, load: 49 },
  { name: 'Netherlands', flag: '🇳🇱', ping: 105, isPremium: false, lat: 52.1326, lng: 5.2913, load: 55 },
  { name: 'Switzerland', flag: '🇨🇭', ping: 95, isPremium: false, lat: 46.8182, lng: 8.2275, load: 26 },
  { name: 'United Arab Emirates', flag: '🇦🇪', ping: 170, isPremium: false, lat: 23.4241, lng: 53.8478, load: 61 },
  { name: 'Mauritius', flag: '🇲🇺', ping: 35, isPremium: true, lat: -20.3484, lng: 57.5522, load: 18 },
  { name: 'Hong Kong', flag: '🇭🇰', ping: 20, isPremium: true, lat: 22.3193, lng: 114.1694, load: 22 },
  { name: 'Sweden', flag: '🇸🇪', ping: 30, isPremium: true, lat: 60.1282, lng: 18.6435, load: 19 },
  { name: 'Italy', flag: '🇮🇹', ping: 40, isPremium: true, lat: 41.8719, lng: 12.5674, load: 28 },
  { name: 'Spain', flag: '🇪🇸', ping: 42, isPremium: true, lat: 40.4637, lng: -3.7492, load: 31 },
];
