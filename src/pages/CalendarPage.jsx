import React, { useState, useMemo } from 'react';
import { Plus, ChevronLeft, ChevronRight, Calendar as CalIcon, X } from 'lucide-react';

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

export default function CalendarPage({ theme, events, onAddEvent }) {
  const [selectedDay, setSelectedDay] = useState(2);
  const [activeTypes, setActiveTypes] = useState(EVENT_TYPES.map((e) => e.type));
  const [viewMode, setViewMode] = useState('Month');
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ title: '', day: 2, type: 'Launch', time: '12:00 PM' });

  const toggleType = (type) => {
    setActiveTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const visibleEvents = useMemo(
    () => events.filter((e) => activeTypes.includes(e.type)),
    [events, activeTypes]
  );

  // November 2026 starts on Sunday (index 0) and has 30 days
  const days = Array.from({ length: 30 }, (_, i) => i + 1);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    const typeInfo = EVENT_TYPES.find((t) => t.type === form.type) || EVENT_TYPES[0];
    onAddEvent({
      id: `EVT-${Date.now()}`,
      day: Number(form.day),
      title: form.title.trim(),
      type: form.type,
      time: form.time,
      color: typeInfo.color,
    });
    setModalOpen(false);
    setForm({ title: '', day: selectedDay, type: 'Launch', time: '12:00 PM' });
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold tracking-tight">Calendar</h1>
          <p className="text-xs sm:text-sm mt-1" style={{ color: theme.textMuted }}>
            Drops, inventory audits, courier pickups & store deadlines.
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
            onClick={() => {
              setForm((f) => ({ ...f, day: selectedDay }));
              setModalOpen(true);
            }}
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
              <h2 className="font-display text-base font-bold">November 2026</h2>
              <button
                onClick={() => setSelectedDay(2)}
                className="px-2.5 py-1 rounded-lg border text-[11px] font-semibold cursor-pointer"
                style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border }}
              >
                Today
              </button>
            </div>
            <div className="flex items-center gap-1">
              <button className="p-1.5 rounded-lg border cursor-pointer" style={{ borderColor: theme.border }}>
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button className="p-1.5 rounded-lg border cursor-pointer" style={{ borderColor: theme.border }}>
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
                {days.map((day) => {
                  const dayEvents = visibleEvents.filter((e) => e.day === day);
                  const isToday = day === 2;
                  const isSelected = selectedDay === day;
                  return (
                    <div
                      key={day}
                      onClick={() => setSelectedDay(day)}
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
                          <div
                            key={ev.id}
                            className="px-1.5 py-0.5 rounded-md text-[10px] font-semibold truncate text-white"
                            style={{ backgroundColor: ev.color }}
                            title={`${ev.title} (${ev.time})`}
                          >
                            {ev.title}
                          </div>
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
              {visibleEvents
                .slice()
                .sort((a, b) => a.day - b.day)
                .map((ev) => (
                  <div
                    key={ev.id}
                    className="flex items-center justify-between p-3 rounded-2xl border text-xs"
                    style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border }}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: ev.color }} />
                      <div>
                        <div className="font-semibold">{ev.title}</div>
                        <div className="text-[11px]" style={{ color: theme.textMuted }}>
                          Nov {ev.day}, 2026 · {ev.time}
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
                ))}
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
              <span className="text-xs font-bold">Coming up</span>
              <CalIcon className="w-3.5 h-3.5" style={{ color: theme.textMuted }} />
            </div>

            <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
              {visibleEvents
                .slice()
                .sort((a, b) => a.day - b.day)
                .map((ev) => (
                  <div
                    key={ev.id}
                    onClick={() => setSelectedDay(ev.day)}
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
                      Nov {ev.day} · {ev.time} · {ev.type}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>

      {/* Add Event Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/55 backdrop-blur-xs" onClick={() => setModalOpen(false)} />
          <form
            onSubmit={handleAdd}
            className="relative z-10 w-full max-w-sm rounded-3xl border p-6 shadow-2xl space-y-4"
            style={{ backgroundColor: theme.surface, borderColor: theme.borderStrong, color: theme.text }}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-bold">New calendar event</h3>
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
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold mb-1" style={{ color: theme.textMuted }}>
                    Day (Nov 2026)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="30"
                    value={form.day}
                    onChange={(e) => setForm({ ...form, day: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl border font-mono outline-none"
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
                    className="w-full px-3 py-2 rounded-xl border outline-none"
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

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl text-xs font-bold cursor-pointer"
              style={{ backgroundColor: theme.primary, color: theme.primaryText }}
            >
              Add to calendar
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
