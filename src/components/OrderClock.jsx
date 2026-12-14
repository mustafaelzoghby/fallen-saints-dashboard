import React, { useState, useEffect } from 'react';
import { Clock, MapPin, ArrowUpRight } from 'lucide-react';
import { formatMoney } from '../theme/themes';

const STATUS_COLORS = {
  Pending: '#F59E0B',
  'In transit': '#0EA5E9',
  Delivered: '#10B981',
};

const STATUS_RADIUS = {
  Pending: 78,
  'In transit': 102,
  Delivered: 124,
};

export default function OrderClock({
  orders,
  statusFilter,
  onChangeStatusFilter,
  onSelectOrder,
  theme,
  regionCode,
}) {
  const [hoveredOrder, setHoveredOrder] = useState(null);
  const [liveTime, setLiveTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setLiveTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const filteredOrders =
    statusFilter === 'All' ? orders : orders.filter((o) => o.status === statusFilter);

  const counts = {
    All: orders.length,
    Pending: orders.filter((o) => o.status === 'Pending').length,
    'In transit': orders.filter((o) => o.status === 'In transit').length,
    Delivered: orders.filter((o) => o.status === 'Delivered').length,
  };

  const cx = 175;
  const cy = 175;

  // Live clock angle
  const secAngle = (liveTime.getSeconds() / 60) * 360 - 90;
  const minAngle = ((liveTime.getMinutes() + liveTime.getSeconds() / 60) / 60) * 360 - 90;

  // Determine focused order angle if hovered
  const focusedAngle = hoveredOrder
    ? (((hoveredOrder.hour % 12) + hoveredOrder.minute / 60) / 12) * 360 - 90
    : minAngle;

  const handLength = 110;
  const handX = cx + Math.cos((focusedAngle * Math.PI) / 180) * handLength;
  const handY = cy + Math.sin((focusedAngle * Math.PI) / 180) * handLength;

  const secX = cx + Math.cos((secAngle * Math.PI) / 180) * 128;
  const secY = cy + Math.sin((secAngle * Math.PI) / 180) * 128;

  const hourMarks = Array.from({ length: 12 }, (_, i) => {
    const hourNum = i === 0 ? 12 : i;
    const angle = (i / 12) * 360 - 90;
    const rad = (angle * Math.PI) / 180;
    const tx = cx + Math.cos(rad) * 148;
    const ty = cy + Math.sin(rad) * 148;
    const tick1x = cx + Math.cos(rad) * 133;
    const tick1y = cy + Math.sin(rad) * 133;
    const tick2x = cx + Math.cos(rad) * 138;
    const tick2y = cy + Math.sin(rad) * 138;
    return { hourNum, tx, ty, tick1x, tick1y, tick2x, tick2y };
  });

  // Compute coordinates for each order dot
  const plottedOrders = filteredOrders.map((order, idx) => {
    const baseAngle = (((order.hour % 12) + order.minute / 60) / 12) * 360 - 90;
    const jitter = ((idx % 5) - 2) * 3.5;
    const rad = ((baseAngle + jitter) * Math.PI) / 180;
    const r = (STATUS_RADIUS[order.status] || 100) + ((idx % 3) - 1) * 5;
    const x = cx + Math.cos(rad) * r;
    const y = cy + Math.sin(rad) * r;
    return { ...order, x, y, showLabel: idx < 5 };
  });

  return (
    <div
      className="rounded-3xl border p-5 flex flex-col justify-between transition-colors"
      style={{
        backgroundColor: theme.surface,
        borderColor: theme.border,
      }}
    >
      {/* Card Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-display text-base font-bold">Order clock</h2>
            <span
              className="text-[10px] font-mono px-2 py-0.5 rounded-full border"
              style={{
                backgroundColor: theme.surfaceMuted,
                borderColor: theme.border,
                color: theme.textMuted,
              }}
            >
              12H LIVE DIAL
            </span>
          </div>
          <p className="text-xs mt-0.5" style={{ color: theme.textMuted }}>
            Hours around a 12-hour dial · Hover or click any order dot
          </p>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-3 text-[11px] font-medium" style={{ color: theme.textSecondary }}>
          {Object.entries(STATUS_COLORS).map(([status, color]) => (
            <span key={status} className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
              {status}
            </span>
          ))}
        </div>
      </div>

      {/* Main Dial + Right Pills */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-4 my-1">
        {/* SVG 12-Hour Clock */}
        <div className="relative flex items-center justify-center w-full max-w-[350px] aspect-square mx-auto">
          <svg viewBox="0 0 350 350" className="w-full h-full select-none overflow-visible">
            {/* Background subtle glow */}
            <circle cx={cx} cy={cy} r="138" fill={theme.clockBg} stroke={theme.clockRing} strokeWidth="1" />
            <circle cx={cx} cy={cy} r="112" fill="none" stroke={theme.clockRing} strokeWidth="1" strokeDasharray="3 4" />
            <circle cx={cx} cy={cy} r="84" fill="none" stroke={theme.clockRing} strokeWidth="1" strokeDasharray="2 4" />
            <circle cx={cx} cy={cy} r="55" fill={theme.surface} stroke={theme.border} strokeWidth="1.5" />

            {/* Hour ticks & labels */}
            {hourMarks.map((m) => (
              <g key={m.hourNum}>
                <line
                  x1={m.tick1x}
                  y1={m.tick1y}
                  x2={m.tick2x}
                  y2={m.tick2y}
                  stroke={theme.textMuted}
                  strokeWidth="1.5"
                  strokeOpacity="0.45"
                />
                <text
                  x={m.tx}
                  y={m.ty}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill={theme.textMuted}
                  fontSize="10.5"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="600"
                >
                  {String(m.hourNum).padStart(2, '0')}
                </text>
              </g>
            ))}

            {/* Sweep second hand */}
            {!hoveredOrder && (
              <line
                x1={cx}
                y1={cy}
                x2={secX}
                y2={secY}
                stroke={theme.accent}
                strokeWidth="1"
                strokeOpacity="0.4"
                strokeLinecap="round"
              />
            )}

            {/* Active pointer hand */}
            <line
              x1={cx}
              y1={cy}
              x2={handX}
              y2={handY}
              stroke={hoveredOrder ? STATUS_COLORS[hoveredOrder.status] : theme.text}
              strokeWidth="2"
              strokeOpacity={hoveredOrder ? 0.85 : 0.45}
              strokeLinecap="round"
              style={{ transition: 'all 0.25s cubic-bezier(0.22, 1, 0.36, 1)' }}
            />

            {/* Order Dots */}
            {plottedOrders.map((order) => {
              const color = STATUS_COLORS[order.status] || theme.accent;
              const isHovered = hoveredOrder?.id === order.id;
              return (
                <g
                  key={order.id}
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredOrder(order)}
                  onMouseLeave={() => setHoveredOrder(null)}
                  onClick={() => onSelectOrder(order)}
                >
                  {isHovered && (
                    <circle
                      cx={order.x}
                      cy={order.y}
                      r="13"
                      fill={color}
                      fillOpacity="0.22"
                    />
                  )}
                  <circle
                    cx={order.x}
                    cy={order.y}
                    r={isHovered ? 7 : 5}
                    fill={color}
                    stroke={theme.surface}
                    strokeWidth="2"
                    style={{ transition: 'r 0.15s ease' }}
                  />
                  {(order.showLabel || isHovered) && (
                    <text
                      x={order.x + 8}
                      y={order.y - 6}
                      fill={isHovered ? theme.text : theme.textMuted}
                      fontSize={isHovered ? '10' : '9'}
                      fontWeight={isHovered ? '700' : '500'}
                      fontFamily="Inter, sans-serif"
                    >
                      {order.city}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>

          {/* Center Dial Readout */}
          <div
            onClick={() => hoveredOrder && onSelectOrder(hoveredOrder)}
            className="absolute w-[104px] h-[104px] rounded-full flex flex-col items-center justify-center text-center px-2 pointer-events-none select-none"
          >
            {hoveredOrder ? (
              <>
                <span
                  className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full mb-0.5"
                  style={{
                    backgroundColor: `${STATUS_COLORS[hoveredOrder.status]}22`,
                    color: STATUS_COLORS[hoveredOrder.status],
                  }}
                >
                  {hoveredOrder.id}
                </span>
                <div className="text-xs font-bold leading-tight truncate max-w-[90px]">
                  {formatMoney(hoveredOrder.amount, regionCode)}
                </div>
                <div className="text-[9px] truncate max-w-[88px] mt-0.5" style={{ color: theme.textMuted }}>
                  {hoveredOrder.city}
                </div>
              </>
            ) : (
              <>
                <div className="font-display text-2xl font-extrabold leading-none">
                  {filteredOrders.length}
                </div>
                <div className="text-[10px] font-medium mt-1" style={{ color: theme.textMuted }}>
                  {statusFilter === 'All' ? 'Orders' : statusFilter}
                </div>
                <div className="text-[9px] font-mono mt-0.5" style={{ color: theme.accent }}>
                  {liveTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Right Filter Stack + Highlighted Order Preview */}
        <div className="w-full lg:w-48 flex flex-col gap-2 shrink-0">
          {[
            { key: 'All', label: 'All orders', dot: theme.text },
            { key: 'Pending', label: 'Pending', dot: STATUS_COLORS.Pending },
            { key: 'In transit', label: 'In transit', dot: STATUS_COLORS['In transit'] },
            { key: 'Delivered', label: 'Delivered', dot: STATUS_COLORS.Delivered },
          ].map((item) => {
            const active = statusFilter === item.key;
            return (
              <button
                key={item.key}
                onClick={() => onChangeStatusFilter(item.key)}
                className="flex items-center justify-between px-3 py-2 rounded-xl border text-xs font-medium transition-all cursor-pointer"
                style={{
                  backgroundColor: active ? theme.accentSoft : theme.surfaceMuted,
                  borderColor: active ? theme.accent : theme.border,
                  color: active ? theme.text : theme.textSecondary,
                }}
              >
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.dot }} />
                  {item.label}
                </span>
                <span className="font-mono text-[11px] font-bold">{counts[item.key]}</span>
              </button>
            );
          })}

          {/* Selected / Hovered Order Quick Card */}
          <div
            className="mt-1 p-3 rounded-2xl border text-xs transition-all"
            style={{
              backgroundColor: theme.surfaceMuted,
              borderColor: theme.border,
            }}
          >
            {hoveredOrder ? (
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-[11px]">{hoveredOrder.id}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" style={{ color: theme.accent }} />
                </div>
                <div className="font-semibold truncate">{hoveredOrder.customer}</div>
                <div className="flex items-center gap-1 text-[10px]" style={{ color: theme.textMuted }}>
                  <MapPin className="w-3 h-3" /> {hoveredOrder.city} · {hoveredOrder.date.split(',')[1]}
                </div>
              </div>
            ) : (
              <div className="flex items-start gap-2 text-[11px]" style={{ color: theme.textMuted }}>
                <Clock className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: theme.accent }} />
                <span>Hover a dot on the dial to inspect order timing & route.</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
