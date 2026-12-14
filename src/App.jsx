import React, { useState, useEffect, useCallback, useRef } from 'react';
import { CheckCircle2, X, ShoppingBag, MapPin, CreditCard, Truck, Hash } from 'lucide-react';
import ShellLayout from './components/ShellLayout';
import CommandPalette from './components/CommandPalette';
import OverviewPage from './pages/OverviewPage';
import PaymentsPage from './pages/PaymentsPage';
import ShippingPage from './pages/ShippingPage';
import CouponsPage from './pages/CouponsPage';
import ChatAssistantPage from './pages/ChatAssistantPage';
import CalendarPage from './pages/CalendarPage';
import { ProductsPage, OrdersPage, CustomersPage } from './pages/CatalogPages';
import { THEMES, STORE_PRESETS, REGIONS, formatMoney } from './theme/themes';
import {
  INITIAL_ORDERS,
  INITIAL_PAYMENTS,
  INITIAL_SHIPMENTS,
  INITIAL_COUPONS,
  INITIAL_EVENTS,
  INITIAL_FEED,
  PRESET_PRODUCTS,
} from './data/mockData';

const STORAGE_KEY = 'fallen_saints_admin_v2';

const DEFAULT_CHAT_CONFIG = {
  enabled: true,
  botName: 'Saint',
  tone: 'Friendly',
  avatarId: 'saint',
  buttonStyle: 'Bubble + label',
  position: 'Right',
  greeting: "Hi, I'm Saint! Ask me about sizes, delivery or your order.",
  suggested: [
    "Where's my order?",
    'Size guide',
    'Return policy',
    'Is the Halo Cap in stock?',
  ],
  knowledge: {
    catalog: true,
    orders: true,
    sizing: true,
    returns: true,
  },
};

