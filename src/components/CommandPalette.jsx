import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Search,
  ArrowRight,
  Palette,
  ShoppingBag,
  Ticket,
  Truck,
  LayoutGrid,
  CreditCard,
  MessageSquare,
  CalendarDays,
  Package,
  Users,
} from 'lucide-react';
import { THEMES, formatMoney } from '../theme/themes';

export default function CommandPalette({
  open,
  onClose,
  theme,
  orders,
  coupons,
  products = [],
  regionCode,
  onNavigate,
  onChangeTheme,
  onSelectOrder,
}) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const listRef = useRef(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
    }
  }, [open]);

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    const pages = [
      { kind: 'Page', label: 'Overview & Order Clock', sub: 'Home dashboard', icon: LayoutGrid, action: () => onNavigate('overview') },
      { kind: 'Page', label: 'Products & Inventory', sub: 'Catalog, stock & pricing', icon: Package, action: () => onNavigate('products') },
      { kind: 'Page', label: 'Orders Directory', sub: 'Search & create orders', icon: ShoppingBag, action: () => onNavigate('orders') },
      { kind: 'Page', label: 'Customers', sub: 'Repeat buyers & spend', icon: Users, action: () => onNavigate('customers') },
      { kind: 'Page', label: 'Payments & Transactions', sub: 'Collections, failed & refunds', icon: CreditCard, action: () => onNavigate('payments') },
      { kind: 'Page', label: 'Shipping & Delivery', sub: 'Dispatch queue & moving truck', icon: Truck, action: () => onNavigate('shipping') },
      { kind: 'Page', label: 'Discounts & Coupons', sub: 'Tear-off tickets & promos', icon: Ticket, action: () => onNavigate('coupons') },
      { kind: 'Page', label: 'Chat Assistant', sub: 'Storefront widget studio', icon: MessageSquare, action: () => onNavigate('chat') },
      { kind: 'Page', label: 'Calendar', sub: 'Drops, pickups & deadlines', icon: CalendarDays, action: () => onNavigate('calendar') },
    ];

    const productCmds = products.map((p) => ({
      kind: 'Product',
      label: p.name,
      sub: `${p.category} · ${formatMoney(p.price, regionCode)} · ${p.stock} left`,
      icon: Package,
      action: () => onNavigate('products'),
    }));

    const themeCmds = Object.values(THEMES).map((t) => ({
      kind: 'Theme',
      label: `Switch to ${t.name} theme`,
      sub: t.subtitle,
      icon: Palette,
      action: () => onChangeTheme(t.id),
    }));

    const orderCmds = orders.map((o) => ({
      kind: 'Order',
      label: `${o.id} · ${o.customer}`,
      sub: `${o.city} · ${o.status} · ${formatMoney(o.amount, regionCode)}`,
      icon: ShoppingBag,
      action: () => {
        onSelectOrder(o);
      },
    }));

    const couponCmds = coupons.map((c) => ({
      kind: 'Coupon',
      label: `${c.code} (${c.headline})`,
      sub: `${c.status} · ${c.scope}`,
      icon: Ticket,
      action: () => onNavigate('coupons'),
    }));

    const all = [...pages, ...orderCmds, ...productCmds, ...couponCmds, ...themeCmds];
    if (!q) return all.slice(0, 10);
    return all
      .filter(
        (i) =>
          i.label.toLowerCase().includes(q) ||
          i.sub.toLowerCase().includes(q) ||
          i.kind.toLowerCase().includes(q)
      )
      .slice(0, 14);
  }, [query, orders, coupons, products, regionCode, onNavigate, onChangeTheme, onSelectOrder]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (items.length ? (prev + 1) % items.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => (items.length ? (prev - 1 + items.length) % items.length : 0));
      } else if (e.key === 'Enter' && items[activeIndex]) {
        e.preventDefault();
        items[activeIndex].action();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose, items, activeIndex]);

  useEffect(() => {
    const activeEl = listRef.current?.children?.[activeIndex];
    activeEl?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex]);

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
            placeholder="Jump to page, order ID, product, coupon, or theme..."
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

        <div ref={listRef} className="max-h-80 overflow-y-auto p-2 space-y-1">
          {items.length === 0 ? (
            <div className="py-8 text-center text-xs" style={{ color: theme.textMuted }}>
              No matching commands found.
            </div>
          ) : (
            items.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={`${item.kind}-${idx}`}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    item.action();
                    onClose();
                  }}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left transition-colors cursor-pointer"
                  style={{
                    backgroundColor: isSelected ? theme.accentSoft : theme.surfaceMuted,
                    border: `1px solid ${isSelected ? theme.accent : 'transparent'}`,
                  }}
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

        <div
          className="px-4 py-2 border-t flex items-center justify-between text-[10px]"
          style={{ borderColor: theme.border, color: theme.textMuted, backgroundColor: theme.surfaceMuted }}
        >
          <span>Use ↑ ↓ to navigate · Enter to select</span>
          <span>{items.length} results</span>
        </div>
      </div>
    </div>
  );
}
