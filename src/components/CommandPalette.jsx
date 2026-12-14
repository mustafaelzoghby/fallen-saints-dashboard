import React, { useState, useEffect, useMemo } from 'react';
import { Search, ArrowRight, Palette, ShoppingBag, Ticket, Truck, LayoutGrid, CreditCard, MessageSquare, CalendarDays } from 'lucide-react';
import { THEMES, formatMoney } from '../theme/themes';

export default function CommandPalette({
  open,
  onClose,
  theme,
  orders,
  coupons,
  regionCode,
  onNavigate,
  onChangeTheme,
  onSelectOrder,
}) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (open) setQuery('');
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) onClose();
      }
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    const pages = [
      { kind: 'Page', label: 'Overview & Order Clock', sub: 'Home dashboard', icon: LayoutGrid, action: () => onNavigate('overview') },
      { kind: 'Page', label: 'Payments & Transactions', sub: 'Collections, failed & refunds', icon: CreditCard, action: () => onNavigate('payments') },
      { kind: 'Page', label: 'Shipping & Delivery', sub: 'Dispatch queue & moving truck', icon: Truck, action: () => onNavigate('shipping') },
      { kind: 'Page', label: 'Discounts & Coupons', sub: 'Tear-off tickets & promos', icon: Ticket, action: () => onNavigate('coupons') },
      { kind: 'Page', label: 'Chat Assistant', sub: 'Storefront widget studio', icon: MessageSquare, action: () => onNavigate('chat') },
      { kind: 'Page', label: 'Calendar', sub: 'Drops, pickups & deadlines', icon: CalendarDays, action: () => onNavigate('calendar') },
    ];

    const themeCmds = Object.values(THEMES).map((t) => ({
      kind: 'Theme',
      label: `Switch to ${t.name} theme`,
      sub: t.subtitle,
      icon: Palette,
      action: () => onChangeTheme(t.id),
    }));

    const orderCmds = orders.slice(0, 8).map((o) => ({
      kind: 'Order',
      label: `${o.id} · ${o.customer}`,
      sub: `${o.city} · ${o.status} · ${formatMoney(o.amount, regionCode)}`,
      icon: ShoppingBag,
      action: () => {
        onNavigate('overview');
        onSelectOrder(o);
      },
    }));

    const couponCmds = coupons.slice(0, 5).map((c) => ({
      kind: 'Coupon',
      label: `${c.code} (${c.headline})`,
      sub: `${c.status} · ${c.scope}`,
      icon: Ticket,
      action: () => onNavigate('coupons'),
    }));

    const all = [...pages, ...orderCmds, ...couponCmds, ...themeCmds];
    if (!q) return all.slice(0, 10);
    return all.filter((i) => i.label.toLowerCase().includes(q) || i.sub.toLowerCase().includes(q) || i.kind.toLowerCase().includes(q)).slice(0, 12);
  }, [query, orders, coupons, regionCode, onNavigate, onChangeTheme, onSelectOrder]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-xs" onClick={onClose} />
      <div
        className="relative z-10 w-full max-w-xl rounded-2xl border shadow-2xl overflow-hidden"
        style={{
          backgroundColor: theme.surface,
          borderColor: theme.borderStrong,
          color: theme.text,
        }}
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b" style={{ borderColor: theme.border }}>
          <Search className="w-4 h-4 shrink-0" style={{ color: theme.textMuted }} />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to page, order ID, customer, coupon, or theme..."
            className="w-full bg-transparent outline-none text-sm"
            style={{ color: theme.text }}
          />
          <kbd
            className="px-1.5 py-0.5 rounded text-[10px] font-mono border"
            style={{ borderColor: theme.border, color: theme.textMuted }}
          >
            ESC
          </kbd>
        </div>

        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {items.length === 0 ? (
            <div className="py-8 text-center text-xs" style={{ color: theme.textMuted }}>
              No matching commands found.
            </div>
          ) : (
            items.map((item, idx) => {
              const Icon = item.icon;
              return (
                <button
                  key={`${item.kind}-${idx}`}
                  onClick={() => {
                    item.action();
                    onClose();
                  }}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left transition-colors cursor-pointer hover:opacity-90"
                  style={{ backgroundColor: theme.surfaceMuted }}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                      style={{ backgroundColor: theme.accentSoft, color: theme.accent }}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold truncate">{item.label}</div>
                      <div className="text-[11px] truncate" style={{ color: theme.textMuted }}>
                        {item.sub}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className="text-[10px] px-2 py-0.5 rounded-full font-medium"
                      style={{ backgroundColor: theme.surface, color: theme.textMuted }}
                    >
                      {item.kind}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" style={{ color: theme.textMuted }} />
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
