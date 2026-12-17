import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ChevronRight,
  Crown,
  Power,
  Shield,
} from 'lucide-react';
import {
  ConnectionState,
  DnsOption,
  LanguageCode,
  RecentServer,
  VpnServer,
} from '../types/vpn';
import { TranslationStrings } from '../data/translations';
import { LatencyChart } from './LatencyChart';
import { ConnectionMap } from './ConnectionMap';
import { ServerSheet } from './ServerSheet';
import { FaqDialog, PrivacyDialog } from './Dialogs';
import { ToggleSwitch } from './ToggleSwitch';

interface MainScreenProps {
  t: TranslationStrings;
  language: LanguageCode;
  onChangeLanguage: (lang: LanguageCode) => void;
  isPremium: boolean;
  onNavigateToPremium: () => void;
  servers: VpnServer[];
  setServers: React.Dispatch<React.SetStateAction<VpnServer[]>>;
  systemTheme: boolean;
  onToggleSystemTheme: (enabled: boolean) => void;
}

export const MainScreen: React.FC<MainScreenProps> = ({
  t,
  language,
  onChangeLanguage,
  isPremium,
  onNavigateToPremium,
  servers,
  setServers,
  systemTheme,
  onToggleSystemTheme,
}) => {
  const [connectionState, setConnectionState] = useState<ConnectionState>(
    ConnectionState.DISCONNECTED
  );
  const [selectedServerName, setSelectedServerName] = useState<string>(
    servers[0].name
  );
  const [showServerList, setShowServerList] = useState(false);
  const [showPrivacyDialog, setShowPrivacyDialog] = useState(false);
  const [showFaqDialog, setShowFaqDialog] = useState(false);

  const [downloadSpeed, setDownloadSpeed] = useState(0);
  const [uploadSpeed, setUploadSpeed] = useState(0);
  const [totalDownloadData, setTotalDownloadData] = useState(0);
  const [totalUploadData, setTotalUploadData] = useState(0);
  const [latencyData, setLatencyData] = useState<number[]>(() =>
    Array(60).fill(0)
  );
  const [isSpeedTestRunning, setIsSpeedTestRunning] = useState(false);

  const [dns, setDns] = useState<DnsOption>(
    () => (localStorage.getItem('dns') as DnsOption) || 'automatic'
  );
  const [autoReconnect, setAutoReconnect] = useState<boolean>(
    () => localStorage.getItem('autoReconnect') === 'true'
  );
  const [biometricLock, setBiometricLock] = useState(false);
  const [isProxyEnabled, setIsProxyEnabled] = useState(false);
  const [isKillSwitchEnabled, setIsKillSwitchEnabled] = useState(false);
  const [batterySaver, setBatterySaver] = useState(false);
  const [launchAtStartup, setLaunchAtStartup] = useState<boolean>(
    () => localStorage.getItem('launchAtStartup') === 'true'
  );

  const [recentServers, setRecentServers] = useState<RecentServer[]>(() => {
    try {
      const stored = localStorage.getItem('recentServers');
      return stored ? (JSON.parse(stored) as RecentServer[]) : [];
    } catch {
      return [];
    }
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const lastPingWarningRef = useRef<number>(0);
  const toastTimerRef = useRef<number | null>(null);
  const connectTimeoutRef = useRef<number | null>(null);
  const speedTestTimerRef = useRef<number | null>(null);
  const startupTriggeredRef = useRef(false);

  const currentServer =
    servers.find((s) => s.name === selectedServerName) ?? servers[0];

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  }, []);

  const recordRecentServer = useCallback((server: VpnServer) => {
    setRecentServers((prev) => {
      const next: RecentServer[] = [
        { name: server.name, flag: server.flag, isPremium: server.isPremium },
        ...prev.filter((item) => item.name !== server.name),
      ].slice(0, 3);
      try {
        localStorage.setItem('recentServers', JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const executeToggleConnection = useCallback(() => {
    if (connectionState === ConnectionState.CONNECTING) return;

    if (connectionState === ConnectionState.DISCONNECTED) {
      setConnectionState(ConnectionState.CONNECTING);
      connectTimeoutRef.current = window.setTimeout(() => {
        setConnectionState(ConnectionState.CONNECTED);
        recordRecentServer(currentServer);
      }, 2000);
    } else {
      if (speedTestTimerRef.current) {
        window.clearInterval(speedTestTimerRef.current);
        speedTestTimerRef.current = null;
      }
      setIsSpeedTestRunning(false);
      setConnectionState(ConnectionState.DISCONNECTED);
      setDownloadSpeed(0);
      setUploadSpeed(0);
      setTotalDownloadData(0);
      setTotalUploadData(0);
      setLatencyData(Array(60).fill(0));
    }
  }, [connectionState, currentServer, recordRecentServer]);

  const handleToggleConnection = useCallback(async () => {
    if (connectionState === ConnectionState.CONNECTING) return;

    if (biometricLock) {
      try {
        if (!navigator.credentials || !window.PublicKeyCredential) {
          throw new Error('WebAuthn unavailable');
        }
        const challenge = new Uint8Array(32);
        window.crypto.getRandomValues(challenge);
        await navigator.credentials.create({
          publicKey: {
            challenge,
            rp: { name: 'Secure VPN' },
            user: {
              id: new Uint8Array(16),
              name: 'vpn_user',
              displayName: 'VPN User',
            },
            pubKeyCredParams: [{ alg: -7, type: 'public-key' }],
            authenticatorSelection: {
              authenticatorAttachment: 'platform',
              userVerification: 'required',
            },
            timeout: 60000,
          },
        });
      } catch {
        showToast(t.biometricFailed);
        return;
      }
    }

    executeToggleConnection();
  }, [biometricLock, connectionState, executeToggleConnection, showToast, t.biometricFailed]);

  // Auto-connect if Launch at Startup is enabled
  useEffect(() => {
    if (launchAtStartup && !startupTriggeredRef.current) {
      startupTriggeredRef.current = true;
      const timer = window.setTimeout(() => {
        setConnectionState(ConnectionState.CONNECTING);
        connectTimeoutRef.current = window.setTimeout(() => {
          setConnectionState(ConnectionState.CONNECTED);
          recordRecentServer(currentServer);
        }, 2000);
      }, 500);
      return () => window.clearTimeout(timer);
    }
  }, [launchAtStartup, currentServer, recordRecentServer]);

  // Clean up timers on unmount
  useEffect(() => {
    return () => {
      if (connectTimeoutRef.current) window.clearTimeout(connectTimeoutRef.current);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (speedTestTimerRef.current) window.clearInterval(speedTestTimerRef.current);
    };
  }, []);

  // Speed & Latency simulation when connected (paused during manual speed test)
  useEffect(() => {
    if (connectionState !== ConnectionState.CONNECTED || isSpeedTestRunning) {
      return;
    }

    const interval = window.setInterval(() => {
      const d = Number((Math.random() * 49 + 1).toFixed(1));
      const u = Number((Math.random() * 9.5 + 0.5).toFixed(1));

      setDownloadSpeed(d);
      setUploadSpeed(u);
      setTotalDownloadData((prev) => prev + d);
      setTotalUploadData((prev) => prev + u);

      const simulatedPing = Math.max(
        10,
        Math.round(currentServer.ping + (Math.random() * 20 - 10))
      );

      setLatencyData((prev) => [...prev.slice(1), simulatedPing]);

      if (simulatedPing > 200) {
        const now = Date.now();
        if (now - lastPingWarningRef.current > 10000) {
          lastPingWarningRef.current = now;
          showToast(t.highPingWarning);
        }
      }
    }, 1000);

    return () => window.clearInterval(interval);
  }, [connectionState, isSpeedTestRunning, currentServer.ping, showToast, t.highPingWarning]);

  // Fluctuate server load every 3s (4x slower if batterySaver & disconnected)
  useEffect(() => {
    let tick = 0;
    const interval = window.setInterval(() => {
      if (batterySaver && connectionState === ConnectionState.DISCONNECTED) {
        tick += 1;
        if (tick % 4 !== 0) return;
      }
      setServers((prev) =>
        prev.map((srv) => {
          const delta = Math.floor(Math.random() * 11) - 5;
          return {
            ...srv,
            load: Math.max(10, Math.min(99, srv.load + delta)),
          };
        })
      );
    }, 3000);

    return () => window.clearInterval(interval);
  }, [batterySaver, connectionState, setServers]);

  const handleRunSpeedTest = () => {
    if (connectionState !== ConnectionState.CONNECTED) {
      showToast(t.notConnectedToast);
      return;
    }
    if (isSpeedTestRunning) return;

    setIsSpeedTestRunning(true);
    let ticks = 0;
    const maxTicks = 50;

    speedTestTimerRef.current = window.setInterval(() => {
      const highDown = Number((Math.random() * 800 + 100).toFixed(1));
      const highUp = Number((Math.random() * 150 + 50).toFixed(1));

      setDownloadSpeed(highDown);
      setUploadSpeed(highUp);
      setTotalDownloadData((prev) => prev + highDown / 10);
      setTotalUploadData((prev) => prev + highUp / 10);

      ticks += 1;
      if (ticks >= maxTicks) {
        if (speedTestTimerRef.current) {
          window.clearInterval(speedTestTimerRef.current);
          speedTestTimerRef.current = null;
        }
        setIsSpeedTestRunning(false);
      }
    }, 100);
  };

  const handleSelectServer = (index: number) => {
    const server = servers[index];
    if (server.isPremium && !isPremium) {
      setShowServerList(false);
      onNavigateToPremium();
      return;
    }
    setSelectedServerName(server.name);
    setShowServerList(false);
  };

  const handleToggleFavorite = (index: number) => {
    setServers((prev) =>
      prev.map((srv, idx) =>
        idx === index ? { ...srv, favorite: !srv.favorite } : srv
      )
    );
  };

  const statusTitle =
    connectionState === ConnectionState.CONNECTED
      ? t.connected
      : connectionState === ConnectionState.CONNECTING
      ? t.connecting
      : t.notConnected;

  const statusDesc =
    connectionState === ConnectionState.CONNECTED
      ? t.connectedDesc
      : connectionState === ConnectionState.CONNECTING
      ? t.connectingDesc
      : t.tapToSecure;

  const statusColorClass =
    connectionState === ConnectionState.CONNECTED
      ? 'text-[var(--secondary-color)]'
      : connectionState === ConnectionState.CONNECTING
      ? 'text-[#FFC107]'
      : 'text-[var(--text-primary)]';

  const wrapperBgStyle =
    connectionState === ConnectionState.CONNECTED
      ? 'bg-[rgba(37,199,75,0.2)]'
      : connectionState === ConnectionState.CONNECTING
      ? 'bg-[rgba(255,152,0,0.16)]'
      : 'bg-[rgba(158,158,158,0.1)]';

  const innerBtnStyle =
    connectionState === ConnectionState.CONNECTED
      ? 'bg-[var(--secondary-color)] text-black'
      : connectionState === ConnectionState.CONNECTING
      ? 'bg-[#ff9800] text-white animate-vpn-pulse'
      : 'bg-[var(--surface-color)] text-[var(--text-primary)]';

  const controlsLocked = connectionState !== ConnectionState.DISCONNECTED;

  return (
    <div className="min-h-screen w-full bg-[var(--bg-color)] text-[var(--text-primary)] flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-20 bg-[var(--bg-color)]/95 backdrop-blur-sm border-b border-[var(--surface-border)]">
        <div className="max-w-5xl mx-auto px-5 py-3 flex items-center justify-between gap-4">
          <h1 className="text-xl font-bold whitespace-nowrap shrink-0">
            {t.mainTitle}
          </h1>

          <div className="flex items-center gap-1 shrink-0">
            {!isPremium && (
              <button
                type="button"
                onClick={onNavigateToPremium}
                aria-label="Premium"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-[#FFC107] hover:bg-[var(--surface-color)] transition-colors cursor-pointer"
              >
                <Crown className="w-6 h-6" />
              </button>
            )}
            <button
              type="button"
              onClick={() => setShowPrivacyDialog(true)}
              aria-label={t.privacyTitle}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-[var(--text-primary)] hover:bg-[var(--surface-color)] transition-colors cursor-pointer"
            >
              <Shield className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-5 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Status, Quick Connect, Speeds, Current Server */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="text-center mb-6">
              <h2 className={`text-[28px] font-bold mb-1.5 ${statusColorClass}`}>
                {statusTitle}
              </h2>
              <p className="text-sm text-[var(--text-secondary)]">{statusDesc}</p>
            </div>

            <button
              type="button"
              onClick={handleToggleConnection}
              disabled={connectionState === ConnectionState.CONNECTING}
              aria-label="Quick Connect Toggle"
              className={`w-[200px] h-[200px] rounded-full flex items-center justify-center mb-8 transition-colors duration-500 cursor-pointer disabled:cursor-wait ${wrapperBgStyle}`}
            >
              <span
                className={`w-[140px] h-[140px] rounded-full flex items-center justify-center shadow-lg transition-all duration-500 ${innerBtnStyle}`}
              >
                <Power className="w-16 h-16 stroke-[2]" />
              </span>
            </button>

            {/* Speed Dashboard */}
            <div className="w-full flex justify-around items-center mb-6 py-2">
              <div className="flex flex-col items-center">
                <div className="flex items-center gap-1.5 text-sm text-[var(--text-secondary)] mb-1">
                  <ArrowDown className="w-4 h-4 text-[var(--secondary-color)]" />
                  <span>{t.download}</span>
                </div>
                <div className="text-xl font-bold tabular-nums">
                  {downloadSpeed.toFixed(1)} MB/s
                </div>
              </div>

              <div className="flex flex-col items-center">
                <div className="flex items-center gap-1.5 text-sm text-[var(--text-secondary)] mb-1">
                  <ArrowUp className="w-4 h-4 text-[#2196F3]" />
                  <span>{t.upload}</span>
                </div>
                <div className="text-xl font-bold tabular-nums">
                  {uploadSpeed.toFixed(1)} MB/s
                </div>
              </div>
            </div>

            {/* Current Server Card */}
            <button
              type="button"
              onClick={() => {
                if (!controlsLocked) setShowServerList(true);
              }}
              disabled={controlsLocked}
              className={`w-full bg-[var(--surface-color)] rounded-3xl p-5 border border-[var(--surface-border)] flex items-center justify-between text-left transition-opacity ${
                controlsLocked
                  ? 'opacity-80 cursor-not-allowed'
                  : 'hover:opacity-95 cursor-pointer'
              }`}
            >
              <div className="flex items-center min-w-0">
                <span className="text-3xl mr-4 shrink-0">{currentServer.flag}</span>
                <div className="min-w-0">
                  <div className="text-xs text-[var(--text-secondary)]">
                    {t.currentServer}
                  </div>
                  <div className="text-lg font-bold truncate flex items-center gap-2">
                    <span>{currentServer.name}</span>
                    {currentServer.isPremium && (
                      <Crown className="w-4 h-4 text-[#FFC107] shrink-0" />
                    )}
                  </div>
                </div>
              </div>

              <div
                className={`font-bold text-sm tabular-nums shrink-0 ml-3 ${
                  currentServer.ping < 100
                    ? 'text-[var(--secondary-color)]'
                    : 'text-[var(--warning-color)]'
                }`}
              >
                {currentServer.ping} ms
              </div>
            </button>
          </div>

          {/* Right Column: Chart, Data Usage, Map, Settings */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <LatencyChart data={latencyData} title={t.latency} />

            {/* Data Usage & Speed Test */}
            <div className="bg-[var(--surface-color)] rounded-3xl p-5 border border-[var(--surface-border)]">
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="text-sm font-bold text-[var(--text-secondary)]">
                  {t.dataUsage}
                </div>
                <button
                  type="button"
                  onClick={handleRunSpeedTest}
                  disabled={isSpeedTestRunning}
                  className="px-3.5 py-1.5 min-h-[36px] rounded-xl border border-[var(--primary-color)] text-[var(--primary-color)] text-xs font-semibold hover:bg-[var(--primary-transparent)] disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {isSpeedTestRunning ? t.speedTestRunning : t.runSpeedTest}
                </button>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    {t.downloaded}
                  </div>
                  <div className="text-lg font-bold text-[var(--secondary-color)] tabular-nums">
                    {totalDownloadData.toFixed(2)} MB
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    {t.uploaded}
                  </div>
                  <div className="text-lg font-bold text-[#2196F3] tabular-nums">
                    {totalUploadData.toFixed(2)} MB
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    {t.totalUsage}
                  </div>
                  <div className="text-lg font-bold tabular-nums">
                    {(totalDownloadData + totalUploadData).toFixed(2)} MB
                  </div>
                </div>
              </div>
            </div>

            <ConnectionMap
              title={t.connectionMap}
              connectionState={connectionState}
              currentServer={currentServer}
              batterySaver={batterySaver}
            />

            {/* Settings Card */}
            <div className="bg-[var(--surface-color)] rounded-3xl p-5 border border-[var(--surface-border)] flex flex-col gap-4">
              {/* DNS Settings */}
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-base font-bold">{t.dnsSettings}</div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    {t.dnsSettingsDesc}
                  </div>
                </div>
                <select
                  value={dns}
                  aria-label={t.dnsSettings}
                  onChange={(e) => {
                    const next = e.target.value as DnsOption;
                    setDns(next);
                    localStorage.setItem('dns', next);
                  }}
                  className="bg-[var(--bg-color)] border border-[var(--text-secondary)]/50 rounded-lg px-2.5 py-2 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--primary-color)] min-h-[40px]"
                >
                  <option value="automatic">{t.dnsAutomatic}</option>
                  <option value="8.8.8.8">Google (8.8.8.8)</option>
                  <option value="1.1.1.1">Cloudflare (1.1.1.1)</option>
                </select>
              </div>

              {/* System Theme */}
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-base font-bold">{t.systemTheme}</div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    {t.systemThemeDesc}
                  </div>
                </div>
                <ToggleSwitch
                  id="system-theme-switch"
                  checked={systemTheme}
                  onChange={onToggleSystemTheme}
                  ariaLabel={t.systemTheme}
                />
              </div>

              {/* Auto-Reconnect */}
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-base font-bold">{t.autoReconnect}</div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    {t.autoReconnectDesc}
                  </div>
                </div>
                <ToggleSwitch
                  id="auto-reconnect-switch"
                  checked={autoReconnect}
                  onChange={(val) => {
                    setAutoReconnect(val);
                    localStorage.setItem('autoReconnect', String(val));
                  }}
                  ariaLabel={t.autoReconnect}
                />
              </div>

              {/* Biometric Lock */}
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-base font-bold">{t.biometricLock}</div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    {t.biometricLockDesc}
                  </div>
                </div>
                <ToggleSwitch
                  id="biometric-switch"
                  checked={biometricLock}
                  onChange={setBiometricLock}
                  ariaLabel={t.biometricLock}
                />
              </div>

              {/* Smart Proxy */}
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-base font-bold">{t.smartProxy}</div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    {t.smartProxyDesc}
                  </div>
                </div>
                <ToggleSwitch
                  id="proxy-switch"
                  checked={isProxyEnabled}
                  disabled={controlsLocked}
                  onChange={setIsProxyEnabled}
                  ariaLabel={t.smartProxy}
                />
              </div>

              {/* Kill Switch */}
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-base font-bold">{t.killSwitch}</div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    {t.killSwitchDesc}
                  </div>
                </div>
                <ToggleSwitch
                  id="kill-switch"
                  checked={isKillSwitchEnabled}
                  disabled={controlsLocked}
                  onChange={setIsKillSwitchEnabled}
                  ariaLabel={t.killSwitch}
                />
              </div>

              {/* Battery Saver */}
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-base font-bold">{t.batterySaver}</div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    {t.batterySaverDesc}
                  </div>
                </div>
                <ToggleSwitch
                  id="battery-saver-switch"
                  checked={batterySaver}
                  onChange={setBatterySaver}
                  ariaLabel={t.batterySaver}
                />
              </div>

              {/* Launch at Startup */}
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-base font-bold">{t.launchStartup}</div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    {t.launchStartupDesc}
                  </div>
                </div>
                <ToggleSwitch
                  id="launch-startup-switch"
                  checked={launchAtStartup}
                  onChange={(val) => {
                    setLaunchAtStartup(val);
                    localStorage.setItem('launchAtStartup', String(val));
                  }}
                  ariaLabel={t.launchStartup}
                />
              </div>

              {/* Language */}
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-base font-bold">{t.language}</div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    {t.languageDesc}
                  </div>
                </div>
                <select
                  value={language}
                  aria-label={t.language}
                  onChange={(e) => onChangeLanguage(e.target.value as LanguageCode)}
                  className="bg-[var(--bg-color)] border border-[var(--text-secondary)]/50 rounded-lg px-2.5 py-2 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--primary-color)] min-h-[40px]"
                >
                  <option value="en">English</option>
                  <option value="es">Español</option>
                  <option value="fr">Français</option>
                  <option value="de">Deutsch</option>
                </select>
              </div>

              {/* FAQ */}
              <button
                type="button"
                onClick={() => setShowFaqDialog(true)}
                className="flex items-center justify-between gap-4 w-full text-left py-1 min-h-[44px] cursor-pointer hover:opacity-85 transition-opacity"
              >
                <div>
                  <div className="text-base font-bold">{t.faqTitle}</div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    {t.faqDesc}
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-[var(--text-secondary)] shrink-0" />
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Overlays */}
      <ServerSheet
        isOpen={showServerList}
        servers={servers}
        recentServers={recentServers}
        isPremium={isPremium}
        t={t}
        onClose={() => setShowServerList(false)}
        onSelectServer={handleSelectServer}
        onToggleFavorite={handleToggleFavorite}
      />

      <PrivacyDialog
        isOpen={showPrivacyDialog}
        t={t}
        onClose={() => setShowPrivacyDialog(false)}
      />

      <FaqDialog
        isOpen={showFaqDialog}
        t={t}
        onClose={() => setShowFaqDialog(false)}
      />

      {/* Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-full bg-[var(--surface-color)] text-[var(--text-primary)] border border-[var(--surface-border)] shadow-xl text-sm font-medium"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
};
