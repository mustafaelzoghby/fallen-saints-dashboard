import React, { useState, useMemo } from 'react';
import { Plus, ChevronLeft, ChevronRight, Calendar as CalIcon, X, Trash2 } from 'lucide-react';

const EVENT_TYPES = [
  { type: 'Shipment', color: '#38BDF8' },
  { type: 'Delivery', color: '#22C55E' },
  { type: 'Deadline', color: '#F43F5E' },
  { type: 'Promotion', color: '#A78BFA' },
  { type: 'Launch', color: '#EC4899' },
  { type: 'Appointment', color: '#10B981' },
  { type: 'Store', color: '#F59E0B' },
];

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export default function CalendarPage({ theme, events, onAddEvent, onUpdateEvent, onDeleteEvent }) {
  const [currentYear, setCurrentYear] = useState(2026);
  const [currentMonth, setCurrentMonth] = useState(10); // 10 = November
  const [selectedDay, setSelectedDay] = useState(2);
  const [activeTypes, setActiveTypes] = useState(EVENT_TYPES.map((e) => e.type));
  const [viewMode, setViewMode] = useState('Month');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [form, setForm] = useState({ title: '', day: 2, type: 'Launch', time: '12:00 PM' });

  const toggleType = (type) => {
    setActiveTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const monthEvents = useMemo(() => {
    return events.filter((e) => {
      const evMonth = e.month ?? 10;
      const evYear = e.year ?? 2026;
      return evMonth === currentMonth && evYear === currentYear && activeTypes.includes(e.type);
    });
  }, [events, currentMonth, currentYear, activeTypes]);

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const startWeekday = new Date(currentYear, currentMonth, 1).getDay();
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const leadingBlanks = Array.from({ length: startWeekday }, (_, i) => i);

  const shiftMonth = (delta) => {
    let nextMonth = currentMonth + delta;
    let nextYear = currentYear;
    if (nextMonth < 0) {
      nextMonth = 11;
      nextYear -= 1;
    } else if (nextMonth > 11) {
      nextMonth = 0;
      nextYear += 1;
    }
    setCurrentMonth(nextMonth);
    setCurrentYear(nextYear);
    setSelectedDay(1);
  };

  const goToday = () => {
    setCurrentYear(2026);
    setCurrentMonth(10);
    setSelectedDay(2);
  };

  const openNewModal = (dayOverride) => {
    setEditingEvent(null);
    setForm({
      title: '',
      day: dayOverride ?? selectedDay,
      type: 'Launch',
      time: '12:00 PM',
    });
    setModalOpen(true);
  };

  const openEditModal = (ev, e) => {
    e?.stopPropagation();
    setEditingEvent(ev);
    setForm({
      title: ev.title,
      day: ev.day,
      type: ev.type,
      time: ev.time || '12:00 PM',
    });
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    const typeInfo = EVENT_TYPES.find((t) => t.type === form.type) || EVENT_TYPES[0];
    const clampedDay = Math.max(1, Math.min(daysInMonth, Number(form.day) || 1));

    if (editingEvent && onUpdateEvent) {
      onUpdateEvent({
        ...editingEvent,
        day: clampedDay,
        month: currentMonth,
        year: currentYear,
        title: form.title.trim(),
        type: form.type,
        time: form.time.trim() || '12:00 PM',
        color: typeInfo.color,
      });
    } else {
      onAddEvent({
        id: `EVT-${Date.now()}`,
        day: clampedDay,
        month: currentMonth,
        year: currentYear,
        title: form.title.trim(),
        type: form.type,
        time: form.time.trim() || '12:00 PM',
        color: typeInfo.color,
      });
    }
    setModalOpen(false);
  };

  const shortMonth = MONTH_NAMES[currentMonth].slice(0, 3);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold tracking-tight">Calendar</h1>
          <p className="text-xs sm:text-sm mt-1" style={{ color: theme.textMuted }}>
            Drops, inventory audits, courier pickups & store deadlines. Click any event to edit.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            className="flex items-center p-1 rounded-xl border"
            style={{ backgroundColor: theme.surface, borderColor: theme.border }}
          >
            {['Month', 'List'].map((m) => (
              <button
                key={m}
                onClick={() => setViewMode(m)}
                className="px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer"
                style={{
                  backgroundColor: viewMode === m ? theme.primary : 'transparent',
                  color: viewMode === m ? theme.primaryText : theme.textMuted,
                }}
              >
                {m}
              </button>
            ))}
          </div>

          <button
            onClick={() => openNewModal()}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold cursor-pointer"
            style={{ backgroundColor: theme.primary, color: theme.primaryText }}
          >
            <Plus className="w-4 h-4" />
            New event
          </button>
        </div>
      </div>

      {/* Main Grid + Right Sidebar */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* Calendar View */}
        <div
          className="xl:col-span-9 rounded-3xl border overflow-hidden"
          style={{ backgroundColor: theme.surface, borderColor: theme.border }}
        >
          {/* Month Header */}
          <div
            className="px-5 py-3.5 border-b flex items-center justify-between"
            style={{ borderColor: theme.border }}
          >
            <div className="flex items-center gap-3">
              <h2 className="font-display text-base font-bold">
                {MONTH_NAMES[currentMonth]} {currentYear}
              </h2>
              <button
                onClick={goToday}
                className="px-2.5 py-1 rounded-lg border text-[11px] font-semibold cursor-pointer"
                style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border }}
              >
                Today
              </button>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => shiftMonth(-1)}
                aria-label="Previous month"
                className="p-1.5 rounded-lg border cursor-pointer hover:opacity-80"
                style={{ borderColor: theme.border }}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => shiftMonth(1)}
                aria-label="Next month"
                className="p-1.5 rounded-lg border cursor-pointer hover:opacity-80"
                style={{ borderColor: theme.border }}
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {viewMode === 'Month' ? (
            <div>
              {/* Weekday Headers */}
              <div className="grid grid-cols-7 border-b text-[11px] font-bold uppercase tracking-wider" style={{ borderColor: theme.border, color: theme.textMuted }}>
                {WEEKDAYS.map((w) => (
                  <div key={w} className="py-2.5 px-3 text-center">
                    {w}
                  </div>
                ))}
              </div>

              {/* Day Cells */}
              <div className="grid grid-cols-7">
                {leadingBlanks.map((b) => (
                  <div
                    key={`blank-${b}`}
                    className="min-h-[96px] p-2 border-b border-r opacity-30"
                    style={{ borderColor: theme.border, backgroundColor: theme.surfaceMuted }}
                  />
                ))}
                {days.map((day) => {
                  const dayEvents = monthEvents.filter((e) => e.day === day);
                  const isToday = currentYear === 2026 && currentMonth === 10 && day === 2;
                  const isSelected = selectedDay === day;
                  return (
                    <div
                      key={day}
                      onClick={() => setSelectedDay(day)}
                      onDoubleClick={() => openNewModal(day)}
                      className="min-h-[96px] p-2 border-b border-r cursor-pointer transition-colors flex flex-col gap-1"
                      style={{
                        borderColor: theme.border,
                        backgroundColor: isSelected ? theme.accentSoft : 'transparent',
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className="w-6 h-6 rounded-full text-xs font-mono font-bold flex items-center justify-center"
                          style={{
                            backgroundColor: isToday ? theme.primary : 'transparent',
                            color: isToday ? theme.primaryText : theme.text,
                          }}
                        >
                          {day}
                        </span>
                        {dayEvents.length > 0 && (
                          <span className="text-[10px] font-mono" style={{ color: theme.textMuted }}>
                            {dayEvents.length}
                          </span>
                        )}
                      </div>

                      <div className="space-y-1">
                        {dayEvents.slice(0, 2).map((ev) => (
                          <button
                            key={ev.id}
                            onClick={(e) => openEditModal(ev, e)}
                            className="w-full text-left px-1.5 py-0.5 rounded-md text-[10px] font-semibold truncate text-white cursor-pointer hover:opacity-90"
                            style={{ backgroundColor: ev.color }}
                            title={`${ev.title} (${ev.time})`}
                          >
                            {ev.title}
                          </button>
                        ))}
                        {dayEvents.length > 2 && (
                          <div className="text-[10px] font-medium px-1" style={{ color: theme.textMuted }}>
                            +{dayEvents.length - 2} more
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="p-4 space-y-2">
              {monthEvents.length === 0 ? (
                <div className="py-10 text-center text-xs" style={{ color: theme.textMuted }}>
                  No scheduled events in {MONTH_NAMES[currentMonth]} {currentYear}.
                </div>
              ) : (
                monthEvents
                  .slice()
                  .sort((a, b) => a.day - b.day)
                  .map((ev) => (
                    <div
                      key={ev.id}
                      onClick={(e) => openEditModal(ev, e)}
                      className="flex items-center justify-between p-3 rounded-2xl border text-xs cursor-pointer hover:opacity-90"
                      style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border }}
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: ev.color }} />
                        <div>
                          <div className="font-semibold">{ev.title}</div>
                          <div className="text-[11px]" style={{ color: theme.textMuted }}>
                            {shortMonth} {ev.day}, {currentYear} · {ev.time}
                          </div>
                        </div>
                      </div>
                      <span
                        className="px-2.5 py-1 rounded-full text-[10px] font-bold text-white"
                        style={{ backgroundColor: ev.color }}
                      >
                        {ev.type}
                      </span>
                    </div>
                  ))
              )}
            </div>
          )}
        </div>

        {/* Right Sidebar: Filter & Coming Up */}
        <div className="xl:col-span-3 space-y-4">
          <div
            className="rounded-3xl border p-4 space-y-2.5"
            style={{ backgroundColor: theme.surface, borderColor: theme.border }}
          >
            <div className="text-xs font-bold">Filter by type</div>
            <div className="flex flex-wrap gap-1.5">
              {EVENT_TYPES.map((t) => {
                const active = activeTypes.includes(t.type);
                return (
                  <button
                    key={t.type}
                    onClick={() => toggleType(t.type)}
                    className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-[11px] font-semibold cursor-pointer transition-opacity"
                    style={{
                      backgroundColor: active ? theme.surfaceMuted : 'transparent',
                      borderColor: active ? t.color : theme.border,
                      opacity: active ? 1 : 0.45,
                    }}
                  >
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: t.color }} />
                    {t.type}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className="rounded-3xl border p-4 space-y-3"
            style={{ backgroundColor: theme.surface, borderColor: theme.border }}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold">Coming up ({shortMonth})</span>
              <CalIcon className="w-3.5 h-3.5" style={{ color: theme.textMuted }} />
            </div>

            <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
              {monthEvents.length === 0 ? (
                <div className="py-6 text-center text-[11px]" style={{ color: theme.textMuted }}>
                  Nothing scheduled this month.
                </div>
              ) : (
                monthEvents
                  .slice()
                  .sort((a, b) => a.day - b.day)
                  .map((ev) => (
                    <div
                      key={ev.id}
                      onClick={(e) => {
                        setSelectedDay(ev.day);
                        openEditModal(ev, e);
                      }}
                      className="p-2.5 rounded-2xl border text-xs cursor-pointer transition-colors"
                      style={{
                        backgroundColor: selectedDay === ev.day ? theme.accentSoft : theme.surfaceMuted,
                        borderColor: theme.border,
                      }}
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: ev.color }} />
                        <span className="font-semibold truncate">{ev.title}</span>
                      </div>
                      <div className="text-[10px] mt-1 pl-4" style={{ color: theme.textMuted }}>
                        {shortMonth} {ev.day} · {ev.time} · {ev.type}
                      </div>
                    </div>
                  ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Add / Edit Event Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/55 backdrop-blur-xs" onClick={() => setModalOpen(false)} />
          <form
            onSubmit={handleSave}
            className="relative z-10 w-full max-w-sm rounded-3xl border p-6 shadow-2xl space-y-4"
            style={{ backgroundColor: theme.surface, borderColor: theme.borderStrong, color: theme.text }}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-bold">
                {editingEvent ? 'Edit calendar event' : 'New calendar event'}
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

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-[11px] font-semibold mb-1" style={{ color: theme.textMuted }}>
                  Event Title
                </label>
                <input
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. Drop 03 Lookbook Release"
                  className="w-full px-3 py-2 rounded-xl border outline-none"
                  style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border, color: theme.text }}
                />
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                <div>
                  <label className="block text-[11px] font-semibold mb-1" style={{ color: theme.textMuted }}>
                    Day ({shortMonth})
                  </label>
                  <input
                    type="number"
                    min="1"
                    max={daysInMonth}
                    value={form.day}
                    onChange={(e) => setForm({ ...form, day: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl border font-mono outline-none"
                    style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border, color: theme.text }}
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold mb-1" style={{ color: theme.textMuted }}>
                    Time
                  </label>
                  <input
                    value={form.time}
                    onChange={(e) => setForm({ ...form, time: e.target.value })}
                    placeholder="12:00 PM"
                    className="w-full px-3 py-2 rounded-xl border outline-none"
                    style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border, color: theme.text }}
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold mb-1" style={{ color: theme.textMuted }}>
                    Type
                  </label>
                  <select
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value })}
                    className="w-full px-2.5 py-2 rounded-xl border outline-none"
                    style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border, color: theme.text }}
                  >
                    {EVENT_TYPES.map((t) => (
                      <option key={t.type} value={t.type}>
                        {t.type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              {editingEvent && onDeleteEvent ? (
                <button
                  type="button"
                  onClick={() => {
                    onDeleteEvent(editingEvent.id);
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
                className="px-4 py-2.5 rounded-xl text-xs font-bold cursor-pointer"
                style={{ backgroundColor: theme.primary, color: theme.primaryText }}
              >
                {editingEvent ? 'Save event' : 'Add to calendar'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
