import React, { useState } from 'react';
import { Package, ShoppingBag, Users, Search, ArrowUpRight } from 'lucide-react';
import { formatMoney, STORE_PRESETS } from '../theme/themes';
import { STORE_PRODUCTS } from '../data/mockData';

export function ProductsPage({ theme, storePresetId, regionCode }) {
  const preset = STORE_PRESETS[storePresetId] || STORE_PRESETS['fallen-saints'];
  const [query, setQuery] = useState('');

  const items = STORE_PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold tracking-tight">Products</h1>
          <p className="text-xs sm:text-sm mt-1" style={{ color: theme.textMuted }}>
            Inventory & catalog items for {preset.brandName}.
          </p>
        </div>
        <div
          className="flex items-center gap-2 px-3 py-2 rounded-xl border text-xs w-64"
          style={{ backgroundColor: theme.surface, borderColor: theme.border }}
        >
          <Search className="w-3.5 h-3.5" style={{ color: theme.textMuted }} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search catalog..."
            className="bg-transparent outline-none w-full"
            style={{ color: theme.text }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((p) => (
          <div
            key={p.id}
            className="rounded-3xl border p-5 flex flex-col justify-between gap-4"
            style={{ backgroundColor: theme.surface, borderColor: theme.border }}
          >
            <div className="flex items-center gap-3.5">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-display font-bold text-xs shrink-0"
                style={{ backgroundColor: p.color }}
              >
                <Package className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-bold truncate">{p.name}</div>
                <div className="text-[11px]" style={{ color: theme.textMuted }}>
                  {p.category}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t text-xs" style={{ borderColor: theme.border }}>
              <div>
                <div className="font-mono font-bold text-sm">{formatMoney(p.price, regionCode)}</div>
                <div className="text-[10px]" style={{ color: theme.textMuted }}>
                  {p.sold} sold
                </div>
              </div>
              <span
                className="px-2.5 py-1 rounded-full text-[11px] font-semibold"
                style={{
                  backgroundColor: p.status === 'Low stock' ? 'rgba(245,158,11,0.14)' : 'rgba(16,185,129,0.14)',
                  color: p.status === 'Low stock' ? '#F59E0B' : '#10B981',
                }}
              >
                {p.stock} left · {p.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function OrdersPage({ theme, regionCode, orders, onSelectOrder }) {
  const [query, setQuery] = useState('');
  const filtered = orders.filter(
    (o) =>
      o.id.toLowerCase().includes(query.toLowerCase()) ||
      o.customer.toLowerCase().includes(query.toLowerCase()) ||
      o.city.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold tracking-tight">Orders</h1>
          <p className="text-xs sm:text-sm mt-1" style={{ color: theme.textMuted }}>
            All storefront orders synced with the Order Clock.
          </p>
        </div>
        <div
          className="flex items-center gap-2 px-3 py-2 rounded-xl border text-xs w-64"
          style={{ backgroundColor: theme.surface, borderColor: theme.border }}
        >
          <Search className="w-3.5 h-3.5" style={{ color: theme.textMuted }} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by ID, customer or city..."
            className="bg-transparent outline-none w-full"
            style={{ color: theme.text }}
          />
        </div>
      </div>

      <div
        className="rounded-3xl border overflow-hidden"
        style={{ backgroundColor: theme.surface, borderColor: theme.border }}
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr
                className="text-[10px] font-bold uppercase tracking-wider border-b"
                style={{ borderColor: theme.border, color: theme.textMuted, backgroundColor: theme.surfaceMuted }}
              >
                <th className="py-3 px-4">Order</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Items</th>
                <th className="py-3 px-4">City</th>
                <th className="py-3 px-4">Total</th>
                <th className="py-3 px-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y text-xs" style={{ borderColor: theme.border }}>
              {filtered.map((o) => (
                <tr
                  key={o.id}
                  onClick={() => onSelectOrder(o)}
                  className="cursor-pointer hover:opacity-85"
                  style={{ borderColor: theme.border }}
                >
                  <td className="py-3.5 px-4 font-mono font-bold flex items-center gap-1.5">
                    <ShoppingBag className="w-3.5 h-3.5" style={{ color: theme.accent }} />
                    {o.id}
                  </td>
                  <td className="py-3.5 px-4 font-semibold">{o.customer}</td>
                  <td className="py-3.5 px-4 truncate max-w-[220px]" style={{ color: theme.textMuted }}>
                    {o.items.join(', ')}
                  </td>
                  <td className="py-3.5 px-4">{o.city}</td>
                  <td className="py-3.5 px-4 font-mono font-bold">{formatMoney(o.amount, regionCode)}</td>
                  <td className="py-3.5 px-4 text-right">
                    <span className="inline-flex items-center gap-1 font-semibold" style={{ color: theme.accent }}>
                      {o.status}
                      <ArrowUpRight className="w-3 h-3" />
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function CustomersPage({ theme, regionCode, orders }) {
  const customers = Object.values(
    orders.reduce((acc, o) => {
      if (!acc[o.customer]) {
        acc[o.customer] = { name: o.customer, city: o.city, total: 0, count: 0 };
      }
      acc[o.customer].total += o.amount;
      acc[o.customer].count += 1;
      return acc;
    }, {})
  );

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-2xl font-extrabold tracking-tight">Customers</h1>
        <p className="text-xs sm:text-sm mt-1" style={{ color: theme.textMuted }}>
          Top shoppers & repeat buyers derived from active orders.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {customers.map((c) => (
          <div
            key={c.name}
            className="rounded-2xl border p-4 flex items-center justify-between gap-3"
            style={{ backgroundColor: theme.surface, borderColor: theme.border }}
          >
            <div className="flex items-center gap-3 min-w-0">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ backgroundColor: theme.accentSoft, color: theme.accent }}
              >
                <Users className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-bold truncate">{c.name}</div>
                <div className="text-[11px]" style={{ color: theme.textMuted }}>
                  {c.city} · {c.count} order{c.count > 1 ? 's' : ''}
                </div>
              </div>
            </div>
            <div className="font-mono text-xs font-bold shrink-0">
              {formatMoney(c.total, regionCode)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
