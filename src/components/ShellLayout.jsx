import React, { useState, useRef, useEffect } from 'react';
import {
  Menu,
  Home,
  Search,
  Plus,
  Palette,
  Bell,
  ChevronRight,
  ChevronDown,
  LayoutGrid,
  CreditCard,
  Truck,
  Ticket,
  MessageSquare,
  CalendarDays,
  Package,
  ShoppingBag,
  Users,
  Check,
  RotateCcw,
  X,
  Sparkles,
} from 'lucide-react';
import { THEMES, STORE_PRESETS, REGIONS } from '../theme/themes';

const DOCK_ITEMS = [
  { id: 'overview', label: 'Overview', icon: LayoutGrid },
  { id: 'payments', label: 'Payments', icon: CreditCard },
  { id: 'shipping', label: 'Shipping', icon: Truck },
  { id: 'coupons', label: 'Discounts & coupons', icon: Ticket },
  { id: 'chat', label: 'Chat assistant', icon: MessageSquare },
  { id: 'calendar', label: 'Calendar', icon: CalendarDays },
];

const PAGE_LABELS = {
  overview: 'Home',
  payments: 'Payments',
  shipping: 'Shipping',
  coupons: 'Discounts & coupons',
  chat: 'Chat assistant',
  calendar: 'Calendar',
  products: 'Products',
  orders: 'Orders',
  customers: 'Customers',
};

