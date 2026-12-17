import React, { useMemo, useState } from 'react';
import { Crown, Star, X } from 'lucide-react';
import { RecentServer, VpnServer } from '../types/vpn';
import { TranslationStrings } from '../data/translations';

interface ServerSheetProps {
  isOpen: boolean;
  servers: VpnServer[];
  recentServers: RecentServer[];
  isPremium: boolean;
  t: TranslationStrings;
  onClose: () => void;
  onSelectServer: (index: number) => void;
  onToggleFavorite: (index: number) => void;
}

export const ServerSheet: React.FC<ServerSheetProps> = ({
  isOpen,
  servers,
  recentServers,
  isPremium,
  t,
  onClose,
  onSelectServer,
  onToggleFavorite,
}) => {
  const [search, setSearch] = useState('');

  const minPing = useMemo(
    () => Math.min(...servers.map((s) => s.ping)),
    [servers]
  );

  const sortedAndFiltered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return servers
      .map((server, index) => ({ server, index }))
      .filter(({ server }) => !query || server.name.toLowerCase().includes(query))
      .sort((a, b) => {
        if (a.server.favorite && !b.server.favorite) return -1;
        if (!a.server.favorite && b.server.favorite) return 1;
        return 0;
      });
  }, [servers, search]);

  if (!isOpen) return null;

  const getLoadColor = (load: number) => {
    if (load < 50) return '#4CAF50';
    if (load < 80) return '#FF9800';
    return '#F44336';
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 flex items-end sm:items-center justify-center"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={t.selectServer}
    >
      <div
        className="w-full sm:max-w-lg bg-[var(--bg-color)] rounded-t-3xl sm:rounded-3xl p-6 max-h-[82vh] flex flex-col border-t sm:border border-[var(--surface-border)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-10 h-1.5 bg-[var(--text-secondary)]/30 rounded-full mx-auto mb-3 sm:hidden" />

        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">{t.selectServer}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeBtn}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={t.searchPlaceholder}
          aria-label={t.searchPlaceholder}
          className="w-full px-4 py-3 mb-4 bg-transparent border border-[var(--text-secondary)]/50 rounded-lg text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-[var(--primary-color)] text-base"
        />

        <div className="overflow-y-auto flex-1 pr-1">
          {!search.trim() && recentServers.length > 0 && (
            <div className="mb-3">
              <div className="px-2 pt-2 pb-1 text-xs font-bold text-[var(--text-secondary)] uppercase tracking-wider">
                {t.recentServers}
              </div>
              {recentServers.map((recent, rIdx) => {
                const idx = servers.findIndex((s) => s.name === recent.name);
                const fullIndex = idx !== -1 ? idx : 0;
                const server = servers[fullIndex];
                const loadColor = getLoadColor(server.load);
                const isPingGood = server.ping < 100;

                return (
                  <div
                    key={`recent-${server.name}`}
                    onClick={() => onSelectServer(fullIndex)}
                    style={{ animationDelay: `${Math.min(rIdx * 0.05, 0.4)}s` }}
                    className="animate-fade-slide flex items-center justify-between py-3.5 px-2 border-b border-[var(--surface-border)] cursor-pointer hover:bg-[var(--surface-color)]/60 rounded-xl transition-colors min-h-[56px]"
                  >
                    <div className="flex items-center min-w-0">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleFavorite(fullIndex);
                        }}
                        aria-label={`Favorite ${server.name}`}
                        className="min-w-[40px] min-h-[40px] flex items-center justify-center mr-1 cursor-pointer"
                      >
                        <Star
                          className="w-5 h-5"
                          fill={server.favorite ? '#FFD700' : 'none'}
                          color={server.favorite ? '#FFD700' : 'var(--text-secondary)'}
                        />
                      </button>
                      <span className="text-2xl mr-3 shrink-0">{server.flag}</span>
                      <span className="text-base font-medium truncate flex items-center gap-2">
                        {server.name}
                        {server.isPremium && (
                          <Crown
                            className="w-4 h-4 text-[#FFC107] shrink-0"
                            aria-label={!isPremium ? 'Premium' : undefined}
                          />
                        )}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 shrink-0 ml-2">
                      <span
                        className="text-xs font-semibold px-2 py-1 rounded tabular-nums"
                        style={{
                          color: loadColor,
                          backgroundColor: `${loadColor}22`,
                        }}
                      >
                        {t.load}: {server.load}%
                      </span>
                      <span
                        className={`font-bold text-sm tabular-nums ${
                          isPingGood ? 'text-[var(--secondary-color)]' : 'text-[var(--warning-color)]'
                        }`}
                      >
                        {server.ping} ms
                      </span>
                    </div>
                  </div>
                );
              })}

              <div className="px-2 pt-4 pb-1 text-xs font-bold text-[var(--text-secondary)] uppercase tracking-wider">
                {t.allServers}
              </div>
            </div>
          )}

          {sortedAndFiltered.map(({ server, index }, listIdx) => {
            const loadColor = getLoadColor(server.load);
            const isPingGood = server.ping < 100;
            const isFastest = server.ping === minPing;

            return (
              <div
                key={server.name}
                onClick={() => onSelectServer(index)}
                style={{ animationDelay: `${Math.min(listIdx * 0.03, 0.4)}s` }}
                className="animate-fade-slide flex items-center justify-between py-3.5 px-2 border-b border-[var(--surface-border)] cursor-pointer hover:bg-[var(--surface-color)]/60 rounded-xl transition-colors min-h-[56px]"
              >
                <div className="flex items-center min-w-0">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFavorite(index);
                    }}
                    aria-label={`Favorite ${server.name}`}
                    className="min-w-[40px] min-h-[40px] flex items-center justify-center mr-1 cursor-pointer"
                  >
                    <Star
                      className="w-5 h-5"
                      fill={server.favorite ? '#FFD700' : 'none'}
                      color={server.favorite ? '#FFD700' : 'var(--text-secondary)'}
                    />
                  </button>
                  <span className="text-2xl mr-3 shrink-0">{server.flag}</span>
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-base font-medium truncate">{server.name}</span>
                    {server.isPremium && (
                      <Crown className="w-4 h-4 text-[#FFC107] shrink-0" />
                    )}
                    {isFastest && (
                      <span className="text-[11px] font-semibold text-[var(--primary-color)] shrink-0">
                        · {t.fastest}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0 ml-2">
                  <span
                    className="text-xs font-semibold px-2 py-1 rounded tabular-nums"
                    style={{
                      color: loadColor,
                      backgroundColor: `${loadColor}22`,
                    }}
                  >
                    {t.load}: {server.load}%
                  </span>
                  <span
                    className={`font-bold text-sm tabular-nums ${
                      isPingGood ? 'text-[var(--secondary-color)]' : 'text-[var(--warning-color)]'
                    }`}
                  >
                    {server.ping} ms
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
