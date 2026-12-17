import React, { useMemo } from 'react';

interface LatencyChartProps {
  data: number[];
  title: string;
}

export const LatencyChart: React.FC<LatencyChartProps> = ({ data, title }) => {
  const width = 500;
  const height = 120;
  const padLeft = 36;
  const padRight = 8;
  const padTop = 10;
  const padBottom = 10;

  const chartWidth = width - padLeft - padRight;
  const chartHeight = height - padTop - padBottom;

  const maxVal = useMemo(() => {
    const peak = Math.max(...data, 100);
    return Math.ceil(peak / 50) * 50;
  }, [data]);

  const { linePath, areaPath, ticks } = useMemo(() => {
    const points = data.map((val, idx) => {
      const x = padLeft + (idx / Math.max(data.length - 1, 1)) * chartWidth;
      const y = padTop + chartHeight - (Math.min(val, maxVal) / maxVal) * chartHeight;
      return { x, y };
    });

    if (points.length === 0) {
      return { linePath: '', areaPath: '', ticks: [0, 50, 100] };
    }

    const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
    const area = `${line} L ${points[points.length - 1].x.toFixed(1)} ${(padTop + chartHeight).toFixed(1)} L ${points[0].x.toFixed(1)} ${(padTop + chartHeight).toFixed(1)} Z`;

    return {
      linePath: line,
      areaPath: area,
      ticks: [0, Math.round(maxVal / 2), maxVal],
    };
  }, [data, maxVal, chartWidth, chartHeight]);

  return (
    <div className="bg-[var(--surface-color)] rounded-3xl p-5 border border-[var(--surface-border)]">
      <div className="text-sm font-bold text-[var(--text-secondary)] mb-2">{title}</div>
      <div className="relative h-[120px] w-full">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-full overflow-visible"
          preserveAspectRatio="none"
          role="img"
          aria-label={title}
        >
          {ticks.map((tick) => {
            const y = padTop + chartHeight - (tick / maxVal) * chartHeight;
            return (
              <g key={tick}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke="currentColor"
                  className="text-[var(--text-secondary)]/15"
                  strokeWidth="1"
                />
                <text
                  x={padLeft - 6}
                  y={y + 3}
                  textAnchor="end"
                  className="fill-[var(--text-secondary)] text-[10px] font-mono tabular-nums"
                >
                  {tick}
                </text>
              </g>
            );
          })}
          <path d={areaPath} fill="rgba(37, 199, 75, 0.12)" />
          <path
            d={linePath}
            fill="none"
            stroke="#25C74B"
            strokeWidth="2"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
};
