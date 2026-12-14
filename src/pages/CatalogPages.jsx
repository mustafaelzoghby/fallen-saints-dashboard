import React, { useState, useMemo } from 'react';
import { Package, ShoppingBag, Users, Search, ArrowUpRight, Plus, Edit3, Trash2, X, MapPin } from 'lucide-react';
import { formatMoney, STORE_PRESETS } from '../theme/themes';

const SWATCHES = ['#18181B', '#312E81', '#065F46', '#78350F', '#831843', '#0C4A6E'];

export function ProductsPage({
  theme,
  storePresetId,
  regionCode,
  products = [],
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
}) {
  const preset = STORE_PRESETS[storePresetId] || STORE_PRESETS['fallen-saints'];
  const [query, setQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    name: '',
    category: 'Heavyweight Tees',
    price: 1999,
    stock: 25,
    color: SWATCHES[0],
  });

  const items = products.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase())
  );

  const openCreate = () => {
    setEditing(null);
    setForm({ name: '', category: 'New Drop', price: 2499, stock: 30, color: SWATCHES[0] });
    setModalOpen(true);
  };

  const openEdit = (p) => {
    setEditing(p);
    setForm({ name: p.name, category: p.category, price: p.price, stock: p.stock, color: p.color });
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    const stock = Math.max(0, Number(form.stock) || 0);
    const status = stock === 0 ? 'Out of stock' : stock <= 15 ? 'Low stock' : 'In stock';

    if (editing) {
      onUpdateProduct?.({
        ...editing,
        name: form.name.trim(),
        category: form.category.trim() || 'General',
        price: Math.max(1, Number(form.price) || 999),
        stock,
        status,
        color: form.color,
      });
    } else {
      onAddProduct?.({
        id: `PRD-${Date.now()}`,
        name: form.name.trim(),
        category: form.category.trim() || 'General',
        price: Math.max(1, Number(form.price) || 999),
        stock,
        sold: 0,
        status,
        color: form.color,
      });
    }
    setModalOpen(false);
  };

  const handleQuickRestock = (p) => {
    const nextStock = p.stock + 15;
    onUpdateProduct?.({
      ...p,
      stock: nextStock,
      status: nextStock <= 15 ? 'Low stock' : 'In stock',
    });
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold tracking-tight">Products</h1>
          <p className="text-xs sm:text-sm mt-1" style={{ color: theme.textMuted }}>
            Inventory & catalog items for {preset.brandName} ({products.length} SKUs).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            className="flex items-center gap-2 px-3 py-2 rounded-xl border text-xs w-60"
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

          <button
            onClick={openCreate}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold cursor-pointer"
            style={{ backgroundColor: theme.primary, color: theme.primaryText }}
          >
            <Plus className="w-4 h-4" /> Add product
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((p) => (
          <div
            key={p.id}
            className="rounded-3xl border p-5 flex flex-col justify-between gap-4"
            style={{ backgroundColor: theme.surface, borderColor: theme.border }}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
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

              <button
                onClick={() => openEdit(p)}
                className="p-2 rounded-xl border cursor-pointer hover:opacity-80 shrink-0"
                style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border, color: theme.textSecondary }}
                title="Edit product"
              >
                <Edit3 className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex items-center justify-between pt-3 border-t text-xs" style={{ borderColor: theme.border }}>
              <div>
                <div className="font-mono font-bold text-sm">{formatMoney(p.price, regionCode)}</div>
                <div className="text-[10px]" style={{ color: theme.textMuted }}>
                  {p.sold} sold
                </div>
              </div>
              <div className="flex items-center gap-2">
                {p.stock <= 15 && (
                  <button
                    onClick={() => handleQuickRestock(p)}
                    className="px-2 py-1 rounded-lg border text-[10px] font-bold cursor-pointer"
                    style={{ borderColor: theme.border, backgroundColor: theme.surfaceMuted, color: theme.accent }}
                  >
                    +15 Restock
                  </button>
                )}
                <span
                  className="px-2.5 py-1 rounded-full text-[11px] font-semibold"
                  style={{
                    backgroundColor:
                      p.stock === 0
                        ? 'rgba(239,68,68,0.14)'
                        : p.status === 'Low stock'
                        ? 'rgba(245,158,11,0.14)'
                        : 'rgba(16,185,129,0.14)',
                    color: p.stock === 0 ? '#EF4444' : p.status === 'Low stock' ? '#F59E0B' : '#10B981',
                  }}
                >
                  {p.stock} left · {p.status}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Product Modal */}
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
                {editing ? `Edit ${editing.name}` : 'Add new product'}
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
              <div className="col-span-2">
                <label className="block text-[11px] font-semibold mb-1" style={{ color: theme.textMuted }}>
                  Product Name
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border outline-none"
                  style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border, color: theme.text }}
                />
              </div>
              <div className="col-span-2">
                <label className="block text-[11px] font-semibold mb-1" style={{ color: theme.textMuted }}>
                  Category
                </label>
                <input
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border outline-none"
                  style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border, color: theme.text }}
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold mb-1" style={{ color: theme.textMuted }}>
                  Base Price (INR)
                </label>
                <input
                  type="number"
                  min="1"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
                  className="w-full px-3 py-2 rounded-xl border font-mono outline-none"
                  style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border, color: theme.text }}
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold mb-1" style={{ color: theme.textMuted }}>
                  Stock Quantity
                </label>
                <input
                  type="number"
                  min="0"
                  value={form.stock}
                  onChange={(e) => setForm({ ...form, stock: Number(e.target.value) })}
                  className="w-full px-3 py-2 rounded-xl border font-mono outline-none"
                  style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border, color: theme.text }}
                />
              </div>
              <div className="col-span-2">
                <label className="block text-[11px] font-semibold mb-1.5" style={{ color: theme.textMuted }}>
                  Swatch Color
                </label>
                <div className="flex items-center gap-2">
                  {SWATCHES.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setForm({ ...form, color: c })}
                      className="w-7 h-7 rounded-full border-2 cursor-pointer"
                      style={{
                        backgroundColor: c,
                        borderColor: form.color === c ? theme.accent : 'transparent',
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              {editing && onDeleteProduct ? (
                <button
                  type="button"
                  onClick={() => {
                    onDeleteProduct(editing.id);
                    setModalOpen(false);
                  }}
                  className="flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold text-rose-500 hover:bg-rose-500/10 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Delete
                </button>
              ) : (
                <span />
              )}
              <button
                type="submit"
                className="px-4 py-2 rounded-xl text-xs font-bold cursor-pointer"
                style={{ backgroundColor: theme.primary, color: theme.primaryText }}
              >
                {editing ? 'Save product' : 'Create product'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export function OrdersPage({ theme, regionCode, orders, products = [], onSelectOrder, onCreateOrder }) {
  const [query, setQuery] = useState('');
  const [statusTab, setStatusTab] = useState('All');
  const [createOpen, setCreateOpen] = useState(false);
  const [form, setForm] = useState({
    customer: '',
    city: 'Mumbai',
    productId: products[0]?.id || '',
    method: 'UPI',
    express: true,
  });

  const counts = useMemo(
    () => ({
      All: orders.length,
      Pending: orders.filter((o) => o.status === 'Pending').length,
      'In transit': orders.filter((o) => o.status === 'In transit').length,
      Delivered: orders.filter((o) => o.status === 'Delivered').length,
    }),
    [orders]
  );

  const filtered = orders.filter((o) => {
    if (statusTab !== 'All' && o.status !== statusTab) return false;
    const q = query.toLowerCase();
    return (
      o.id.toLowerCase().includes(q) ||
      o.customer.toLowerCase().includes(q) ||
      o.city.toLowerCase().includes(q)
    );
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.customer.trim()) return;
    const picked = products.find((p) => p.id === form.productId) || products[0];
    onCreateOrder?.({
      customer: form.customer,
      city: form.city || 'Mumbai',
      items: picked ? [picked.name] : ['Studio Essential'],
      amount: picked ? picked.price : 2499,
      method: form.method,
      express: form.express,
    });
    setCreateOpen(false);
    setForm((f) => ({ ...f, customer: '' }));
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold tracking-tight">Orders</h1>
          <p className="text-xs sm:text-sm mt-1" style={{ color: theme.textMuted }}>
            All storefront orders synced with the Order Clock, Shipping & Payments.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            className="flex items-center gap-2 px-3 py-2 rounded-xl border text-xs w-60"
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

          {onCreateOrder && (
            <button
              onClick={() => {
                setForm((f) => ({ ...f, productId: products[0]?.id || '' }));
                setCreateOpen(true);
              }}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold cursor-pointer"
              style={{ backgroundColor: theme.primary, color: theme.primaryText }}
            >
              <Plus className="w-4 h-4" /> New order
            </button>
          )}
        </div>
      </div>

      {/* Status Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {['All', 'Pending', 'In transit', 'Delivered'].map((st) => {
          const active = statusTab === st;
          return (
            <button
              key={st}
              onClick={() => setStatusTab(st)}
              className="px-3.5 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer transition-colors"
              style={{
                backgroundColor: active ? theme.primary : theme.surface,
                borderColor: active ? theme.primary : theme.border,
                color: active ? theme.primaryText : theme.textSecondary,
              }}
            >
              {st} <span className="opacity-70 ml-1">{counts[st]}</span>
            </button>
          );
        })}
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
                    <span>{o.id}</span>
                    {o.express && <span className="text-[10px] text-amber-500 font-sans">⚡</span>}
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

          {filtered.length === 0 && (
            <div className="py-10 text-center text-xs" style={{ color: theme.textMuted }}>
              No orders match your filter.
            </div>
          )}
        </div>
      </div>

      {/* Create Order Modal */}
      {createOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/55 backdrop-blur-xs" onClick={() => setCreateOpen(false)} />
          <form
            onSubmit={handleSubmit}
            className="relative z-10 w-full max-w-md rounded-3xl border p-6 shadow-2xl space-y-4"
            style={{ backgroundColor: theme.surface, borderColor: theme.borderStrong, color: theme.text }}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-bold">Create new order</h3>
              <button
                type="button"
                onClick={() => setCreateOpen(false)}
                className="p-1.5 rounded-lg cursor-pointer"
                style={{ backgroundColor: theme.surfaceMuted }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block text-[11px] font-semibold mb-1" style={{ color: theme.textMuted }}>
                  Customer Name
                </label>
                <input
                  required
                  value={form.customer}
                  onChange={(e) => setForm({ ...form, customer: e.target.value })}
                  placeholder="e.g. Layla Mansour"
                  className="w-full px-3 py-2 rounded-xl border outline-none"
                  style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border, color: theme.text }}
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold mb-1" style={{ color: theme.textMuted }}>
                  City
                </label>
                <input
                  required
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border outline-none"
                  style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border, color: theme.text }}
                />
              </div>
              <div className="col-span-2">
                <label className="block text-[11px] font-semibold mb-1" style={{ color: theme.textMuted }}>
                  Product
                </label>
                <select
                  value={form.productId}
                  onChange={(e) => setForm({ ...form, productId: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border outline-none"
                  style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border, color: theme.text }}
                >
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} — {formatMoney(p.price, regionCode)}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-semibold mb-1" style={{ color: theme.textMuted }}>
                  Payment Method
                </label>
                <select
                  value={form.method}
                  onChange={(e) => setForm({ ...form, method: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border outline-none"
                  style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border, color: theme.text }}
                >
                  <option value="UPI">UPI</option>
                  <option value="Credit / debit card">Credit / debit card</option>
                  <option value="Net banking">Net banking</option>
                  <option value="COD">COD</option>
                </select>
              </div>
              <label className="flex items-center gap-2 pt-5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.express}
                  onChange={(e) => setForm({ ...form, express: e.target.checked })}
                  className="w-4 h-4 accent-emerald-500"
                />
                <span className="font-semibold">Express shipping</span>
              </label>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl text-xs font-bold cursor-pointer"
              style={{ backgroundColor: theme.primary, color: theme.primaryText }}
            >
              Place & sync order
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

export function CustomersPage({ theme, regionCode, orders, onSelectOrder }) {
  const [query, setQuery] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  const customers = useMemo(() => {
    const grouped = Object.values(
      orders.reduce((acc, o) => {
        if (!acc[o.customer]) {
          acc[o.customer] = { name: o.customer, city: o.city, total: 0, count: 0, orders: [] };
        }
        acc[o.customer].total += o.amount;
        acc[o.customer].count += 1;
        acc[o.customer].orders.push(o);
        return acc;
      }, {})
    ).sort((a, b) => b.total - a.total);

    if (!query.trim()) return grouped;
    const q = query.toLowerCase();
    return grouped.filter(
      (c) => c.name.toLowerCase().includes(q) || c.city.toLowerCase().includes(q)
    );
  }, [orders, query]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold tracking-tight">Customers</h1>
          <p className="text-xs sm:text-sm mt-1" style={{ color: theme.textMuted }}>
            Top shoppers & repeat buyers derived from active orders ({customers.length} customers).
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
            placeholder="Search customer or city..."
            className="bg-transparent outline-none w-full"
            style={{ color: theme.text }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {customers.map((c) => (
          <button
            key={c.name}
            onClick={() => setSelectedCustomer(c)}
            className="rounded-2xl border p-4 flex items-center justify-between gap-3 text-left transition-all cursor-pointer hover:-translate-y-0.5"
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
            <div className="font-mono text-xs font-bold shrink-0" style={{ color: theme.accent }}>
              {formatMoney(c.total, regionCode)}
            </div>
          </button>
        ))}
      </div>

      {/* Customer Detail Modal */}
      {selectedCustomer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/55 backdrop-blur-xs" onClick={() => setSelectedCustomer(null)} />
          <div
            className="relative z-10 w-full max-w-md rounded-3xl border p-6 shadow-2xl space-y-4"
            style={{ backgroundColor: theme.surface, borderColor: theme.borderStrong, color: theme.text }}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display text-base font-bold">{selectedCustomer.name}</h3>
                <div className="flex items-center gap-1 text-xs mt-0.5" style={{ color: theme.textMuted }}>
                  <MapPin className="w-3 h-3" /> {selectedCustomer.city} · Lifetime spend{' '}
                  <span className="font-mono font-bold" style={{ color: theme.accent }}>
                    {formatMoney(selectedCustomer.total, regionCode)}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setSelectedCustomer(null)}
                className="p-1.5 rounded-lg cursor-pointer"
                style={{ backgroundColor: theme.surfaceMuted }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2 max-h-64 overflow-y-auto">
              {selectedCustomer.orders.map((o) => (
                <button
                  key={o.id}
                  onClick={() => {
                    setSelectedCustomer(null);
                    onSelectOrder?.(o);
                  }}
                  className="w-full p-3 rounded-2xl border flex items-center justify-between text-xs text-left cursor-pointer hover:opacity-85"
                  style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border }}
                >
                  <div>
                    <div className="font-mono font-bold">{o.id}</div>
                    <div className="text-[11px]" style={{ color: theme.textMuted }}>
                      {o.items.join(', ')}
                    </div>
                  </div>
                  <div className="text-right shrink-0 ml-2">
                    <div className="font-mono font-bold">{formatMoney(o.amount, regionCode)}</div>
                    <div className="text-[10px]" style={{ color: theme.accent }}>{o.status}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