export default function ShellLayout({
  activePage,
  onNavigate,
  theme,
  themeId,
  onChangeTheme,
  storePresetId,
  onChangeStorePreset,
  regionCode,
  onChangeRegion,
  onOpenCommandPalette,
  onQuickCreate,
  onResetDemo,
  notifications,
  onClearNotifications,
  onClickNotification,
  children,
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const [regionMenuOpen, setRegionMenuOpen] = useState(false);
  const [createMenuOpen, setCreateMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [storeMgmtOpen, setStoreMgmtOpen] = useState(true);

  const preset = STORE_PRESETS[storePresetId] || STORE_PRESETS['fallen-saints'];
  const region = REGIONS[regionCode] || REGIONS.IN;

  const themeMenuRef = useRef(null);
  const regionMenuRef = useRef(null);
  const createMenuRef = useRef(null);
  const notifMenuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (themeMenuRef.current && !themeMenuRef.current.contains(e.target)) setThemeMenuOpen(false);
      if (regionMenuRef.current && !regionMenuRef.current.contains(e.target)) setRegionMenuOpen(false);
      if (createMenuRef.current && !createMenuRef.current.contains(e.target)) setCreateMenuOpen(false);
      if (notifMenuRef.current && !notifMenuRef.current.contains(e.target)) setNotifOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const surfaceStyle = {
    backgroundColor: theme.surface,
    borderColor: theme.border,
    color: theme.text,
  };

  return (
    <div
      className="min-h-screen transition-colors duration-300 relative pb-24"
      style={{
        backgroundColor: theme.bg,
        backgroundImage: theme.bgGradient,
        color: theme.text,
      }}
    >
      {/* Top Bar */}
      <header
        className="sticky top-0 z-30 border-b backdrop-blur-md transition-colors duration-300"
        style={{
          backgroundColor: theme.isDark ? 'rgba(12, 15, 22, 0.78)' : 'rgba(255, 255, 255, 0.80)',
          borderColor: theme.border,
        }}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          {/* Left: Sidebar toggle + Breadcrumb */}
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              onClick={() => setSidebarOpen((v) => !v)}
              aria-label="Toggle navigation drawer"
              className="p-2 rounded-lg border transition-colors cursor-pointer"
              style={{
                borderColor: theme.border,
                backgroundColor: theme.surfaceMuted,
                color: theme.text,
              }}
            >
              <Menu className="w-4 h-4" />
            </button>

            <button
              onClick={() => onNavigate('overview')}
              className="flex items-center gap-2 text-sm font-medium rounded-lg px-2 py-1 hover:opacity-80 transition-opacity cursor-pointer"
              style={{ color: theme.textSecondary }}
            >
              <Home className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline font-semibold" style={{ color: theme.text }}>
                {preset.brandName}
              </span>
            </button>

            <ChevronRight className="w-3.5 h-3.5 shrink-0" style={{ color: theme.textMuted }} />
            <span className="text-sm font-medium truncate" style={{ color: theme.text }}>
              {PAGE_LABELS[activePage] || 'Overview'}
            </span>
          </div>

          {/* Center: Command Search */}
          <button
            onClick={onOpenCommandPalette}
            className="hidden md:flex items-center justify-between gap-3 w-full max-w-md px-3.5 py-1.5 rounded-xl border text-xs transition-all cursor-pointer hover:shadow-sm"
            style={{
              backgroundColor: theme.surfaceMuted,
              borderColor: theme.border,
              color: theme.textMuted,
            }}
          >
            <span className="flex items-center gap-2 truncate">
              <Search className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">Search orders, products, customers...</span>
            </span>
            <kbd
              className="px-1.5 py-0.5 rounded text-[10px] font-mono border shrink-0"
              style={{
                backgroundColor: theme.surface,
                borderColor: theme.border,
                color: theme.textSecondary,
              }}
            >
              ⌘K
            </kbd>
          </button>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            {/* Mobile search trigger */}
            <button
              onClick={onOpenCommandPalette}
              aria-label="Search"
              className="md:hidden p-2 rounded-lg border cursor-pointer"
              style={{
                backgroundColor: theme.surfaceMuted,
                borderColor: theme.border,
                color: theme.text,
              }}
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Region Selector */}
            <div className="relative" ref={regionMenuRef}>
              <button
                onClick={() => setRegionMenuOpen((v) => !v)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-medium transition-colors cursor-pointer"
                style={surfaceStyle}
              >
                <span>{region.flag}</span>
                <span className="hidden sm:inline">{region.name}</span>
                <ChevronDown className="w-3 h-3 opacity-60" />
              </button>

              {regionMenuOpen && (
                <div
                  className="absolute right-0 mt-2 w-44 rounded-2xl border shadow-xl p-1.5 z-50"
                  style={surfaceStyle}
                >
                  <div className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider" style={{ color: theme.textMuted }}>
                    Store Region & Currency
                  </div>
                  {Object.values(REGIONS).map((r) => (
                    <button
                      key={r.code}
                      onClick={() => {
                        onChangeRegion(r.code);
                        setRegionMenuOpen(false);
                      }}
                      className="w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer"
                      style={{
                        backgroundColor: regionCode === r.code ? theme.accentSoft : 'transparent',
                        color: theme.text,
                      }}
                    >
                      <span className="flex items-center gap-2">
                        <span>{r.flag}</span>
                        <span>{r.name}</span>
                      </span>
                      <span className="font-mono text-[11px]" style={{ color: theme.textMuted }}>
                        {r.symbol.trim()}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* + Create Menu */}
            <div className="relative" ref={createMenuRef}>
              <button
                onClick={() => setCreateMenuOpen((v) => !v)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold shadow-sm transition-transform active:scale-95 cursor-pointer"
                style={{
                  backgroundColor: theme.primary,
                  color: theme.primaryText,
                }}
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Create</span>
              </button>

              {createMenuOpen && (
                <div
                  className="absolute right-0 mt-2 w-52 rounded-2xl border shadow-xl p-1.5 z-50"
                  style={surfaceStyle}
                >
                  <div className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider" style={{ color: theme.textMuted }}>
                    Quick Actions
                  </div>
                  {[
                    { id: 'order', label: 'New sample order', icon: ShoppingBag },
                    { id: 'coupon', label: 'Create coupon ticket', icon: Ticket },
                    { id: 'event', label: 'Add calendar event', icon: CalendarDays },
                    { id: 'shipment', label: 'Jump to dispatch queue', icon: Truck },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setCreateMenuOpen(false);
                          onQuickCreate(item.id);
                        }}
                        className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer hover:opacity-85"
                        style={{ color: theme.text }}
                      >
                        <Icon className="w-3.5 h-3.5" style={{ color: theme.accent }} />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Theme & Store Studio Popover */}
            <div className="relative" ref={themeMenuRef}>
              <button
                onClick={() => setThemeMenuOpen((v) => !v)}
                title="Theme & Store Studio"
                className="p-2 rounded-xl border transition-all cursor-pointer hover:scale-105"
                style={{
                  backgroundColor: themeMenuOpen ? theme.accentSoft : theme.surface,
                  borderColor: themeMenuOpen ? theme.accent : theme.border,
                  color: theme.text,
                }}
              >
                <Palette className="w-4 h-4" />
              </button>

              {themeMenuOpen && (
                <div
                  className="absolute right-0 mt-2 w-72 rounded-2xl border shadow-2xl p-3 z-50 max-h-[82vh] overflow-y-auto"
                  style={surfaceStyle}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: theme.textMuted }}>
                      Theme
                    </span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded-full font-medium" style={{ backgroundColor: theme.accentSoft, color: theme.accent }}>
                      6 presets
                    </span>
                  </div>
                  <div className="space-y-1 mb-3">
                    {Object.values(THEMES).map((t) => {
                      const active = themeId === t.id;
                      return (
                        <button
                          key={t.id}
                          onClick={() => onChangeTheme(t.id)}
                          className="w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-left transition-all cursor-pointer"
                          style={{
                            backgroundColor: active ? theme.accentSoft : 'transparent',
                            border: `1px solid ${active ? theme.accent : 'transparent'}`,
                          }}
                        >
                          <div className="flex items-center gap-2.5">
                            <span
                              className="w-5 h-5 rounded-full border flex items-center justify-center shrink-0"
                              style={{
                                backgroundColor: t.swatch,
                                borderColor: t.swatchAccent,
                              }}
                            >
                              <span
                                className="w-2 h-2 rounded-full"
                                style={{ backgroundColor: t.swatchAccent }}
                              />
                            </span>
                            <div>
                              <div className="text-xs font-semibold" style={{ color: theme.text }}>
                                {t.name}
                              </div>
                              <div className="text-[10px]" style={{ color: theme.textMuted }}>
                                {t.subtitle}
                              </div>
                            </div>
                          </div>
                          {active && <Check className="w-3.5 h-3.5" style={{ color: theme.accent }} />}
                        </button>
                      );
                    })}
                  </div>

                  <div className="border-t pt-3 mb-2" style={{ borderColor: theme.border }}>
                    <div className="text-[11px] font-bold uppercase tracking-wider mb-1.5" style={{ color: theme.textMuted }}>
                      Store Type
                    </div>
                    <div className="space-y-1">
                      {Object.values(STORE_PRESETS).map((sp) => {
                        const active = storePresetId === sp.id;
                        return (
                          <button
                            key={sp.id}
                            onClick={() => onChangeStorePreset(sp.id)}
                            className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl text-left transition-colors cursor-pointer"
                            style={{
                              backgroundColor: active ? theme.surfaceMuted : 'transparent',
                            }}
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <span
                                className="w-5 h-5 rounded-md text-[10px] font-bold flex items-center justify-center text-white shrink-0"
                                style={{ backgroundColor: sp.accentColor }}
                              >
                                {sp.badge}
                              </span>
                              <div className="truncate">
                                <div className="text-xs font-medium truncate" style={{ color: theme.text }}>
                                  {sp.label}
                                </div>
                                <div className="text-[10px] truncate" style={{ color: theme.textMuted }}>
                                  {sp.subtitle}
                                </div>
                              </div>
                            </div>
                            {active && <Check className="w-3.5 h-3.5 shrink-0" style={{ color: theme.accent }} />}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="border-t pt-2.5 mt-2 flex items-center justify-between" style={{ borderColor: theme.border }}>
                    <span className="flex items-center gap-1.5 text-[11px]" style={{ color: theme.textMuted }}>
                      <Sparkles className="w-3 h-3" style={{ color: theme.accent }} />
                      Brand studio
                    </span>
                    <button
                      onClick={() => {
                        onResetDemo();
                        setThemeMenuOpen(false);
                      }}
                      className="flex items-center gap-1 text-[11px] font-medium px-2 py-1 rounded-lg hover:opacity-80 cursor-pointer"
                      style={{ backgroundColor: theme.surfaceMuted, color: theme.textSecondary }}
                    >
                      <RotateCcw className="w-3 h-3" />
                      Reset demo
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Notifications */}
            <div className="relative" ref={notifMenuRef}>
              <button
                onClick={() => setNotifOpen((v) => !v)}
                className="relative p-2 rounded-xl border transition-colors cursor-pointer"
                style={surfaceStyle}
                aria-label="Notifications"
              >
                <Bell className="w-4 h-4" />
                {notifications.length > 0 && (
                  <span
                    className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-[10px] font-bold flex items-center justify-center text-white"
                    style={{ backgroundColor: '#EF4444' }}
                  >
                    {notifications.length}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div
                  className="absolute right-0 mt-2 w-80 rounded-2xl border shadow-2xl p-3 z-50"
                  style={surfaceStyle}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold">Notifications</span>
                    {notifications.length > 0 && (
                      <button
                        onClick={onClearNotifications}
                        className="text-[11px] font-medium cursor-pointer"
                        style={{ color: theme.accent }}
                      >
                        Mark all read
                      </button>
                    )}
                  </div>
                  {notifications.length === 0 ? (
                    <div className="py-6 text-center text-xs" style={{ color: theme.textMuted }}>
                      All caught up! No unread alerts.
                    </div>
                  ) : (
                    <div className="space-y-2 max-h-64 overflow-y-auto">
                      {notifications.map((n) => (
                        <button
                          key={n.id}
                          onClick={() => {
                            onClickNotification?.(n);
                            setNotifOpen(false);
                          }}
                          className="w-full text-left p-2.5 rounded-xl border text-xs transition-colors hover:opacity-85 cursor-pointer"
                          style={{
                            backgroundColor: theme.surfaceMuted,
                            borderColor: theme.border,
                          }}
                        >
                          <div className="font-semibold">{n.title}</div>
                          <div className="text-[11px] mt-0.5 flex items-center justify-between" style={{ color: theme.textMuted }}>
                            <span>{n.time}</span>
                            {n.page && <span style={{ color: theme.accent }}>View →</span>}
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* User Pill */}
            <div
              className="hidden sm:flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-xl border"
              style={surfaceStyle}
            >
              <div
                className="w-6 h-6 rounded-lg flex items-center justify-center text-[11px] font-bold text-white"
                style={{ backgroundColor: preset.accentColor }}
              >
                M
              </div>
              <div className="leading-tight">
                <div className="text-[11px] font-semibold">Mustafa Mahmoud</div>
                <div className="text-[9px]" style={{ color: theme.textMuted }}>
                  Admin · {preset.badge}
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Slide-out Navigation Sidebar Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/45 backdrop-blur-xs"
            onClick={() => setSidebarOpen(false)}
          />
          <aside
            className="relative z-10 w-72 max-w-[85vw] h-full border-r p-4 flex flex-col justify-between shadow-2xl overflow-y-auto"
            style={{
              backgroundColor: theme.surface,
              borderColor: theme.border,
              color: theme.text,
            }}
          >
            <div>
              {/* Brand header */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b" style={{ borderColor: theme.border }}>
                <div className="flex items-center gap-2.5">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center font-display font-extrabold text-sm text-white shadow-sm"
                    style={{ backgroundColor: preset.accentColor }}
                  >
                    {preset.badge}
                  </div>
                  <div>
                    <div className="font-display font-bold text-sm tracking-tight">{preset.brandName}</div>
                    <div className="text-[10px] uppercase tracking-wider font-semibold" style={{ color: theme.textMuted }}>
                      Store Management
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setSidebarOpen(false)}
                  className="p-1.5 rounded-lg cursor-pointer hover:opacity-75"
                  style={{ backgroundColor: theme.surfaceMuted }}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Nav items */}
              <nav className="space-y-1">
                <SidebarLink
                  icon={LayoutGrid}
                  label="Overview"
                  active={activePage === 'overview'}
                  theme={theme}
                  onClick={() => {
                    onNavigate('overview');
                    setSidebarOpen(false);
                  }}
                />

                {/* Expandable Store Management */}
                <div className="pt-2">
                  <button
                    onClick={() => setStoreMgmtOpen((v) => !v)}
                    className="w-full flex items-center justify-between px-3 py-2 text-[11px] font-bold uppercase tracking-wider cursor-pointer"
                    style={{ color: theme.textMuted }}
                  >
                    <span>Store management</span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform ${storeMgmtOpen ? '' : '-rotate-90'}`} />
                  </button>
                  {storeMgmtOpen && (
                    <div className="space-y-0.5 pl-1">
                      <SidebarLink
                        icon={Package}
                        label="Products"
                        active={activePage === 'products'}
                        theme={theme}
                        onClick={() => {
                          onNavigate('products');
                          setSidebarOpen(false);
                        }}
                      />
                      <SidebarLink
                        icon={ShoppingBag}
                        label="Orders"
                        active={activePage === 'orders'}
                        theme={theme}
                        onClick={() => {
                          onNavigate('orders');
                          setSidebarOpen(false);
                        }}
                      />
                      <SidebarLink
                        icon={Users}
                        label="Customers"
                        active={activePage === 'customers'}
                        theme={theme}
                        onClick={() => {
                          onNavigate('customers');
                          setSidebarOpen(false);
                        }}
                      />
                    </div>
                  )}
                </div>

                <div className="pt-2">
                  <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider" style={{ color: theme.textMuted }}>
                    Operations
                  </div>
                  <SidebarLink
                    icon={CreditCard}
                    label="Payments"
                    active={activePage === 'payments'}
                    theme={theme}
                    onClick={() => {
                      onNavigate('payments');
                      setSidebarOpen(false);
                    }}
                  />
                  <SidebarLink
                    icon={Truck}
                    label="Shipping"
                    active={activePage === 'shipping'}
                    theme={theme}
                    onClick={() => {
                      onNavigate('shipping');
                      setSidebarOpen(false);
                    }}
                  />
                  <SidebarLink
                    icon={Ticket}
                    label="Discounts & coupons"
                    active={activePage === 'coupons'}
                    theme={theme}
                    onClick={() => {
                      onNavigate('coupons');
                      setSidebarOpen(false);
                    }}
                  />
                  <SidebarLink
                    icon={MessageSquare}
                    label="Chat assistant"
                    active={activePage === 'chat'}
                    theme={theme}
                    onClick={() => {
                      onNavigate('chat');
                      setSidebarOpen(false);
                    }}
                  />
                  <SidebarLink
                    icon={CalendarDays}
                    label="Calendar"
                    active={activePage === 'calendar'}
                    theme={theme}
                    onClick={() => {
                      onNavigate('calendar');
                      setSidebarOpen(false);
                    }}
                  />
                </div>
              </nav>
            </div>

            {/* Bottom Owner Card */}
            <div
              className="mt-6 p-3 rounded-2xl border flex items-center gap-3"
              style={{
                backgroundColor: theme.surfaceMuted,
                borderColor: theme.border,
              }}
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-white shrink-0"
                style={{ backgroundColor: preset.accentColor }}
              >
                MM
              </div>
              <div className="min-w-0">
                <div className="text-xs font-bold truncate">Mustafa Mahmoud</div>
                <div className="text-[11px] truncate" style={{ color: theme.textMuted }}>
                  Owner · Super Admin
                </div>
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 pt-6">
        <div key={activePage} className="animate-page-enter">
          {children}
        </div>
      </main>

      {/* Bottom Floating Dock */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40">
        <nav
          aria-label="Primary dock"
          className="flex items-center gap-1.5 px-2.5 py-2 rounded-2xl border backdrop-blur-xl shadow-2xl transition-all"
          style={{
            backgroundColor: theme.dockBg,
            borderColor: theme.dockBorder,
          }}
        >
          {DOCK_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                title={item.label}
                className="group relative flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-200 cursor-pointer hover:-translate-y-1 hover:scale-105"
                style={{
                  backgroundColor: active ? theme.accentSoft : 'transparent',
                  color: active ? theme.accent : theme.textSecondary,
                }}
              >
                <Icon className="w-[18px] h-[18px]" />
                {active && (
                  <span
                    className="absolute -bottom-1 w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: theme.accent }}
                  />
                )}
                <span
                  className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute -top-9 px-2 py-1 rounded-lg text-[10px] font-semibold whitespace-nowrap border shadow-md"
                  style={{
                    backgroundColor: theme.surface,
                    borderColor: theme.border,
                    color: theme.text,
                  }}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}

function SidebarLink({ icon: Icon, label, active, theme, onClick }) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer"
      style={{
        backgroundColor: active ? theme.accentSoft : 'transparent',
        color: active ? theme.accent : theme.textSecondary,
        fontWeight: active ? 600 : 500,
      }}
    >
      <Icon className="w-4 h-4 shrink-0" />
      <span className="truncate">{label}</span>
    </button>
  );
}