const INITIAL_NOTIFICATIONS = [
  { id: 'N1', title: 'Express order #FS-10482 ready for pickup', time: '2m ago', page: 'shipping', orderId: 'FS-10482' },
  { id: 'N2', title: 'Coupon WELCOME15 crossed 140 uses', time: '19m ago', page: 'coupons' },
];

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
  const [productsByPreset, setProductsByPreset] = useState(saved?.productsByPreset || PRESET_PRODUCTS);
  const [chatConfig, setChatConfig] = useState(saved?.chatConfig || DEFAULT_CHAT_CONFIG);
  const [feed, setFeed] = useState(INITIAL_FEED);

  const [commandOpen, setCommandOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [shippingFocus, setShippingFocus] = useState(null);
  const [toast, setToast] = useState(null);
  const [notifications, setNotifications] = useState(saved?.notifications || INITIAL_NOTIFICATIONS);
  const toastTimerRef = useRef(null);

  const theme = THEMES[themeId] || THEMES.light;
  const activeProducts = productsByPreset[storePresetId] || PRESET_PRODUCTS['fallen-saints'];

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
          productsByPreset,
          chatConfig,
          notifications,
        })
      );
    } catch {
      // ignore storage quota errors
    }
  }, [
    activePage,
    themeId,
    storePresetId,
    regionCode,
    orders,
    payments,
    shipments,
    coupons,
    events,
    productsByPreset,
    chatConfig,
    notifications,
  ]);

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
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 2600);
  }, []);

  const pushNotification = useCallback((title, page, orderId) => {
    setNotifications((prev) => [
      { id: `N-${Date.now()}`, title, time: 'Just now', page, orderId },
      ...prev.slice(0, 14),
    ]);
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

  const handleCreateOrder = useCallback(
    ({ customer, city, items, amount, method, express }) => {
      const nextNum = 10483 + orders.length;
      const orderId = `FS-${nextNum}`;
      const now = new Date();
      const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const dateLabel = `Nov 2, ${timeStr}`;

      const newOrder = {
        id: orderId,
        customer: customer.trim(),
        city: city.trim(),
        amount: Number(amount),
        status: 'Pending',
        hour: now.getHours() % 12,
        minute: now.getMinutes(),
        items,
        method,
        courier: 'Not assigned',
        tracking: '',
        date: dateLabel,
        express: Boolean(express),
      };

      const newShipment = {
        id: `SHP-${313 + shipments.length}`,
        orderId,
        customer: newOrder.customer,
        city: newOrder.city,
        express: newOrder.express,
        courier: 'Not assigned',
        tracking: '',
        shipped: '—',
        expected: '—',
        status: 'Not shipped',
        tab: 'To ship',
      };

      const newPayment = {
        id: `TXN-${88416 + payments.length}`,
        orderId,
        customer: newOrder.customer,
        method,
        amount: newOrder.amount,
        date: dateLabel,
        status: method === 'COD' ? 'Pending' : 'Success',
        note: method === 'COD' ? 'Awaiting courier remittance' : `${method} instant capture`,
      };

      setOrders((prev) => [newOrder, ...prev]);
      setShipments((prev) => [newShipment, ...prev]);
      setPayments((prev) => [newPayment, ...prev]);
      setFeed((prev) => [
        {
          id: `FD-${Date.now()}`,
          type: 'Orders',
          title: `${newOrder.customer} placed #${orderId}`,
          detail: `${newOrder.city} · ${newOrder.express ? 'Express' : 'Standard'}`,
          amount: newOrder.amount,
          time: 'Just now',
        },
        ...prev.slice(0, 14),
      ]);
      pushNotification(`New order #${orderId} from ${newOrder.customer}`, 'orders', orderId);
      showToast(`Created order #${orderId} across Orders, Shipping & Payments!`);
      return newOrder;
    },
    [orders.length, shipments.length, payments.length, pushNotification, showToast]
  );

  const handleQuickCreate = (kind) => {
    if (kind === 'coupon') {
      setActivePage('coupons');
      showToast('Opened Coupons — click Create coupon to print a ticket');
    } else if (kind === 'event') {
      setActivePage('calendar');
      showToast('Opened Calendar — click New event to schedule');
    } else if (kind === 'shipment') {
      setShippingFocus(null);
      setActivePage('shipping');
    } else if (kind === 'order') {
      const sampleProd = activeProducts[0];
      handleCreateOrder({
        customer: 'Nadia Hassan',
        city: regionCode === 'EG' ? 'Cairo' : regionCode === 'AE' ? 'Dubai' : regionCode === 'US' ? 'New York' : 'Mumbai',
        items: [`${sampleProd.name} (M)`],
        amount: sampleProd.price + 1299,
        method: 'UPI',
        express: true,
      });
      setActivePage('overview');
    }
  };

  const handleRefundPayment = (txnId) => {
    const target = payments.find((p) => p.id === txnId);
    if (!target) return;
    setPayments((prev) =>
      prev.map((p) => (p.id === txnId ? { ...p, status: 'Refunded', note: 'Refunded via admin studio' } : p))
    );
    setFeed((prev) => [
      {
        id: `FD-${Date.now()}`,
        type: 'Refunds',
        title: `Refund issued for ${target.customer}`,
        detail: `${target.orderId} · ${txnId}`,
        amount: -target.amount,
        time: 'Just now',
      },
      ...prev.slice(0, 14),
    ]);
    pushNotification(`Refund issued for ${txnId} (#${target.orderId})`, 'payments');
    showToast(`Issued refund for ${txnId}`);
  };

  const handleRetryPayment = (txnId) => {
    const target = payments.find((p) => p.id === txnId);
    if (!target) return;
    setPayments((prev) =>
      prev.map((p) => (p.id === txnId ? { ...p, status: 'Success', note: 'Captured on manual retry' } : p))
    );
    setFeed((prev) => [
      {
        id: `FD-${Date.now()}`,
        type: 'Payments',
        title: `${target.customer} payment captured`,
        detail: `${txnId} · Manual retry succeeded`,
        amount: target.amount,
        time: 'Just now',
      },
      ...prev.slice(0, 14),
    ]);
    pushNotification(`Payment ${txnId} succeeded on retry`, 'payments');
    showToast(`Payment ${txnId} marked as Success`);
  };

  const handleDispatchShipment = (shipId, courier) => {
    const target = shipments.find((s) => s.id === shipId);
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
    if (target) {
      setOrders((prev) =>
        prev.map((o) =>
          o.id === target.orderId ? { ...o, status: 'In transit', courier, tracking } : o
        )
      );
      setFeed((prev) => [
        {
          id: `FD-${Date.now()}`,
          type: 'Orders',
          title: `Dispatched #${target.orderId} via ${courier}`,
          detail: `${target.city} · ${tracking}`,
          amount: 0,
          time: 'Just now',
        },
        ...prev.slice(0, 14),
      ]);
      pushNotification(`#${target.orderId} dispatched via ${courier}`, 'shipping', target.orderId);
    }
    showToast(`Dispatched via ${courier} (${tracking})`);
  };

  const handleMarkDelivered = (shipId) => {
    const target = shipments.find((s) => s.id === shipId);
    setShipments((prev) =>
      prev.map((s) => (s.id === shipId ? { ...s, status: 'Delivered', tab: 'Delivered' } : s))
    );
    if (target) {
      setOrders((prev) =>
        prev.map((o) => (o.id === target.orderId ? { ...o, status: 'Delivered' } : o))
      );
      pushNotification(`#${target.orderId} delivered to ${target.customer}`, 'shipping', target.orderId);
    }
    showToast('Marked shipment as Delivered');
  };

  const handleResolveReturn = (shipId, action) => {
    const target = shipments.find((s) => s.id === shipId);
    const nextStatus = action === 'refund' ? 'Return closed & refunded' : 'Exchange dispatched';
    setShipments((prev) =>
      prev.map((s) => (s.id === shipId ? { ...s, status: nextStatus, tab: 'Delivered' } : s))
    );
    if (target && action === 'refund') {
      const matchTxn = payments.find((p) => p.orderId === target.orderId && p.status === 'Success');
      if (matchTxn) handleRefundPayment(matchTxn.id);
    }
    showToast(action === 'refund' ? 'Return approved & refunded' : 'Exchange parcel dispatched');
  };

  const handleUpdateOrderStatus = (orderId, nextStatus) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status: nextStatus } : o)));
    const nextTab = nextStatus === 'Pending' ? 'To ship' : nextStatus === 'In transit' ? 'In transit' : 'Delivered';
    setShipments((prev) =>
      prev.map((s) =>
        s.orderId === orderId
          ? { ...s, status: nextStatus === 'Pending' ? 'Not shipped' : nextStatus, tab: nextTab }
          : s
      )
    );
    setSelectedOrder((cur) => (cur && cur.id === orderId ? { ...cur, status: nextStatus } : cur));
    showToast(`Order #${orderId} updated to ${nextStatus}`);
  };

  const handleUpdateProducts = (updater) => {
    setProductsByPreset((prev) => {
      const current = prev[storePresetId] || PRESET_PRODUCTS['fallen-saints'];
      const next = typeof updater === 'function' ? updater(current) : updater;
      return { ...prev, [storePresetId]: next };
    });
  };

  const handleOpenOrderInShipping = (order) => {
    const matchedShip = shipments.find((s) => s.orderId === order.id);
    setShippingFocus({
      query: order.id,
      tab: matchedShip?.tab || (order.status === 'Pending' ? 'To ship' : order.status === 'Delivered' ? 'Delivered' : 'In transit'),
      nonce: Date.now(),
    });
    setSelectedOrder(null);
    setActivePage('shipping');
  };

  const handleResetDemo = () => {
    localStorage.removeItem(STORAGE_KEY);
    setOrders(INITIAL_ORDERS);
    setPayments(INITIAL_PAYMENTS);
    setShipments(INITIAL_SHIPMENTS);
    setCoupons(INITIAL_COUPONS);
    setEvents(INITIAL_EVENTS);
    setProductsByPreset(PRESET_PRODUCTS);
    setChatConfig(DEFAULT_CHAT_CONFIG);
    setFeed(INITIAL_FEED);
    setNotifications(INITIAL_NOTIFICATIONS);
    setThemeId('light');
    setStorePresetId('fallen-saints');
    setRegionCode('IN');
    showToast('Demo data reset to defaults');
  };

  return (
    <ShellLayout
      activePage={activePage}
      onNavigate={(page) => {
        if (page === 'shipping') setShippingFocus(null);
        setActivePage(page);
      }}
      theme={theme}
      themeId={themeId}
      onChangeTheme={(id) => {
        setThemeId(id);
        showToast(`Switched to ${THEMES[id].name} theme`);
      }}
      storePresetId={storePresetId}
      onChangeStorePreset={(id) => {
        setStorePresetId(id);
        const preset = STORE_PRESETS[id];
        if (preset?.defaultRegion) {
          setRegionCode(preset.defaultRegion);
          const reg = REGIONS[preset.defaultRegion];
          showToast(`Switched to ${preset.brandName} (${reg.symbol.trim()})`);
        } else {
          showToast('Updated store preset');
        }
      }}
      regionCode={regionCode}
      onChangeRegion={setRegionCode}
      onOpenCommandPalette={() => setCommandOpen(true)}
      onQuickCreate={handleQuickCreate}
      onResetDemo={handleResetDemo}
      notifications={notifications}
      onClearNotifications={() => setNotifications([])}
      onClickNotification={(notif) => {
        if (notif.orderId) {
          const found = orders.find((o) => o.id === notif.orderId);
          if (found) {
            setSelectedOrder(found);
            return;
          }
        }
        if (notif.page) setActivePage(notif.page);
      }}
    >
      {activePage === 'overview' && (
        <OverviewPage
          theme={theme}
          storePresetId={storePresetId}
          regionCode={regionCode}
          orders={orders}
          payments={payments}
          products={activeProducts}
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
          orders={orders}
          onRefundPayment={handleRefundPayment}
          onRetryPayment={handleRetryPayment}
          onSelectOrder={setSelectedOrder}
          onShowToast={showToast}
        />
      )}

      {activePage === 'shipping' && (
        <ShippingPage
          theme={theme}
          storePresetId={storePresetId}
          shipments={shipments}
          focusRequest={shippingFocus}
          onDispatchShipment={handleDispatchShipment}
          onMarkDelivered={handleMarkDelivered}
          onResolveReturn={handleResolveReturn}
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
          onDeleteCoupon={(id) => {
            const target = coupons.find((c) => c.id === id);
            setCoupons((prev) => prev.filter((c) => c.id !== id));
            showToast(`Deleted coupon ${target?.code || ''}`);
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
          products={activeProducts}
          config={chatConfig}
          onUpdateConfig={setChatConfig}
          onShowToast={showToast}
        />
      )}

      {activePage === 'calendar' && (
        <CalendarPage
          theme={theme}
          events={events}
          onAddEvent={(ev) => {
            setEvents((prev) => [...prev, ev]);
            showToast(`Added "${ev.title}"`);
          }}
          onUpdateEvent={(updated) => {
            setEvents((prev) => prev.map((e) => (e.id === updated.id ? updated : e)));
            showToast(`Updated "${updated.title}"`);
          }}
          onDeleteEvent={(id) => {
            setEvents((prev) => prev.filter((e) => e.id !== id));
            showToast('Removed event from calendar');
          }}
        />
      )}

      {activePage === 'products' && (
        <ProductsPage
          theme={theme}
          storePresetId={storePresetId}
          regionCode={regionCode}
          products={activeProducts}
          onAddProduct={(prod) => {
            handleUpdateProducts((prev) => [prod, ...prev]);
            showToast(`Added "${prod.name}" to catalog`);
          }}
          onUpdateProduct={(updated) => {
            handleUpdateProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
            showToast(`Updated "${updated.name}"`);
          }}
          onDeleteProduct={(id) => {
            handleUpdateProducts((prev) => prev.filter((p) => p.id !== id));
            showToast('Removed product from catalog');
          }}
        />
      )}

      {activePage === 'orders' && (
        <OrdersPage
          theme={theme}
          regionCode={regionCode}
          orders={orders}
          products={activeProducts}
          onSelectOrder={setSelectedOrder}
          onCreateOrder={handleCreateOrder}
        />
      )}

      {activePage === 'customers' && (
        <CustomersPage
          theme={theme}
          regionCode={regionCode}
          orders={orders}
          onSelectOrder={setSelectedOrder}
        />
      )}

      {/* Command Palette */}
      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        theme={theme}
        orders={orders}
        coupons={coupons}
        products={activeProducts}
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
                <span
                  className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                  style={{
                    backgroundColor:
                      selectedOrder.status === 'Delivered'
                        ? 'rgba(16,185,129,0.15)'
                        : selectedOrder.status === 'In transit'
                        ? 'rgba(14,165,233,0.15)'
                        : 'rgba(245,158,11,0.15)',
                    color:
                      selectedOrder.status === 'Delivered'
                        ? '#10B981'
                        : selectedOrder.status === 'In transit'
                        ? '#0EA5E9'
                        : '#F59E0B',
                  }}
                >
                  {selectedOrder.status}
                </span>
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
              {selectedOrder.tracking && (
                <div className="flex justify-between">
                  <span className="flex items-center gap-1" style={{ color: theme.textMuted }}>
                    <Hash className="w-3 h-3" /> Tracking
                  </span>
                  <span className="font-mono font-semibold">{selectedOrder.tracking}</span>
                </div>
              )}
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

            {/* Quick status switcher */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1">
                {['Pending', 'In transit', 'Delivered'].map((st) => (
                  <button
                    key={st}
                    onClick={() => handleUpdateOrderStatus(selectedOrder.id, st)}
                    className="px-2.5 py-1.5 rounded-xl border text-[11px] font-semibold cursor-pointer transition-colors"
                    style={{
                      backgroundColor: selectedOrder.status === st ? theme.accentSoft : theme.surfaceMuted,
                      borderColor: selectedOrder.status === st ? theme.accent : theme.border,
                      color: selectedOrder.status === st ? theme.accent : theme.textSecondary,
                    }}
                  >
                    {st}
                  </button>
                ))}
              </div>
              <button
                onClick={() => handleOpenOrderInShipping(selectedOrder)}
                className="px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer shrink-0"
                style={{ backgroundColor: theme.primary, color: theme.primaryText }}
              >
                Shipping →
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
