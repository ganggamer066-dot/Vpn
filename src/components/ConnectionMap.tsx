import React, { useMemo } from 'react';
import { geoMercator, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import worldAtlas from 'world-atlas/countries-110m.json';
import { ConnectionState, VpnServer } from '../types/vpn';
import { USER_LOCATION } from '../data/servers';

interface ConnectionMapProps {
  title: string;
  connectionState: ConnectionState;
  currentServer: VpnServer;
  batterySaver: boolean;
}

export const ConnectionMap: React.FC<ConnectionMapProps> = ({
  title,
  connectionState,
  currentServer,
  batterySaver,
}) => {
  const width = 520;
  const height = 220;

  const { countryPaths, userCoords, serverCoords, arcPath } = useMemo(() => {
    const projection = geoMercator()
      .scale(width / (2 * Math.PI))
      .translate([width / 2, height / 1.48]);

    const pathGen = geoPath().projection(projection);
    const topology = worldAtlas as unknown as Topology<{
      countries: GeometryCollection;
    }>;
    const geo = feature(topology, topology.objects.countries);

    const paths = geo.features.map((f, idx) => ({
      id: f.id ?? idx,
      d: pathGen(f) ?? '',
    }));

    const u = projection([USER_LOCATION.lng, USER_LOCATION.lat]) ?? [width / 2, height / 2];
    const s = projection([currentServer.lng, currentServer.lat]) ?? [width / 2, height / 2];

    const dx = s[0] - u[0];
    const dy = s[1] - u[1];
    const dr = Math.sqrt(dx * dx + dy * dy) * 1.5;
    const arc = `M${u[0]},${u[1]}A${dr},${dr} 0 0,1 ${s[0]},${s[1]}`;

    return {
      countryPaths: paths,
      userCoords: u,
      serverCoords: s,
      arcPath: arc,
    };
  }, [currentServer.lat, currentServer.lng]);

  const serverColor =
    connectionState === ConnectionState.CONNECTED
      ? '#25C74B'
      : connectionState === ConnectionState.CONNECTING
      ? '#FF9800'
      : '#9E9E9E';

  const linkColor =
    connectionState === ConnectionState.CONNECTED ? '#25C74B' : '#FF9800';

  const disableTransition = batterySaver && connectionState === ConnectionState.DISCONNECTED;

  return (
    <div className="bg-[var(--surface-color)] rounded-3xl py-4 border border-[var(--surface-border)]">
      <div className="text-sm font-bold text-[var(--text-secondary)] mb-2 px-5">{title}</div>
      <div className="w-full h-[200px] relative overflow-hidden">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-full"
          role="img"
          aria-label={title}
        >
          <g>
            {countryPaths.map((c) => (
              <path
                key={String(c.id)}
                d={c.d}
                className="fill-[var(--text-primary)]/10 stroke-[var(--text-primary)]/20"
                strokeWidth={0.5}
              />
            ))}
          </g>

          {(connectionState === ConnectionState.CONNECTED ||
            connectionState === ConnectionState.CONNECTING) && (
            <path
              d={arcPath}
              fill="none"
              stroke={linkColor}
              strokeWidth={2}
              strokeDasharray="5,5"
              opacity={0.8}
              className={
                connectionState === ConnectionState.CONNECTING ? 'animate-pulse' : ''
              }
            />
          )}

          <circle cx={userCoords[0]} cy={userCoords[1]} r={4.5} fill="#2196F3" />
          <circle
            cx={serverCoords[0]}
            cy={serverCoords[1]}
            r={4.5}
            fill={serverColor}
            style={{
              transition: disableTransition ? 'none' : 'all 0.6s ease',
            }}
          />
        </svg>
      </div>
    </div>
  );
};
