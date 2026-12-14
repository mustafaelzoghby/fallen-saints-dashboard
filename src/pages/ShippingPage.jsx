import React, { useState, useMemo, useEffect } from 'react';
import {
  Truck,
  PackageCheck,
  Clock,
  RotateCcw,
  Search,
  Navigation,
  Zap,
  Check,
  X,
} from 'lucide-react';
import { STORE_PRESETS } from '../theme/themes';

export default function ShippingPage({
  theme,
  storePresetId,
  shipments,
  focusRequest,
  onDispatchShipment,
  onMarkDelivered,
  onResolveReturn,
  onShowToast,
}) {
  const [tab, setTab] = useState('To ship');
  const [query, setQuery] = useState('');
  const [courierFilter, setCourierFilter] = useState('Any');
  const [turboTruck, setTurboTruck] = useState(false);
  const [trackingModal, setTrackingModal] = useState(null);
  const [dispatchModal, setDispatchModal] = useState(null);
  const [selectedCourier, setSelectedCourier] = useState('Blue Dart');

  const preset = STORE_PRESETS[storePresetId] || STORE_PRESETS['fallen-saints'];

  useEffect(() => {
    if (focusRequest?.query) {
      if (focusRequest.tab) setTab(focusRequest.tab);
      setQuery(focusRequest.query);
      setCourierFilter('Any');
    }
  }, [focusRequest]);

  const counts = useMemo(
    () => ({
      'To ship': shipments.filter((s) => s.tab === 'To ship').length,
      'In transit': shipments.filter((s) => s.tab === 'In transit').length,
      Delivered: shipments.filter((s) => s.tab === 'Delivered').length,
      Returns: shipments.filter((s) => s.tab === 'Returns').length,
    }),
    [shipments]
  );

  const filtered = useMemo(() => {
    return shipments.filter((s) => {
      if (s.tab !== tab) return false;
      if (courierFilter !== 'Any' && s.courier !== courierFilter) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        return (
          s.orderId.toLowerCase().includes(q) ||
          s.customer.toLowerCase().includes(q) ||
          s.tracking.toLowerCase().includes(q) ||
          s.city.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [shipments, tab, courierFilter, query]);

  return (
    <div className="space-y-5">
      {/* Hero Header with Tiny Moving Truck */}
      <div
        className="rounded-3xl border p-5 sm:p-6 relative overflow-hidden"
        style={{
          background: theme.isDark
            ? 'linear-gradient(135deg, rgba(25, 20, 46, 0.95) 0%, rgba(15, 23, 42, 0.96) 55%, rgba(16, 40, 48, 0.95) 100%)'
            : 'linear-gradient(135deg, #1E1B4B 0%, #0F172A 60%, #0F292E 100%)',
          borderColor: 'rgba(255,255,255,0.12)',
          color: '#F8FAFC',
        }}
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 relative z-10">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/10 text-emerald-300 mb-2">
              <Truck className="w-3 h-3" /> Fulfillment & Dispatch
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Shipping & delivery
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
              Monitor dispatch queues, courier handoffs, and transit timelines. Dispatches and deliveries sync live with orders.
            </p>
          </div>

          {/* Moving Truck Highway Widget */}
          <button
            onClick={() => {
              setTurboTruck((v) => !v);
              onShowToast(
                !turboTruck ? 'Express turbo dispatch mode! 🚚💨' : 'Cruising at standard speed 🚚'
              );
            }}
            title="Click to toggle turbo truck speed!"
            className="w-full lg:w-[340px] h-24 rounded-2xl border border-white/15 bg-black/35 backdrop-blur-md relative overflow-hidden text-left cursor-pointer group shrink-0"
          >
            {/* Brand Badge Top Right */}
            <div className="absolute top-2.5 right-3 flex items-center gap-1.5 z-10">
              <span
                className="text-[10px] font-bold px-2 py-0.5 rounded-md text-white tracking-wider"
                style={{ backgroundColor: preset.accentColor }}
              >
                {preset.brandName}
              </span>
              <span className="text-[10px] text-slate-400 flex items-center gap-0.5">
                <Zap className="w-2.5 h-2.5 text-amber-400" />
                {turboTruck ? 'Turbo' : 'Cruise'}
              </span>
            </div>

            <div className="absolute top-2.5 left-3 text-[10px] font-mono text-slate-400">
              LIVE FLEET · {counts['In transit']} IN TRANSIT
            </div>

            {/* Highway Dashed Road */}
            <svg className="absolute bottom-3 left-0 w-full h-4" viewBox="0 0 340 16" preserveAspectRatio="none">
              <line x1="0" y1="2" x2="340" y2="2" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
              <line
                x1="0"
                y1="10"
                x2="340"
                y2="10"
                stroke="rgba(255,255,255,0.35)"
                strokeWidth="2"
                strokeDasharray="10 8"
                className="animate-road-scroll"
              />
            </svg>

            {/* Moving Tiny SVG Truck */}
            <div
              className={`absolute bottom-4 left-0 ${
                turboTruck ? 'animate-truck-drive-fast' : 'animate-truck-drive'
              }`}
            >
              <div className="relative animate-truck-bounce flex items-end">
                {/* Exhaust puffs */}
                <span className="w-2 h-2 rounded-full bg-slate-300/60 mr-0.5 mb-2 animate-exhaust" />
                <span className="w-1.5 h-1.5 rounded-full bg-slate-200/40 mr-1 mb-3 animate-exhaust" />
                {/* Custom crisp SVG Delivery Truck */}
                <svg width="52" height="28" viewBox="0 0 52 28" fill="none">
                  {/* Cargo Box */}
                  <rect x="2" y="4" width="30" height="17" rx="3" fill="#10B981" />
                  <rect x="5" y="7" width="18" height="3" rx="1.5" fill="rgba(255,255,255,0.35)" />
                  {/* Cab */}
                  <path d="M32 9H42L48 15V21H32V9Z" fill="#E2E8F0" />
                  <path d="M35 11H41L45 15H35V11Z" fill="#0F172A" />
                  {/* Headlight beam */}
                  <polygon points="48,17 56,14 56,21 48,20" fill="rgba(253, 224, 71, 0.45)" />
                  {/* Wheels */}
                  <circle cx="12" cy="22" r="4" fill="#0F172A" stroke="#94A3B8" strokeWidth="1.5" />
                  <circle cx="39" cy="22" r="4" fill="#0F172A" stroke="#94A3B8" strokeWidth="1.5" />
                </svg>
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* 4 Shipping KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        {[
          { key: 'To ship', label: 'To ship', count: counts['To ship'], sub: 'Ready for label', icon: Clock, color: '#F59E0B' },
          { key: 'In transit', label: 'In transit', count: counts['In transit'], sub: 'With couriers', icon: Truck, color: '#38BDF8' },
          { key: 'Delivered', label: 'Delivered', count: counts.Delivered, sub: 'Completed handoffs', icon: PackageCheck, color: '#10B981' },
          { key: 'Returns', label: 'Open returns', count: counts.Returns, sub: 'Need a next step', icon: RotateCcw, color: '#F43F5E' },
        ].map((card) => {
          const Icon = card.icon;
          const active = tab === card.key;
          return (
            <button
              key={card.key}
              onClick={() => setTab(card.key)}
              className="rounded-2xl border p-4 text-left transition-all cursor-pointer hover:-translate-y-0.5"
              style={{
                backgroundColor: theme.surface,
                borderColor: active ? card.color : theme.border,
              }}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium" style={{ color: theme.textMuted }}>
                  {card.label}
                </span>
                <Icon className="w-4 h-4" style={{ color: card.color }} />
              </div>
              <div className="font-display text-2xl font-extrabold mt-1.5">{card.count}</div>
              <div className="text-[11px] mt-1" style={{ color: theme.textMuted }}>
                {card.sub}
              </div>
            </button>
          );
        })}
      </div>

      {/* Shipments Table Card */}
      <div
        className="rounded-3xl border overflow-hidden"
        style={{ backgroundColor: theme.surface, borderColor: theme.border }}
      >
        <div
          className="p-4 border-b flex flex-col lg:flex-row lg:items-center justify-between gap-3"
          style={{ borderColor: theme.border }}
        >
          <div className="flex flex-wrap items-center gap-1.5">
            {['To ship', 'In transit', 'Delivered', 'Returns'].map((t) => {
              const active = tab === t;
              return (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className="px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer transition-colors"
                  style={{
                    backgroundColor: active ? theme.primary : theme.surfaceMuted,
                    color: active ? theme.primaryText : theme.textSecondary,
                  }}
                >
                  {t} <span className="opacity-70 ml-0.5">{counts[t]}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs w-full sm:w-64"
              style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border }}
            >
              <Search className="w-3.5 h-3.5 shrink-0" style={{ color: theme.textMuted }} />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Order, customer or tracking number"
                className="bg-transparent outline-none w-full"
                style={{ color: theme.text }}
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  className="opacity-60 hover:opacity-100 cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <select
              value={courierFilter}
              onChange={(e) => setCourierFilter(e.target.value)}
              className="px-3 py-1.5 rounded-xl border text-xs font-medium outline-none cursor-pointer"
              style={{
                backgroundColor: theme.surfaceMuted,
                borderColor: theme.border,
                color: theme.text,
              }}
            >
              <option value="Any">Any courier</option>
              <option value="Blue Dart">Blue Dart</option>
              <option value="Delhivery">Delhivery</option>
              <option value="DTDC">DTDC</option>
              <option value="Aramex">Aramex</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr
                className="text-[10px] font-bold uppercase tracking-wider border-b"
                style={{ borderColor: theme.border, color: theme.textMuted, backgroundColor: theme.surfaceMuted }}
              >
                <th className="py-3 px-4">Order</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Courier</th>
                <th className="py-3 px-4">Tracking</th>
                <th className="py-3 px-4">Shipped</th>
                <th className="py-3 px-4">Expected</th>
                <th className="py-3 px-4">Delivery status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y text-xs" style={{ borderColor: theme.border }}>
              {filtered.map((s) => (
                <tr key={s.id} style={{ borderColor: theme.border }}>
                  <td className="py-3.5 px-4">
                    <div className="font-mono font-bold">{s.orderId}</div>
                    {s.express && (
                      <span className="text-[10px] font-semibold text-amber-500">Express</span>
                    )}
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="font-semibold">{s.customer}</div>
                    <div className="text-[10px]" style={{ color: theme.textMuted }}>
                      {s.city}
                    </div>
                  </td>
                  <td className="py-3.5 px-4 font-medium">{s.courier}</td>
                  <td className="py-3.5 px-4 font-mono" style={{ color: theme.textMuted }}>
                    {s.tracking || 'Not added'}
                  </td>
                  <td className="py-3.5 px-4" style={{ color: theme.textMuted }}>
                    {s.shipped}
                  </td>
                  <td className="py-3.5 px-4" style={{ color: theme.textMuted }}>
                    {s.expected}
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold"
                      style={{
                        backgroundColor:
                          s.tab === 'Delivered'
                            ? 'rgba(16, 185, 129, 0.14)'
                            : s.tab === 'In transit'
                            ? 'rgba(56, 189, 248, 0.14)'
                            : s.tab === 'Returns'
                            ? 'rgba(244, 63, 94, 0.14)'
                            : 'rgba(245, 158, 11, 0.14)',
                        color:
                          s.tab === 'Delivered'
                            ? '#10B981'
                            : s.tab === 'In transit'
                            ? '#38BDF8'
                            : s.tab === 'Returns'
                            ? '#F43F5E'
                            : '#F59E0B',
                      }}
                    >
                      {s.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right space-x-1.5 whitespace-nowrap">
                    {s.tab === 'To ship' && (
                      <button
                        onClick={() => setDispatchModal(s)}
                        className="px-3 py-1.5 rounded-xl text-[11px] font-semibold cursor-pointer transition-transform active:scale-95"
                        style={{ backgroundColor: theme.primary, color: theme.primaryText }}
                      >
                        Dispatch
                      </button>
                    )}
                    {s.tab === 'In transit' && (
                      <>
                        <button
                          onClick={() => setTrackingModal(s)}
                          className="px-2.5 py-1.5 rounded-xl border text-[11px] font-semibold cursor-pointer"
                          style={{ borderColor: theme.border, color: theme.text }}
                        >
                          Track
                        </button>
                        <button
                          onClick={() => onMarkDelivered(s.id)}
                          className="px-2.5 py-1.5 rounded-xl text-[11px] font-semibold cursor-pointer text-white"
                          style={{ backgroundColor: '#10B981' }}
                        >
                          Deliver
                        </button>
                      </>
                    )}
                    {s.tab === 'Delivered' && (
                      <button
                        onClick={() => setTrackingModal(s)}
                        className="px-2.5 py-1.5 rounded-xl border text-[11px] font-semibold cursor-pointer"
                        style={{ borderColor: theme.border, color: theme.textSecondary }}
                      >
                        Timeline
                      </button>
                    )}
                    {s.tab === 'Returns' && (
                      <>
                        <button
                          onClick={() => setTrackingModal(s)}
                          className="px-2.5 py-1.5 rounded-xl border text-[11px] font-semibold cursor-pointer"
                          style={{ borderColor: theme.border, color: theme.textSecondary }}
                        >
                          Timeline
                        </button>
                        <button
                          onClick={() => onResolveReturn?.(s.id, 'exchange')}
                          className="px-2.5 py-1.5 rounded-xl text-[11px] font-semibold cursor-pointer text-white"
                          style={{ backgroundColor: '#0EA5E9' }}
                        >
                          Exchange
                        </button>
                        <button
                          onClick={() => onResolveReturn?.(s.id, 'refund')}
                          className="px-2.5 py-1.5 rounded-xl text-[11px] font-semibold cursor-pointer text-white"
                          style={{ backgroundColor: '#8B5CF6' }}
                        >
                          Refund
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filtered.length === 0 && (
            <div className="py-10 text-center text-xs" style={{ color: theme.textMuted }}>
              No shipments match your filter in this queue.
            </div>
          )}
        </div>
      </div>

      {/* Dispatch Modal */}
      {dispatchModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/55 backdrop-blur-xs" onClick={() => setDispatchModal(null)} />
          <div
            className="relative z-10 w-full max-w-sm rounded-3xl border p-5 shadow-2xl space-y-4"
            style={{ backgroundColor: theme.surface, borderColor: theme.borderStrong, color: theme.text }}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-bold">Dispatch {dispatchModal.orderId}</h3>
              <button onClick={() => setDispatchModal(null)} className="p-1.5 rounded-lg cursor-pointer" style={{ backgroundColor: theme.surfaceMuted }}>
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs" style={{ color: theme.textMuted }}>
              Assign a courier partner for <strong>{dispatchModal.customer}</strong> ({dispatchModal.city}).
            </p>
            <div className="grid grid-cols-2 gap-2">
              {['Blue Dart', 'Delhivery', 'DTDC', 'Aramex'].map((c) => (
                <button
                  key={c}
                  onClick={() => setSelectedCourier(c)}
                  className="p-2.5 rounded-xl border text-xs font-semibold cursor-pointer"
                  style={{
                    backgroundColor: selectedCourier === c ? theme.accentSoft : theme.surfaceMuted,
                    borderColor: selectedCourier === c ? theme.accent : theme.border,
                    color: theme.text,
                  }}
                >
                  {c}
                </button>
              ))}
            </div>
            <button
              onClick={() => {
                onDispatchShipment(dispatchModal.id, selectedCourier);
                setDispatchModal(null);
              }}
              className="w-full py-2.5 rounded-xl text-xs font-bold cursor-pointer"
              style={{ backgroundColor: theme.primary, color: theme.primaryText }}
            >
              Generate tracking & dispatch
            </button>
          </div>
        </div>
      )}

      {/* Tracking Timeline Modal */}
      {trackingModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/55 backdrop-blur-xs" onClick={() => setTrackingModal(null)} />
          <div
            className="relative z-10 w-full max-w-md rounded-3xl border p-6 shadow-2xl space-y-4"
            style={{ backgroundColor: theme.surface, borderColor: theme.borderStrong, color: theme.text }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Navigation className="w-4 h-4" style={{ color: theme.accent }} />
                <h3 className="font-display text-base font-bold">
                  {trackingModal.orderId} · {trackingModal.courier}
                </h3>
              </div>
              <button onClick={() => setTrackingModal(null)} className="p-1.5 rounded-lg cursor-pointer" style={{ backgroundColor: theme.surfaceMuted }}>
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 pl-2">
              {[
                { label: `Order packed at ${preset.brandName} Studio`, time: 'Nov 1, 08:30 AM', done: true },
                { label: `Handed to ${trackingModal.courier}`, time: 'Nov 1, 02:15 PM', done: trackingModal.courier !== 'Not assigned' },
                { label: `Arrived at ${trackingModal.city} hub`, time: 'Nov 2, 06:40 AM', done: trackingModal.tab !== 'To ship' },
                { label: 'Delivered to customer', time: trackingModal.tab === 'Delivered' ? 'Delivered' : `ETA ${trackingModal.expected}`, done: trackingModal.tab === 'Delivered' },
              ].map((step, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div
                    className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                    style={{
                      backgroundColor: step.done ? theme.accentSoft : theme.surfaceMuted,
                      color: step.done ? theme.accent : theme.textMuted,
                    }}
                  >
                    <Check className="w-3 h-3" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold">{step.label}</div>
                    <div className="text-[11px]" style={{ color: theme.textMuted }}>
                      {step.time}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
