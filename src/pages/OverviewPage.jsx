import React, { useState, useEffect, useMemo } from 'react';
import {
  Clock,
  Truck,
  CheckCircle2,
  Package,
  TrendingUp,
  BarChart3,
  Radio,
  Sparkles,
  X,
} from 'lucide-react';
import OrderClock from '../components/OrderClock';
import { formatMoney, STORE_PRESETS } from '../theme/themes';
import { REVENUE_SPARKLINE, SALES_CALENDAR_DAYS } from '../data/mockData';

const TIMEFRAMES = [
  { id: '1D', label: '1D', mult: 0.08 },
  { id: '7D', label: '7D', mult: 0.34 },
  { id: '30D', label: '30D', mult: 1 },
  { id: '90D', label: '90D', mult: 2.75 },
  { id: 'YTD', label: 'YTD', mult: 5.4 },
  { id: 'All', label: 'All', mult: 8.2 },
];

export default function OverviewPage({
  theme,
  storePresetId,
  regionCode,
  orders,
  payments = [],
  products = [],
  feed,
  onAddLiveFeedItem,
  onSelectOrder,
  onNavigate,
}) {
  const [timeframe, setTimeframe] = useState('30D');
  const [isLive, setIsLive] = useState(true);
  const [clockFilter, setClockFilter] = useState('All');
  const [feedTab, setFeedTab] = useState('All');
  const [calendarMode, setCalendarMode] = useState('Revenue');
  const [hoveredDay, setHoveredDay] = useState(SALES_CALENDAR_DAYS[1]);
  const [analyticsOpen, setAnalyticsOpen] = useState(false);

  const preset = STORE_PRESETS[storePresetId] || STORE_PRESETS['fallen-saints'];
  const tf = TIMEFRAMES.find((t) => t.id === timeframe) || TIMEFRAMES[2];

  // Subtle live stream simulation when Live is active
  useEffect(() => {
    if (!isLive) return;
    const interval = setInterval(() => {
      onAddLiveFeedItem();
    }, 9500);
    return () => clearInterval(interval);
  }, [isLive, onAddLiveFeedItem]);

  const baseRevenue = 1028000 * tf.mult;
  const pendingCount = orders.filter((o) => o.status === 'Pending').length;
  const transitCount = orders.filter((o) => o.status === 'In transit').length;
  const deliveredCount = orders.filter((o) => o.status === 'Delivered').length;
  const refundsCount = payments.filter((p) => p.status === 'Refunded').length;

  const filteredFeed = feedTab === 'All' ? feed : feed.filter((f) => f.type === feedTab);

  const funnelSteps = [
    { label: 'Store visits', value: Math.round(12480 * tf.mult), pct: 100, color: theme.textMuted },
    { label: 'Added to cart', value: Math.round(3190 * tf.mult), pct: 58, color: '#38BDF8' },
    { label: 'Checkout', value: Math.round(1640 * tf.mult), pct: 34, color: '#A78BFA' },
    { label: 'Purchased', value: Math.round(942 * tf.mult), pct: 20, color: theme.accent },
  ];

  const analytics = useMemo(() => {
    const totalOrderSum = orders.reduce((sum, o) => sum + o.amount, 0);
    const aov = orders.length ? Math.round(totalOrderSum / orders.length) : 0;

    const cityCounts = orders.reduce((acc, o) => {
      acc[o.city] = (acc[o.city] || 0) + 1;
      return acc;
    }, {});
    const sortedCities = Object.entries(cityCounts).sort((a, b) => b[1] - a[1]);
    const topCity = sortedCities[0]?.[0] || 'Mumbai';
    const topCityShare = orders.length
      ? `${Math.round(((sortedCities[0]?.[1] || 0) / orders.length) * 100)}% share`
      : '0% share';

    const customerOrderCounts = orders.reduce((acc, o) => {
      acc[o.customer] = (acc[o.customer] || 0) + 1;
      return acc;
    }, {});
    const uniqueCustomers = Object.keys(customerOrderCounts).length;
    const repeatCustomers = Object.values(customerOrderCounts).filter((c) => c > 1).length;
    const repeatRate = uniqueCustomers
      ? `${((repeatCustomers / uniqueCustomers) * 100).toFixed(1)}%`
      : '0%';

    const refundRate = payments.length
      ? `${((refundsCount / payments.length) * 100).toFixed(1)}%`
      : '0%';

    const methodMap = payments.reduce((acc, p) => {
      acc[p.method] = (acc[p.method] || 0) + 1;
      return acc;
    }, {});
    const methodBreakdown = Object.entries(methodMap)
      .sort((a, b) => b[1] - a[1])
      .map(([method, count]) => ({
        method,
        count,
        pct: payments.length ? Math.round((count / payments.length) * 100) : 0,
      }));

    const topProducts = products.slice().sort((a, b) => b.sold - a.sold).slice(0, 4);

    return {
      aov,
      topCity,
      topCityShare,
      repeatRate,
      refundRate,
      deliveredRate: orders.length ? `${Math.round((deliveredCount / orders.length) * 100)}%` : '0%',
      methodBreakdown,
      topProducts,
    };
  }, [orders, payments, products, refundsCount, deliveredCount]);

  const greetingHour = new Date().getHours();
  const greeting =
    greetingHour < 12 ? 'Good morning' : greetingHour < 18 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="space-y-5">
      {/* Greeting & Timeframe Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
            {greeting}, Mustafa
          </h1>
          <p className="text-xs sm:text-sm mt-1" style={{ color: theme.textMuted }}>
            Monday, November 2, 2026 · {orders.length} active orders · {transitCount} in transit ·{' '}
            <span style={{ color: '#F59E0B' }} className="font-medium">
              {pendingCount} awaiting dispatch
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Live Indicator */}
          <button
            onClick={() => setIsLive((v) => !v)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer transition-all"
            style={{
              backgroundColor: isLive ? theme.accentSoft : theme.surface,
              borderColor: isLive ? theme.accent : theme.border,
              color: isLive ? theme.accent : theme.textMuted,
            }}
          >
            <span className="relative flex h-2 w-2">
              {isLive && (
                <span
                  className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                  style={{ backgroundColor: theme.accent }}
                />
              )}
              <span
                className="relative inline-flex rounded-full h-2 w-2"
                style={{ backgroundColor: isLive ? theme.accent : theme.textMuted }}
              />
            </span>
            Live
          </button>

          {/* Timeframe Pills */}
          <div
            className="flex items-center p-1 rounded-xl border"
            style={{ backgroundColor: theme.surface, borderColor: theme.border }}
          >
            {TIMEFRAMES.map((t) => {
              const active = timeframe === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setTimeframe(t.id)}
                  className="px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer"
                  style={{
                    backgroundColor: active ? theme.primary : 'transparent',
                    color: active ? theme.primaryText : theme.textMuted,
                  }}
                >
                  {t.label}
                </button>
              );
            })}
          </div>

          <button
            onClick={() => setAnalyticsOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer transition-transform active:scale-95"
            style={{
              backgroundColor: theme.primary,
              color: theme.primaryText,
            }}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            Full analytics
          </button>
        </div>
      </div>

      {/* Row 1: Hero Revenue Dot-Matrix + 4 Order Status KPIs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Total Revenue Card */}
        <div
          className="lg:col-span-5 rounded-3xl border p-5 flex flex-col justify-between gap-4"
          style={{ backgroundColor: theme.surface, borderColor: theme.border }}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-xs font-medium" style={{ color: theme.textMuted }}>
                Total revenue · Last {timeframe}
              </div>
              <div className="flex items-baseline gap-2.5 mt-1">
                <span className="font-display text-3xl font-extrabold tracking-tight">
                  {formatMoney(baseRevenue, regionCode, true)}
                </span>
                <span
                  className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: theme.accentSoft, color: theme.accent }}
                >
                  <TrendingUp className="w-3 h-3" /> +18.4%
                </span>
              </div>
            </div>

            <span
              className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border"
              style={{
                backgroundColor: theme.surfaceMuted,
                borderColor: theme.border,
                color: theme.textSecondary,
              }}
            >
              {preset.brandName}
            </span>
          </div>

          {/* Dot-matrix Vertical Bar Sparkline */}
          <div className="flex items-end justify-between gap-1 h-16 pt-2">
            {REVENUE_SPARKLINE.map((val, idx) => {
              const dots = Math.max(2, Math.round((val / 100) * 7));
              const isRecent = idx >= REVENUE_SPARKLINE.length - 5;
              const estAmount = Math.round((val / 100) * 52000 * tf.mult);
              return (
                <div
                  key={idx}
                  title={`Day ${idx + 1}: ${formatMoney(estAmount, regionCode)}`}
                  className="flex flex-col-reverse gap-[3px] items-center flex-1 group cursor-pointer"
                >
                  {Array.from({ length: dots }, (_, d) => (
                    <span
                      key={d}
                      className="w-1.5 h-1.5 rounded-full transition-transform group-hover:scale-125"
                      style={{
                        backgroundColor: isRecent ? theme.accent : theme.textMuted,
                        opacity: isRecent ? 0.95 : 0.35 + d / 10,
                      }}
                    />
                  ))}
                </div>
              );
            })}
          </div>
        </div>

        {/* 4 Status Cards */}
        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            {
              key: 'All',
              count: orders.length,
              label: 'All orders',
              sub: '100% tracked',
              icon: Package,
              tint: theme.surfaceMuted,
              iconColor: theme.text,
            },
            {
              key: 'Pending',
              count: pendingCount,
              label: 'Pending',
              sub: 'Need packing',
              icon: Clock,
              tint: 'rgba(245, 158, 11, 0.11)',
              iconColor: '#F59E0B',
            },
            {
              key: 'In transit',
              count: transitCount,
              label: 'In transit',
              sub: 'With couriers',
              icon: Truck,
              tint: 'rgba(14, 165, 233, 0.11)',
              iconColor: '#0EA5E9',
            },
            {
              key: 'Delivered',
              count: deliveredCount,
              label: 'Delivered',
              sub: `${Math.round((deliveredCount / Math.max(1, orders.length)) * 100)}% of orders`,
              icon: CheckCircle2,
              tint: 'rgba(16, 185, 129, 0.11)',
              iconColor: '#10B981',
            },
          ].map((card) => {
            const Icon = card.icon;
            const active = clockFilter === card.key;
            return (
              <button
                key={card.key}
                onClick={() => setClockFilter(card.key)}
                className="rounded-3xl border p-4 text-left flex flex-col justify-between transition-all cursor-pointer hover:-translate-y-0.5"
                style={{
                  backgroundColor: theme.surface,
                  borderColor: active ? card.iconColor : theme.border,
                  boxShadow: active ? `0 0 0 1px ${card.iconColor}40` : 'none',
                }}
              >
                <div className="flex items-center justify-between w-full">
                  <span className="font-display text-2xl font-extrabold">{card.count}</span>
                  <span
                    className="w-8 h-8 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: card.tint, color: card.iconColor }}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                </div>
                <div className="mt-4">
                  <div className="text-xs font-semibold">{card.label}</div>
                  <div className="text-[11px] mt-0.5" style={{ color: theme.textMuted }}>
                    {card.sub}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Row 2: Order Clock (7 cols) + Checkout Funnel & Store Feed (5 cols) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <div className="xl:col-span-7">
          <OrderClock
            orders={orders}
            statusFilter={clockFilter}
            onChangeStatusFilter={setClockFilter}
            onSelectOrder={onSelectOrder}
            theme={theme}
            regionCode={regionCode}
          />
        </div>

        <div className="xl:col-span-5 flex flex-col gap-4">
          {/* Checkout Funnel */}
          <div
            className="rounded-3xl border p-5"
            style={{ backgroundColor: theme.surface, borderColor: theme.border }}
          >
            <div className="flex items-center justify-between mb-3">
              <div>
                <h2 className="font-display text-sm font-bold">Checkout funnel</h2>
                <p className="text-[11px]" style={{ color: theme.textMuted }}>
                  Last {timeframe} · Storefront sessions
                </p>
              </div>
              <span
                className="text-xs font-mono font-bold px-2.5 py-1 rounded-full"
                style={{ backgroundColor: theme.accentSoft, color: theme.accent }}
              >
                7.5% conv.
              </span>
            </div>

            <div className="space-y-2.5">
              {funnelSteps.map((step) => (
                <div key={step.label} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span style={{ color: theme.textSecondary }}>{step.label}</span>
                    <span className="font-mono font-semibold">{step.value.toLocaleString()}</span>
                  </div>
                  <div
                    className="h-2 rounded-full overflow-hidden"
                    style={{ backgroundColor: theme.surfaceMuted }}
                  >
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${step.pct}%`, backgroundColor: step.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Store Feed */}
          <div
            className="rounded-3xl border p-5 flex-1 flex flex-col justify-between"
            style={{ backgroundColor: theme.surface, borderColor: theme.border }}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <h2 className="font-display text-sm font-bold">Store feed</h2>
                  <span
                    className="flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full"
                    style={{ backgroundColor: theme.accentSoft, color: theme.accent }}
                  >
                    <Radio className="w-3 h-3" />
                    {isLive ? 'Streaming' : 'Paused'}
                  </span>
                </div>

                <div className="flex items-center gap-1">
                  {['All', 'Orders', 'Payments', 'Refunds'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setFeedTab(tab)}
                      className="px-2 py-1 rounded-lg text-[10px] font-semibold cursor-pointer transition-colors"
                      style={{
                        backgroundColor: feedTab === tab ? theme.surfaceMuted : 'transparent',
                        color: feedTab === tab ? theme.text : theme.textMuted,
                      }}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 mb-3">
                <div className="p-2 rounded-xl border text-center" style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border }}>
                  <div className="text-[10px]" style={{ color: theme.textMuted }}>Orders</div>
                  <div className="font-mono text-xs font-bold">{orders.length}</div>
                </div>
                <div className="p-2 rounded-xl border text-center" style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border }}>
                  <div className="text-[10px]" style={{ color: theme.textMuted }}>Avg pace</div>
                  <div className="font-mono text-xs font-bold">1.7m</div>
                </div>
                <div className="p-2 rounded-xl border text-center" style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border }}>
                  <div className="text-[10px]" style={{ color: theme.textMuted }}>Refunds</div>
                  <div className="font-mono text-xs font-bold">{refundsCount}</div>
                </div>
              </div>

              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {filteredFeed.slice(0, 6).map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-2 p-2.5 rounded-2xl border text-xs"
                    style={{
                      backgroundColor: theme.surfaceMuted,
                      borderColor: theme.border,
                    }}
                  >
                    <div className="min-w-0">
                      <div className="font-semibold truncate">{item.title}</div>
                      <div className="text-[10px] truncate" style={{ color: theme.textMuted }}>
                        {item.detail} · {item.time}
                      </div>
                    </div>
                    {item.amount !== 0 && (
                      <span
                        className="font-mono text-xs font-bold shrink-0"
                        style={{ color: item.amount < 0 ? '#EF4444' : theme.accent }}
                      >
                        {item.amount < 0 ? '-' : '+'}
                        {formatMoney(Math.abs(item.amount), regionCode)}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Row 3: Sales Calendar */}
      <div
        className="rounded-3xl border p-5"
        style={{ backgroundColor: theme.surface, borderColor: theme.border }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="font-display text-base font-bold">Sales calendar</h2>
            <p className="text-xs" style={{ color: theme.textMuted }}>
              Hover or click any day · Today (Nov 2) is highlighted
            </p>
          </div>

          <div className="flex items-center gap-3">
            {hoveredDay && (
              <div
                className="hidden sm:flex items-center gap-3 px-3 py-1.5 rounded-xl border text-xs"
                style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border }}
              >
                <span className="font-bold">{hoveredDay.label}</span>
                <span className="font-mono font-semibold" style={{ color: theme.accent }}>
                  {formatMoney(hoveredDay.revenue, regionCode)}
                </span>
                <span style={{ color: theme.textMuted }}>{hoveredDay.orders} orders</span>
              </div>
            )}

            <div
              className="flex items-center p-1 rounded-xl border"
              style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border }}
            >
              {['Revenue', 'Orders'].map((m) => (
                <button
                  key={m}
                  onClick={() => setCalendarMode(m)}
                  className="px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer transition-colors"
                  style={{
                    backgroundColor: calendarMode === m ? theme.surface : 'transparent',
                    color: calendarMode === m ? theme.text : theme.textMuted,
                  }}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          {/* 30-day Tile Grid */}
          <div className="lg:col-span-8 grid grid-cols-10 sm:grid-cols-15 gap-1.5">
            {SALES_CALENDAR_DAYS.map((d) => {
              const active = hoveredDay?.day === d.day;
              const val = calendarMode === 'Revenue' ? d.revenue : d.orders;
              const maxVal = calendarMode === 'Revenue' ? 60000 : 22;
              const opacity = Math.max(0.16, Math.min(1, val / maxVal));
              return (
                <button
                  key={d.day}
                  onMouseEnter={() => setHoveredDay(d)}
                  onClick={() => setHoveredDay(d)}
                  className="aspect-square rounded-lg border flex flex-col items-center justify-center text-[10px] font-mono transition-transform hover:scale-110 cursor-pointer relative"
                  style={{
                    backgroundColor: theme.accent,
                    opacity: active ? 1 : opacity,
                    borderColor: d.isToday ? theme.text : 'transparent',
                    borderWidth: d.isToday ? '2px' : '1px',
                    color: theme.isDark ? '#04120C' : '#FFFFFF',
                    fontWeight: 700,
                  }}
                  title={`${d.label}: ${formatMoney(d.revenue, regionCode)} (${d.orders} orders)`}
                >
                  {d.day}
                </button>
              );
            })}
          </div>

          {/* Right Day Breakdown Bars */}
          <div
            className="lg:col-span-4 rounded-2xl border p-4 space-y-2.5"
            style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border }}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold">{hoveredDay?.label}, 2026</span>
              <button
                onClick={() => onNavigate('payments')}
                className="text-[11px] font-semibold cursor-pointer hover:underline"
                style={{ color: theme.accent }}
              >
                View ledger →
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <div className="text-[10px]" style={{ color: theme.textMuted }}>Revenue</div>
                <div className="font-mono text-base font-bold">
                  {formatMoney(hoveredDay?.revenue || 34200, regionCode)}
                </div>
              </div>
              <div>
                <div className="text-[10px]" style={{ color: theme.textMuted }}>Orders</div>
                <div className="font-mono text-base font-bold">{hoveredDay?.orders || 12}</div>
              </div>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: theme.surface }}>
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${Math.min(100, Math.round(((hoveredDay?.revenue || 34200) / 60000) * 100))}%`,
                  backgroundColor: theme.accent,
                }}
              />
            </div>
            <div className="text-[11px]" style={{ color: theme.textMuted }}>
              Avg order value:{' '}
              <span className="font-mono font-semibold" style={{ color: theme.text }}>
                {formatMoney(Math.round((hoveredDay?.revenue || 34200) / Math.max(1, hoveredDay?.orders || 12)), regionCode)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Full Analytics Drawer / Modal */}
      {analyticsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/55 backdrop-blur-xs" onClick={() => setAnalyticsOpen(false)} />
          <div
            className="relative z-10 w-full max-w-2xl rounded-3xl border p-6 shadow-2xl space-y-5 max-h-[88vh] overflow-y-auto"
            style={{ backgroundColor: theme.surface, borderColor: theme.borderStrong, color: theme.text }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5" style={{ color: theme.accent }} />
                <h3 className="font-display text-lg font-bold">Store Performance Breakdown</h3>
              </div>
              <button
                onClick={() => setAnalyticsOpen(false)}
                className="p-2 rounded-xl cursor-pointer"
                style={{ backgroundColor: theme.surfaceMuted }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Live computed KPIs */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {[
                { label: 'Average Order Value', value: formatMoney(analytics.aov, regionCode), delta: `Across ${orders.length} orders` },
                { label: 'Repeat Customer Rate', value: analytics.repeatRate, delta: 'Live order graph' },
                { label: 'Delivered Share', value: analytics.deliveredRate, delta: `${deliveredCount} completed` },
                { label: 'Total Transactions', value: String(payments.length), delta: `${payments.filter((p) => p.status === 'Success').length} captured` },
                { label: 'Top City', value: analytics.topCity, delta: analytics.topCityShare },
                { label: 'Refund Rate', value: analytics.refundRate, delta: `${refundsCount} refunded` },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="p-3.5 rounded-2xl border"
                  style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border }}
                >
                  <div className="text-[11px]" style={{ color: theme.textMuted }}>{stat.label}</div>
                  <div className="font-display text-lg font-extrabold mt-1">{stat.value}</div>
                  <div className="text-[11px] font-semibold mt-0.5" style={{ color: theme.accent }}>
                    {stat.delta}
                  </div>
                </div>
              ))}
            </div>

            {/* Payment Method Mix + Top Products */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div
                className="p-4 rounded-2xl border space-y-2.5"
                style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border }}
              >
                <div className="text-xs font-bold">Payment Method Mix</div>
                {analytics.methodBreakdown.map((m) => (
                  <div key={m.method} className="space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span style={{ color: theme.textSecondary }}>{m.method}</span>
                      <span className="font-mono font-semibold">{m.pct}% ({m.count})</span>
                    </div>
                    <div className="h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: theme.surface }}>
                      <div className="h-full rounded-full" style={{ width: `${m.pct}%`, backgroundColor: theme.accent }} />
                    </div>
                  </div>
                ))}
              </div>

              <div
                className="p-4 rounded-2xl border space-y-2.5"
                style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border }}
              >
                <div className="text-xs font-bold">Top Selling Products ({preset.brandName})</div>
                {analytics.topProducts.map((p) => (
                  <div key={p.id} className="flex items-center justify-between text-xs">
                    <span className="truncate pr-2 font-medium">{p.name}</span>
                    <span className="font-mono text-[11px] shrink-0" style={{ color: theme.accent }}>
                      {p.sold} sold
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
