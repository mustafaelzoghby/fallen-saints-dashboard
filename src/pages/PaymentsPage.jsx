import React, { useState, useMemo } from 'react';
import {
  Download,
  Search,
  Info,
  CheckCircle2,
  XCircle,
  Clock,
  RotateCcw,
  X,
  Receipt,
  RefreshCw,
  FileText,
} from 'lucide-react';
import { formatMoney } from '../theme/themes';

const STATUS_BADGES = {
  Success: { bg: 'rgba(16, 185, 129, 0.14)', color: '#10B981', icon: CheckCircle2 },
  Failed: { bg: 'rgba(239, 68, 68, 0.14)', color: '#EF4444', icon: XCircle },
  Pending: { bg: 'rgba(245, 158, 11, 0.14)', color: '#F59E0B', icon: Clock },
  Refunded: { bg: 'rgba(139, 92, 246, 0.14)', color: '#8B5CF6', icon: RotateCcw },
};

export default function PaymentsPage({
  theme,
  regionCode,
  payments,
  orders = [],
  onRefundPayment,
  onRetryPayment,
  onSelectOrder,
  onShowToast,
}) {
  const [tab, setTab] = useState('All');
  const [query, setQuery] = useState('');
  const [methodFilter, setMethodFilter] = useState('Any');
  const [selectedTxn, setSelectedTxn] = useState(null);

  const stats = useMemo(() => {
    const collected = payments.filter((p) => p.status === 'Success');
    const failed = payments.filter((p) => p.status === 'Failed');
    const pending = payments.filter((p) => p.status === 'Pending');
    const refunded = payments.filter((p) => p.status === 'Refunded');
    const sum = (arr) => arr.reduce((acc, item) => acc + item.amount, 0);
    return {
      collectedTotal: sum(collected),
      collectedCount: collected.length,
      failedTotal: sum(failed),
      failedCount: failed.length,
      pendingTotal: sum(pending),
      pendingCount: pending.length,
      refundedTotal: sum(refunded),
      refundedCount: refunded.length,
    };
  }, [payments]);

  const filtered = useMemo(() => {
    return payments.filter((p) => {
      if (tab === 'Successful' && p.status !== 'Success') return false;
      if (tab === 'Failed' && p.status !== 'Failed') return false;
      if (tab === 'Pending' && p.status !== 'Pending') return false;
      if (tab === 'Refunds' && p.status !== 'Refunded') return false;
      if (methodFilter !== 'Any' && p.method !== methodFilter) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        return (
          p.id.toLowerCase().includes(q) ||
          p.orderId.toLowerCase().includes(q) ||
          p.customer.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [payments, tab, methodFilter, query]);

  const handleExportCsv = () => {
    const header = ['Transaction', 'Order', 'Customer', 'Method', 'Amount', 'Date', 'Status'];
    const rows = filtered.map((p) => [p.id, p.orderId, p.customer, p.method, p.amount, p.date, p.status]);
    const csv = [header, ...rows].map((r) => r.map((v) => `"${v}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'payments-ledger.csv';
    a.click();
    URL.revokeObjectURL(url);
    onShowToast('Exported payments-ledger.csv');
  };

  const handleDownloadReceipt = (txn) => {
    const content = [
      '====================================',
      '        PAYMENT RECEIPT',
      '====================================',
      `Transaction ID : ${txn.id}`,
      `Order ID       : ${txn.orderId}`,
      `Customer       : ${txn.customer}`,
      `Payment Method : ${txn.method}`,
      `Amount         : ${formatMoney(txn.amount, regionCode)}`,
      `Date           : ${txn.date}`,
      `Status         : ${txn.status}`,
      `Note           : ${txn.note || '—'}`,
      '====================================',
    ].join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${txn.id}-receipt.txt`;
    a.click();
    URL.revokeObjectURL(url);
    onShowToast(`Downloaded receipt for ${txn.id}`);
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold tracking-tight">
            Payments & transactions
          </h1>
          <p className="text-xs sm:text-sm mt-1" style={{ color: theme.textMuted }}>
            Every payment attempt, collection and refund across your orders.
          </p>
        </div>

        <button
          onClick={handleExportCsv}
          className="flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-semibold cursor-pointer transition-colors hover:opacity-85"
          style={{
            backgroundColor: theme.surface,
            borderColor: theme.border,
            color: theme.text,
          }}
        >
          <Download className="w-3.5 h-3.5" />
          Export CSV
        </button>
      </div>

      {/* Prototype Note Banner */}
      <div
        className="flex items-center gap-2.5 px-4 py-2.5 rounded-2xl border text-xs"
        style={{
          backgroundColor: theme.surfaceMuted,
          borderColor: theme.border,
          color: theme.textSecondary,
        }}
      >
        <Info className="w-4 h-4 shrink-0" style={{ color: theme.accent }} />
        <span>
          Interactive ledger synced with orders & returns. Click any row to inspect, retry failed captures, issue refunds, or download receipts.
        </span>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        {[
          {
            label: 'Collected',
            tabTarget: 'Successful',
            value: formatMoney(stats.collectedTotal, regionCode),
            sub: `${stats.collectedCount} successful payments`,
            color: '#10B981',
          },
          {
            label: 'Failed',
            tabTarget: 'Failed',
            value: String(stats.failedCount),
            sub: `${formatMoney(stats.failedTotal, regionCode)} not captured`,
            color: '#EF4444',
          },
          {
            label: 'Pending',
            tabTarget: 'Pending',
            value: formatMoney(stats.pendingTotal, regionCode),
            sub: `${stats.pendingCount} awaiting COD / settlement`,
            color: '#F59E0B',
          },
          {
            label: 'Refunded',
            tabTarget: 'Refunds',
            value: formatMoney(stats.refundedTotal, regionCode),
            sub: `${stats.refundedCount} refunds issued`,
            color: '#8B5CF6',
          },
        ].map((k) => (
          <button
            key={k.label}
            onClick={() => setTab(k.tabTarget)}
            className="rounded-2xl border p-4 text-left transition-all cursor-pointer hover:-translate-y-0.5"
            style={{
              backgroundColor: theme.surface,
              borderColor: tab === k.tabTarget ? k.color : theme.border,
            }}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium" style={{ color: theme.textMuted }}>
                {k.label}
              </span>
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: k.color }} />
            </div>
            <div className="font-display text-2xl font-extrabold mt-1.5">{k.value}</div>
            <div className="text-[11px] mt-1" style={{ color: theme.textMuted }}>
              {k.sub}
            </div>
          </button>
        ))}
      </div>

      {/* Filter Bar & Table */}
      <div
        className="rounded-3xl border overflow-hidden"
        style={{ backgroundColor: theme.surface, borderColor: theme.border }}
      >
        <div
          className="p-4 border-b flex flex-col lg:flex-row lg:items-center justify-between gap-3"
          style={{ borderColor: theme.border }}
        >
          {/* Tabs */}
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: 'All', count: payments.length },
              { id: 'Successful', count: stats.collectedCount },
              { id: 'Failed', count: stats.failedCount },
              { id: 'Pending', count: stats.pendingCount },
              { id: 'Refunds', count: stats.refundedCount },
            ].map((t) => {
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className="px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer"
                  style={{
                    backgroundColor: active ? theme.primary : theme.surfaceMuted,
                    color: active ? theme.primaryText : theme.textSecondary,
                  }}
                >
                  {t.id} <span className="opacity-70 ml-0.5">{t.count}</span>
                </button>
              );
            })}
          </div>

          {/* Search & Method Select */}
          <div className="flex flex-wrap items-center gap-2">
            <div
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs w-full sm:w-64"
              style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border }}
            >
              <Search className="w-3.5 h-3.5 shrink-0" style={{ color: theme.textMuted }} />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Transaction, order or customer"
                className="bg-transparent outline-none w-full"
                style={{ color: theme.text }}
              />
            </div>

            <select
              value={methodFilter}
              onChange={(e) => setMethodFilter(e.target.value)}
              className="px-3 py-1.5 rounded-xl border text-xs font-medium outline-none cursor-pointer"
              style={{
                backgroundColor: theme.surfaceMuted,
                borderColor: theme.border,
                color: theme.text,
              }}
            >
              <option value="Any">Any method</option>
              <option value="UPI">UPI</option>
              <option value="Credit / debit card">Credit / debit card</option>
              <option value="Net banking">Net banking</option>
              <option value="COD">COD</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr
                className="text-[10px] font-bold uppercase tracking-wider border-b"
                style={{ borderColor: theme.border, color: theme.textMuted, backgroundColor: theme.surfaceMuted }}
              >
                <th className="py-3 px-4">Transaction</th>
                <th className="py-3 px-4">Order</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Method</th>
                <th className="py-3 px-4">Amount</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y text-xs" style={{ borderColor: theme.border }}>
              {filtered.map((txn) => {
                const badge = STATUS_BADGES[txn.status] || STATUS_BADGES.Success;
                const Icon = badge.icon;
                return (
                  <tr
                    key={txn.id}
                    onClick={() => setSelectedTxn(txn)}
                    className="cursor-pointer transition-colors hover:opacity-85"
                    style={{ borderColor: theme.border }}
                  >
                    <td className="py-3.5 px-4">
                      <div className="font-mono font-bold">{txn.id}</div>
                      <div className="text-[10px] mt-0.5" style={{ color: theme.textMuted }}>
                        {txn.note}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-mono font-medium" style={{ color: theme.accent }}>
                      {txn.orderId}
                    </td>
                    <td className="py-3.5 px-4 font-medium">{txn.customer}</td>
                    <td className="py-3.5 px-4" style={{ color: theme.textSecondary }}>
                      {txn.method}
                    </td>
                    <td className="py-3.5 px-4 font-mono font-bold">
                      {txn.status === 'Refunded' ? '-' : ''}
                      {formatMoney(txn.amount, regionCode)}
                    </td>
                    <td className="py-3.5 px-4" style={{ color: theme.textMuted }}>
                      {txn.date}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <span
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold"
                        style={{ backgroundColor: badge.bg, color: badge.color }}
                      >
                        <Icon className="w-3 h-3" />
                        {txn.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {filtered.length === 0 && (
            <div className="py-12 text-center text-xs" style={{ color: theme.textMuted }}>
              No transactions match your current filter.
            </div>
          )}
        </div>
      </div>

      {/* Transaction Detail & Refund Modal */}
      {selectedTxn && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/55 backdrop-blur-xs" onClick={() => setSelectedTxn(null)} />
          <div
            className="relative z-10 w-full max-w-md rounded-3xl border p-6 shadow-2xl space-y-4"
            style={{ backgroundColor: theme.surface, borderColor: theme.borderStrong, color: theme.text }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Receipt className="w-5 h-5" style={{ color: theme.accent }} />
                <h3 className="font-display text-base font-bold">{selectedTxn.id}</h3>
              </div>
              <button
                onClick={() => setSelectedTxn(null)}
                className="p-1.5 rounded-lg cursor-pointer"
                style={{ backgroundColor: theme.surfaceMuted }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div
              className="p-4 rounded-2xl border space-y-2 text-xs"
              style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border }}
            >
              <div className="flex justify-between">
                <span style={{ color: theme.textMuted }}>Customer</span>
                <span className="font-semibold">{selectedTxn.customer}</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: theme.textMuted }}>Order ID</span>
                <button
                  onClick={() => {
                    const ord = orders.find((o) => o.id === selectedTxn.orderId);
                    if (ord && onSelectOrder) {
                      setSelectedTxn(null);
                      onSelectOrder(ord);
                    }
                  }}
                  className="font-mono font-semibold hover:underline cursor-pointer"
                  style={{ color: theme.accent }}
                >
                  {selectedTxn.orderId}
                </button>
              </div>
              <div className="flex justify-between">
                <span style={{ color: theme.textMuted }}>Method</span>
                <span>{selectedTxn.method}</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: theme.textMuted }}>Amount</span>
                <span className="font-mono font-bold text-sm">{formatMoney(selectedTxn.amount, regionCode)}</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: theme.textMuted }}>Status</span>
                <span className="font-semibold">{selectedTxn.status}</span>
              </div>
              {selectedTxn.note && (
                <div className="pt-2 border-t text-[11px]" style={{ borderColor: theme.border, color: theme.textMuted }}>
                  {selectedTxn.note}
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                onClick={() => handleDownloadReceipt(selectedTxn)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold cursor-pointer"
                style={{ borderColor: theme.border, color: theme.text }}
              >
                <FileText className="w-3.5 h-3.5" />
                Receipt
              </button>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSelectedTxn(null)}
                  className="px-3.5 py-2 rounded-xl border text-xs font-semibold cursor-pointer"
                  style={{ borderColor: theme.border, color: theme.textSecondary }}
                >
                  Close
                </button>
                {selectedTxn.status === 'Failed' && onRetryPayment && (
                  <button
                    onClick={() => {
                      onRetryPayment(selectedTxn.id);
                      setSelectedTxn(null);
                    }}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer text-white"
                    style={{ backgroundColor: '#10B981' }}
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Retry capture
                  </button>
                )}
                {selectedTxn.status === 'Success' && (
                  <button
                    onClick={() => {
                      onRefundPayment(selectedTxn.id);
                      setSelectedTxn(null);
                    }}
                    className="px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer text-white"
                    style={{ backgroundColor: '#8B5CF6' }}
                  >
                    Issue refund
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
