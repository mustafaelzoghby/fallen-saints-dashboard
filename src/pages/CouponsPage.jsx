import React, { useState, useMemo } from 'react';
import { Plus, Copy, Check, Scissors, Edit3, RotateCcw, X, Sparkles, Trash2 } from 'lucide-react';
import { formatMoney } from '../theme/themes';

const STATUS_STYLE = {
  Active: { bg: 'rgba(16, 185, 129, 0.14)', color: '#10B981' },
  Scheduled: { bg: 'rgba(56, 189, 248, 0.14)', color: '#38BDF8' },
  Expired: { bg: 'rgba(148, 163, 184, 0.18)', color: '#94A3B8' },
};

function MiniQr({ seed, color }) {
  const cells = [];
  let hash = 0;
  for (let i = 0; i < seed.length; i++) hash = (hash * 31 + seed.charCodeAt(i)) % 9973;

  for (let r = 0; r < 7; r++) {
    for (let c = 0; c < 7; c++) {
      const isCorner =
        (r < 2 && c < 2) || (r < 2 && c > 4) || (r > 4 && c < 2);
      const filled = isCorner || (hash + r * 13 + c * 7) % 3 !== 0;
      if (filled) {
        cells.push(<rect key={`${r}-${c}`} x={c * 5} y={r * 5} width="4" height="4" rx="0.8" fill={color} />);
      }
    }
  }
  return (
    <svg width="36" height="36" viewBox="0 0 35 35" className="shrink-0">
      {cells}
    </svg>
  );
}

function getDynamicHeadline(coupon, regionCode) {
  if (coupon.type === 'shipping') return 'FREE SHIPPING';
  if (coupon.type === 'percent') return `${coupon.value}% OFF`;
  return `${formatMoney(Number(coupon.value) || 200, regionCode)} OFF`;
}

