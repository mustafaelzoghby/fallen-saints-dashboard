import React, { useState, useEffect, useCallback } from 'react';
import { CheckCircle2, X, ShoppingBag, MapPin, CreditCard, Truck } from 'lucide-react';
import ShellLayout from './components/ShellLayout';
import CommandPalette from './components/CommandPalette';
import OverviewPage from './pages/OverviewPage';
import PaymentsPage from './pages/PaymentsPage';
import ShippingPage from './pages/ShippingPage';
import CouponsPage from './pages/CouponsPage';
import ChatAssistantPage from './pages/ChatAssistantPage';
import CalendarPage from './pages/CalendarPage';
import { ProductsPage, OrdersPage, CustomersPage } from './pages/CatalogPages';
import { THEMES, formatMoney } from './theme/themes';
import {
  INITIAL_ORDERS,
  INITIAL_PAYMENTS,
  INITIAL_SHIPMENTS,
  INITIAL_COUPONS,
  INITIAL_EVENTS,
  INITIAL_FEED,
} from './data/mockData';

const STORAGE_KEY = 'fallen_saints_admin_v1';

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export default function App() {
  const saved = loadSavedState();

  const [activePage, setActivePage] = useState(saved?.activePage || 'overview');
  const [themeId, setThemeId] = useState(saved?.themeId || 'light');
  const [storePresetId, setStorePresetId] = useState(saved?.storePresetId || 'fallen-saints');
  const [regionCode, setRegionCode] = useState(saved?.regionCode || 'IN');

  const [orders, setOrders] = useState(saved?.orders || INITIAL_ORDERS);
  const [payments, setPayments] = useState(saved?.payments || INITIAL_PAYMENTS);
  const [shipments, setShipments] = useState(saved?.shipments || INITIAL_SHIPMENTS);
  const [coupons, setCoupons] = useState(saved?.coupons || INITIAL_COUPONS);
  const [events, setEvents] = useState(saved?.events || INITIAL_EVENTS);
  const [feed, setFeed] = useState(INITIAL_FEED);

  const [commandOpen, setCommandOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [toast, setToast] = useState(null);
  const [notifications, setNotifications] = useState([
    { id: 'N1', title: 'Express order #FS-10482 ready for pickup', time: '2m ago' },
    { id: 'N2', title: 'Coupon WELCOME15 crossed 140 uses', time: '19m ago' },
  ]);

  const theme = THEMES[themeId] || THEMES.light;

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          activePage,
          themeId,
          storePresetId,
          regionCode,
          orders,
          payments,
          shipments,
          coupons,
          events,
        })
      );
    } catch {
      // ignore storage quota errors
    }
  }, [activePage, themeId, storePresetId, regionCode, orders, payments, shipments, coupons, events]);

  // Global Cmd/Ctrl+K shortcut
  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast((cur) => (cur === msg ? null : cur)), 2600);
  }, []);

  const handleAddLiveFeedItem = useCallback(() => {
    const names = ['Aanya S.', 'Kabir M.', 'Zoya K.', 'Youssef A.', 'Rhea D.'];
    const cities = ['Mumbai', 'Bengaluru', 'Delhi', 'Cairo', 'Pune'];
    const pick = Math.floor(Math.random() * names.length);
    const amount = 1800 + Math.floor(Math.random() * 4200);
    const idNum = 10483 + Math.floor(Math.random() * 90);
    setFeed((prev) => [
      {
        id: `FD-${Date.now()}`,
        type: 'Orders',
        title: `${names[pick]} placed #FS-${idNum}`,
        detail: `${cities[pick]} · Instant UPI`,
        amount,
        time: 'Just now',
      },
      ...prev.slice(0, 14),
    ]);
  }, []);

  const handleQuickCreate = (kind) => {
    if (kind === 'coupon') {
      setActivePage('coupons');
      showToast('Opened Coupons — click Create coupon to print a ticket');
    } else if (kind === 'event') {
      setActivePage('calendar');
      showToast('Opened Calendar — click New event to schedule');
    } else if (kind === 'shipment') {
      setActivePage('shipping');
    } else if (kind === 'order') {
      const nextNum = 10483 + orders.length;
      const now = new Date();
      const newOrder = {
        id: `FS-${nextNum}`,
        customer: 'Nadia Hassan',
        city: regionCode === 'EG' ? 'Cairo' : 'Mumbai',
        amount: 3490,
        status: 'Pending',
        hour: now.getHours() % 12,
        minute: now.getMinutes(),
        items: ['Cloud 9 Heavyweight Tee (M)', 'Halo Cap'],
        method: 'UPI',
        courier: 'Not assigned',
        tracking: '',
        date: 'Nov 2, Just now',
        express: true,
      };
      setOrders((prev) => [newOrder, ...prev]);
      setFeed((prev) => [
        {
          id: `FD-${Date.now()}`,
          type: 'Orders',
          title: `${newOrder.customer} placed #${newOrder.id}`,
          detail: `${newOrder.city} · Express`,
          amount: newOrder.amount,
          time: 'Just now',
        },
        ...prev,
      ]);
      setActivePage('overview');
      showToast(`Created sample order #${newOrder.id} on the Order Clock!`);
    }
  };

  const handleRefundPayment = (txnId) => {
    setPayments((prev) =>
      prev.map((p) => (p.id === txnId ? { ...p, status: 'Refunded', note: 'Refunded via admin prototype' } : p))
    );
    showToast(`Issued refund for ${txnId}`);
  };

  const handleDispatchShipment = (shipId, courier) => {
    const prefix = courier.slice(0, 2).toUpperCase();
    const tracking = `${prefix}-${Math.floor(10000000 + Math.random() * 89999999)}`;
    setShipments((prev) =>
      prev.map((s) =>
        s.id === shipId
          ? {
              ...s,
              courier,
              tracking,
              shipped: 'Nov 2',
              expected: 'Nov 5',
              status: 'In transit',
              tab: 'In transit',
            }
          : s
      )
    );
    showToast(`Dispatched via ${courier} (${tracking})`);
  };

  const handleMarkDelivered = (shipId) => {
    setShipments((prev) =>
      prev.map((s) =>
        s.id === shipId ? { ...s, status: 'Delivered', tab: 'Delivered' } : s
      )
    );
    showToast('Marked shipment as Delivered');
  };

  const handleResetDemo = () => {
    localStorage.removeItem(STORAGE_KEY);
    setOrders(INITIAL_ORDERS);
    setPayments(INITIAL_PAYMENTS);
    setShipments(INITIAL_SHIPMENTS);
    setCoupons(INITIAL_COUPONS);
    setEvents(INITIAL_EVENTS);
    setFeed(INITIAL_FEED);
    setThemeId('light');
    setStorePresetId('fallen-saints');
    setRegionCode('IN');
    showToast('Demo data reset to defaults');
  };

  return (
    <ShellLayout
      activePage={activePage}
      onNavigate={setActivePage}
      theme={theme}
      themeId={themeId}
      onChangeTheme={(id) => {
        setThemeId(id);
        showToast(`Switched to ${THEMES[id].name} theme`);
      }}
      storePresetId={storePresetId}
      onChangeStorePreset={(id) => {
        setStorePresetId(id);
        showToast('Updated store preset');
      }}
      regionCode={regionCode}
      onChangeRegion={setRegionCode}
      onOpenCommandPalette={() => setCommandOpen(true)}
      onQuickCreate={handleQuickCreate}
      onResetDemo={handleResetDemo}
      notifications={notifications}
      onClearNotifications={() => setNotifications([])}
    >
      {activePage === 'overview' && (
        <OverviewPage
          theme={theme}
          storePresetId={storePresetId}
          regionCode={regionCode}
          orders={orders}
          feed={feed}
          onAddLiveFeedItem={handleAddLiveFeedItem}
          onSelectOrder={setSelectedOrder}
          onNavigate={setActivePage}
        />
      )}

      {activePage === 'payments' && (
        <PaymentsPage
          theme={theme}
          regionCode={regionCode}
          payments={payments}
          onRefundPayment={handleRefundPayment}
          onShowToast={showToast}
        />
      )}

      {activePage === 'shipping' && (
        <ShippingPage
          theme={theme}
          storePresetId={storePresetId}
          shipments={shipments}
          onDispatchShipment={handleDispatchShipment}
          onMarkDelivered={handleMarkDelivered}
          onShowToast={showToast}
        />
      )}

      {activePage === 'coupons' && (
        <CouponsPage
          theme={theme}
          regionCode={regionCode}
          coupons={coupons}
          onCreateCoupon={(c) => {
            setCoupons((prev) => [c, ...prev]);
            showToast(`Printed new ticket ${c.code}`);
          }}
          onUpdateCoupon={(updated) => {
            setCoupons((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
            showToast(`Updated ${updated.code}`);
          }}
          onToggleTearCoupon={(id) => {
            setCoupons((prev) =>
              prev.map((c) => (c.id === id ? { ...c, torn: !c.torn } : c))
            );
          }}
          onShowToast={showToast}
        />
      )}

      {activePage === 'chat' && (
        <ChatAssistantPage
          theme={theme}
          storePresetId={storePresetId}
          regionCode={regionCode}
          orders={orders}
          onShowToast={showToast}
        />
      )}

      {activePage === 'calendar' && (
        <CalendarPage
          theme={theme}
          events={events}
          onAddEvent={(ev) => {
            setEvents((prev) => [...prev, ev]);
            showToast(`Added "${ev.title}" to Nov ${ev.day}`);
          }}
        />
      )}

      {activePage === 'products' && (
        <ProductsPage theme={theme} storePresetId={storePresetId} regionCode={regionCode} />
      )}

      {activePage === 'orders' && (
        <OrdersPage
          theme={theme}
          regionCode={regionCode}
          orders={orders}
          onSelectOrder={setSelectedOrder}
        />
      )}

      {activePage === 'customers' && (
        <CustomersPage theme={theme} regionCode={regionCode} orders={orders} />
      )}

      {/* Command Palette */}
      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        theme={theme}
        orders={orders}
        coupons={coupons}
        regionCode={regionCode}
        onNavigate={setActivePage}
        onChangeTheme={setThemeId}
        onSelectOrder={setSelectedOrder}
      />

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/55 backdrop-blur-xs" onClick={() => setSelectedOrder(null)} />
          <div
            className="relative z-10 w-full max-w-md rounded-3xl border p-6 shadow-2xl space-y-4"
            style={{ backgroundColor: theme.surface, borderColor: theme.borderStrong, color: theme.text }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5" style={{ color: theme.accent }} />
                <h3 className="font-display text-base font-bold">{selectedOrder.id}</h3>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="p-1.5 rounded-lg cursor-pointer"
                style={{ backgroundColor: theme.surfaceMuted }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div
              className="p-4 rounded-2xl border space-y-2.5 text-xs"
              style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border }}
            >
              <div className="flex justify-between">
                <span style={{ color: theme.textMuted }}>Customer</span>
                <span className="font-bold">{selectedOrder.customer}</span>
              </div>
              <div className="flex justify-between">
                <span className="flex items-center gap-1" style={{ color: theme.textMuted }}>
                  <MapPin className="w-3 h-3" /> Destination
                </span>
                <span>{selectedOrder.city}</span>
              </div>
              <div className="flex justify-between">
                <span className="flex items-center gap-1" style={{ color: theme.textMuted }}>
                  <CreditCard className="w-3 h-3" /> Payment
                </span>
                <span>{selectedOrder.method}</span>
              </div>
              <div className="flex justify-between">
                <span className="flex items-center gap-1" style={{ color: theme.textMuted }}>
                  <Truck className="w-3 h-3" /> Courier
                </span>
                <span>{selectedOrder.courier}</span>
              </div>
              <div className="pt-2 border-t" style={{ borderColor: theme.border }}>
                <div className="text-[11px] font-semibold mb-1" style={{ color: theme.textMuted }}>Items</div>
                {selectedOrder.items.map((it, idx) => (
                  <div key={idx} className="font-medium">• {it}</div>
                ))}
              </div>
              <div className="flex justify-between pt-2 border-t text-sm font-bold" style={{ borderColor: theme.border }}>
                <span>Total</span>
                <span className="font-mono" style={{ color: theme.accent }}>
                  {formatMoney(selectedOrder.amount, regionCode)}
                </span>
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => {
                  setSelectedOrder(null);
                  setActivePage('shipping');
                }}
                className="px-4 py-2 rounded-xl text-xs font-bold cursor-pointer"
                style={{ backgroundColor: theme.primary, color: theme.primaryText }}
              >
                Open in Shipping →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Toast */}
      {toast && (
        <div
          className="fixed top-18 right-5 z-50 flex items-center gap-2 px-4 py-2.5 rounded-2xl border shadow-xl text-xs font-semibold animate-page-enter"
          style={{
            backgroundColor: theme.surface,
            borderColor: theme.accent,
            color: theme.text,
          }}
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: theme.accent }} />
          <span>{toast}</span>
        </div>
      )}
    </ShellLayout>
  );
}