export default function CouponsPage({
  theme,
  regionCode,
  coupons,
  onCreateCoupon,
  onUpdateCoupon,
  onDeleteCoupon,
  onToggleTearCoupon,
  onShowToast,
}) {
  const [tab, setTab] = useState('All');
  const [copiedId, setCopiedId] = useState(null);
  const [tearingId, setTearingId] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState(null);
  const [form, setForm] = useState({
    code: '',
    headline: '15% OFF',
    type: 'percent',
    value: 15,
    minOrder: 1499,
    maxUses: 250,
    expires: 'Dec 31, 2026',
    scope: 'All products',
    status: 'Active',
  });

  const counts = useMemo(
    () => ({
      All: coupons.length,
      Active: coupons.filter((c) => c.status === 'Active').length,
      Scheduled: coupons.filter((c) => c.status === 'Scheduled').length,
      Expired: coupons.filter((c) => c.status === 'Expired').length,
    }),
    [coupons]
  );

  const filtered = useMemo(
    () => (tab === 'All' ? coupons : coupons.filter((c) => c.status === tab)),
    [coupons, tab]
  );

  const copyCode = (coupon) => {
    navigator.clipboard?.writeText(coupon.code);
    setCopiedId(coupon.id);
    onShowToast(`Copied ${coupon.code} to clipboard`);
    setTimeout(() => setCopiedId(null), 1600);
  };

  const handleTear = (coupon) => {
    if (coupon.torn) {
      onToggleTearCoupon(coupon.id);
      onShowToast(`Re-attached stub for ${coupon.code}`);
      return;
    }
    setTearingId(coupon.id);
    navigator.clipboard?.writeText(coupon.code);
    setTimeout(() => {
      onToggleTearCoupon(coupon.id);
      setTearingId(null);
      onShowToast(`Tore off ${coupon.code}! Code copied & saved.`);
    }, 520);
  };

  const openCreateModal = () => {
    setEditingCoupon(null);
    setForm({
      code: `SAINT${Math.floor(10 + Math.random() * 89)}`,
      headline: '20% OFF',
      type: 'percent',
      value: 20,
      minOrder: 1499,
      maxUses: 250,
      expires: 'Dec 31, 2026',
      scope: 'All products',
      status: 'Active',
    });
    setModalOpen(true);
  };

  const openEditModal = (coupon) => {
    setEditingCoupon(coupon);
    setForm({
      code: coupon.code,
      headline: coupon.headline,
      type: coupon.type,
      value: coupon.value,
      minOrder: coupon.minOrder,
      maxUses: coupon.maxUses || 250,
      expires: coupon.expires || 'Dec 31, 2026',
      scope: coupon.scope,
      status: coupon.status,
    });
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const cleanedCode = form.code.trim().toUpperCase() || 'NEWDROP';
    const computedHeadline = getDynamicHeadline(form, regionCode);

    if (editingCoupon) {
      onUpdateCoupon({
        ...editingCoupon,
        ...form,
        code: cleanedCode,
        headline: computedHeadline,
      });
    } else {
      onCreateCoupon({
        id: `CPN-${Date.now()}`,
        ...form,
        code: cleanedCode,
        headline: computedHeadline,
        uses: 0,
        torn: false,
      });
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold tracking-tight">
            Discounts & coupons
          </h1>
          <p className="text-xs sm:text-sm mt-1" style={{ color: theme.textMuted }}>
            Ticket-style promo codes — click <strong>Tear off</strong> on any stub to detach & copy it.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold cursor-pointer shadow-sm transition-transform active:scale-95"
          style={{ backgroundColor: theme.primary, color: theme.primaryText }}
        >
          <Plus className="w-4 h-4" />
          Create coupon
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {['All', 'Active', 'Scheduled', 'Expired'].map((t) => {
          const active = tab === t;
          return (
            <button
              key={t}
              onClick={() => setTab(t)}
              className="px-3.5 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer transition-colors"
              style={{
                backgroundColor: active ? theme.primary : theme.surface,
                borderColor: active ? theme.primary : theme.border,
                color: active ? theme.primaryText : theme.textSecondary,
              }}
            >
              {t} <span className="opacity-70 ml-1">{counts[t]}</span>
            </button>
          );
        })}
      </div>

      {/* Perforated Tickets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((coupon) => {
          const badge = STATUS_STYLE[coupon.status] || STATUS_STYLE.Active;
          const isTearing = tearingId === coupon.id;
          const displayHeadline = getDynamicHeadline(coupon, regionCode);
          const maxUses = coupon.maxUses || 250;
          const usagePct = Math.min(100, Math.round((coupon.uses / Math.max(1, maxUses)) * 100));

          return (
            <div key={coupon.id} className="relative flex items-stretch group">
              {/* Left Ticket Body */}
              <div
                className="flex-1 rounded-l-2xl border border-r-0 p-4 flex flex-col justify-between transition-all"
                style={{
                  backgroundColor: theme.ticketBg,
                  borderColor: theme.border,
                }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: badge.bg, color: badge.color }}
                    >
                      {coupon.status}
                    </span>
                    <span className="text-[10px] font-mono" style={{ color: theme.textMuted }}>
                      {coupon.uses} / {maxUses}
                    </span>
                  </div>

                  <div className="font-display text-xl font-extrabold tracking-tight">
                    {displayHeadline}
                  </div>
                  <div className="font-mono text-xs font-bold mt-0.5 tracking-wider" style={{ color: theme.accent }}>
                    {coupon.code}
                  </div>
                  <div className="text-[11px] mt-1.5" style={{ color: theme.textMuted }}>
                    {coupon.minOrder > 0 ? `Min ${formatMoney(coupon.minOrder, regionCode)} · ` : ''}
                    {coupon.scope}
                  </div>

                  {/* Usage progress bar */}
                  <div className="mt-2.5">
                    <div className="h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: theme.surfaceMuted }}>
                      <div
                        className="h-full rounded-full transition-all"
                        style={{ width: `${usagePct}%`, backgroundColor: badge.color }}
                      />
                    </div>
                    <div className="text-[10px] mt-1" style={{ color: theme.textMuted }}>
                      Expires: {coupon.expires || 'No expiry'}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 mt-3 pt-2.5 border-t" style={{ borderColor: theme.border }}>
                  <button
                    onClick={() => copyCode(coupon)}
                    className="flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-semibold cursor-pointer transition-colors"
                    style={{
                      backgroundColor: theme.surfaceMuted,
                      borderColor: theme.border,
                      color: theme.text,
                    }}
                  >
                    {copiedId === coupon.id ? (
                      <>
                        <Check className="w-3 h-3" style={{ color: '#10B981' }} /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" /> Copy
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => openEditModal(coupon)}
                    className="flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-semibold cursor-pointer"
                    style={{
                      backgroundColor: theme.surfaceMuted,
                      borderColor: theme.border,
                      color: theme.textSecondary,
                    }}
                  >
                    <Edit3 className="w-3 h-3" /> Edit
                  </button>
                </div>
              </div>

              {/* Perforation Seam with Semi-Circle Notches */}
              <div
                className="relative w-4 flex flex-col items-center justify-between py-2"
                style={{
                  backgroundColor: theme.ticketBg,
                  borderTop: `1px solid ${theme.border}`,
                  borderBottom: `1px solid ${theme.border}`,
                }}
              >
                <span
                  className="w-3.5 h-3.5 rounded-full -mt-4 border"
                  style={{ backgroundColor: theme.bg, borderColor: theme.border }}
                />
                <div
                  className="flex-1 w-0 border-l-2 border-dashed my-1"
                  style={{ borderColor: theme.borderStrong }}
                />
                <span
                  className="w-3.5 h-3.5 rounded-full -mb-4 border"
                  style={{ backgroundColor: theme.bg, borderColor: theme.border }}
                />
              </div>

              {/* Right Tear-off Stub */}
              <div
                className={`w-28 rounded-r-2xl border border-l-0 p-3 flex flex-col items-center justify-between text-center relative transition-all ${
                  isTearing ? 'animate-ticket-tear' : ''
                }`}
                style={{
                  backgroundColor: coupon.torn ? theme.surfaceMuted : theme.ticketStubBg,
                  borderColor: theme.border,
                  opacity: coupon.torn && !isTearing ? 0.55 : 1,
                }}
              >
                {isTearing && (
                  <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-amber-400 animate-ping" />
                  </div>
                )}

                <div className="text-[9px] font-mono uppercase tracking-wider" style={{ color: theme.textMuted }}>
                  {coupon.torn ? 'Torn stub' : 'Scan / Tear'}
                </div>

                <div className="p-1.5 rounded-lg bg-white border border-slate-200 my-1">
                  <MiniQr seed={coupon.code} color="#0F172A" />
                </div>

                <button
                  onClick={() => handleTear(coupon)}
                  className="w-full flex items-center justify-center gap-1 py-1 px-2 rounded-lg text-[10px] font-bold cursor-pointer transition-transform active:scale-95"
                  style={{
                    backgroundColor: coupon.torn ? theme.surface : theme.primary,
                    color: coupon.torn ? theme.textSecondary : theme.primaryText,
                    border: coupon.torn ? `1px solid ${theme.border}` : 'none',
                  }}
                >
                  {coupon.torn ? (
                    <>
                      <RotateCcw className="w-2.5 h-2.5" /> Undo
                    </>
                  ) : (
                    <>
                      <Scissors className="w-2.5 h-2.5" /> Tear off
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Create / Edit Coupon Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/55 backdrop-blur-xs" onClick={() => setModalOpen(false)} />
          <form
            onSubmit={handleSave}
            className="relative z-10 w-full max-w-md rounded-3xl border p-6 shadow-2xl space-y-4"
            style={{ backgroundColor: theme.surface, borderColor: theme.borderStrong, color: theme.text }}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-bold">
                {editingCoupon ? `Edit ${editingCoupon.code}` : 'Create ticket coupon'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-lg cursor-pointer"
                style={{ backgroundColor: theme.surfaceMuted }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block text-[11px] font-semibold mb-1" style={{ color: theme.textMuted }}>
                  Promo Code
                </label>
                <input
                  required
                  value={form.code}
                  onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })}
                  className="w-full px-3 py-2 rounded-xl border font-mono font-bold outline-none"
                  style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border, color: theme.text }}
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold mb-1" style={{ color: theme.textMuted }}>
                  Status
                </label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border outline-none"
                  style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border, color: theme.text }}
                >
                  <option value="Active">Active</option>
                  <option value="Scheduled">Scheduled</option>
                  <option value="Expired">Expired</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold mb-1" style={{ color: theme.textMuted }}>
                  Discount Type
                </label>
                <select
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border outline-none"
                  style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border, color: theme.text }}
                >
                  <option value="percent">Percentage (%)</option>
                  <option value="fixed">Fixed amount</option>
                  <option value="shipping">Free shipping</option>
                </select>
              </div>

              {form.type !== 'shipping' && (
                <div>
                  <label className="block text-[11px] font-semibold mb-1" style={{ color: theme.textMuted }}>
                    Value
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={form.value}
                    onChange={(e) => setForm({ ...form, value: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl border font-mono outline-none"
                    style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border, color: theme.text }}
                  />
                </div>
              )}

              <div>
                <label className="block text-[11px] font-semibold mb-1" style={{ color: theme.textMuted }}>
                  Min Order
                </label>
                <input
                  type="number"
                  min="0"
                  value={form.minOrder}
                  onChange={(e) => setForm({ ...form, minOrder: Number(e.target.value) })}
                  className="w-full px-3 py-2 rounded-xl border font-mono outline-none"
                  style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border, color: theme.text }}
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold mb-1" style={{ color: theme.textMuted }}>
                  Max Uses
                </label>
                <input
                  type="number"
                  min="1"
                  value={form.maxUses}
                  onChange={(e) => setForm({ ...form, maxUses: Number(e.target.value) })}
                  className="w-full px-3 py-2 rounded-xl border font-mono outline-none"
                  style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border, color: theme.text }}
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold mb-1" style={{ color: theme.textMuted }}>
                  Expires
                </label>
                <input
                  value={form.expires}
                  onChange={(e) => setForm({ ...form, expires: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border outline-none"
                  style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border, color: theme.text }}
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold mb-1" style={{ color: theme.textMuted }}>
                  Scope / Note
                </label>
                <input
                  value={form.scope}
                  onChange={(e) => setForm({ ...form, scope: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border outline-none"
                  style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border, color: theme.text }}
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              {editingCoupon && onDeleteCoupon ? (
                <button
                  type="button"
                  onClick={() => {
                    onDeleteCoupon(editingCoupon.id);
                    setModalOpen(false);
                  }}
                  className="flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold cursor-pointer text-rose-500 hover:bg-rose-500/10"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Delete
                </button>
              ) : (
                <span />
              )}

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl border text-xs font-semibold cursor-pointer"
                  style={{ borderColor: theme.border, color: theme.textSecondary }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-bold cursor-pointer"
                  style={{ backgroundColor: theme.primary, color: theme.primaryText }}
                >
                  {editingCoupon ? 'Save changes' : 'Print ticket'}
                </button>
              </div>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
