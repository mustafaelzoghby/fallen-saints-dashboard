import React, { useState } from 'react';
import {
  MessageSquare,
  Send,
  Sparkles,
  Copy,
  Check,
  ShieldCheck,
  BookOpen,
  Code2,
  Paintbrush,
  ShoppingBag,
  X,
} from 'lucide-react';
import { STORE_PRESETS, formatMoney } from '../theme/themes';
import { STORE_PRODUCTS } from '../data/mockData';

const AVATARS = [
  { id: 'saint', label: 'FS', bg: '#10B981', glyph: '✦' },
  { id: 'spark', label: 'AI', bg: '#6366F1', glyph: '⚡' },
  { id: 'crown', label: 'VIP', bg: '#F59E0B', glyph: '★' },
  { id: 'ghost', label: 'BOT', bg: '#EC4899', glyph: '◈' },
];

export default function ChatAssistantPage({ theme, storePresetId, regionCode, orders, onShowToast }) {
  const preset = STORE_PRESETS[storePresetId] || STORE_PRESETS['fallen-saints'];

  const [enabled, setEnabled] = useState(true);
  const [configTab, setConfigTab] = useState('Look');
  const [botName, setBotName] = useState('Saint');
  const [tone, setTone] = useState('Friendly');
  const [avatarId, setAvatarId] = useState('saint');
  const [buttonStyle, setButtonStyle] = useState('Bubble + label');
  const [position, setPosition] = useState('Right');
  const [greeting, setGreeting] = useState(
    "Hi, I'm Saint! Ask me about sizes, delivery or your order."
  );
  const [suggested, setSuggested] = useState([
    "Where's my order?",
    'Size guide',
    'Return policy',
    'Is the Halo Cap in stock?',
  ]);
  const [newChip, setNewChip] = useState('');
  const [knowledge, setKnowledge] = useState({
    catalog: true,
    orders: true,
    sizing: true,
    returns: true,
  });

  // Preview storefront state
  const [previewMode, setPreviewMode] = useState('Customer');
  const [chatOpen, setChatOpen] = useState(true);
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState([
    { from: 'bot', text: "Hi, I'm Saint! Ask me about sizes, delivery or your order." },
  ]);
  const [copiedEmbed, setCopiedEmbed] = useState(false);

  const selectedAvatar = AVATARS.find((a) => a.id === avatarId) || AVATARS[0];

  const generateReply = (question) => {
    const q = question.toLowerCase();
    const prefix =
      tone === 'Playful'
        ? 'Gotchu! ✨ '
        : tone === 'Neutral'
        ? 'Here are the details: '
        : 'Happy to help! ';

    if (q.includes('order')) {
      const latest = orders[0];
      return `${prefix}Order ${latest.id} (${latest.items[0]}) is currently "${latest.status}" heading to ${latest.city}.`;
    }
    if (q.includes('halo') || q.includes('stock') || q.includes('cap')) {
      const halo = STORE_PRODUCTS.find((p) => p.name.toLowerCase().includes('halo'));
      return `${prefix}Yes! ${halo.name} is in stock (${halo.stock} left) at ${formatMoney(halo.price, regionCode)}.`;
    }
    if (q.includes('size')) {
      return `${prefix}Our tees use a boxy heavyweight 260 GSM fit. Size up for an oversized streetwear drape, or stay true to size for a structured fit.`;
    }
    if (q.includes('return')) {
      return `${prefix}Easy 14-day exchanges & returns on unworn items with tags attached. You can start one directly from your order link.`;
    }
    return `${prefix}Thanks for asking about "${question}". You can explore our latest ${preset.brandName} drop right here or use code WELCOME15 for 15% off!`;
  };

  const handleSend = (text) => {
    const trimmed = (text ?? chatInput).trim();
    if (!trimmed) return;
    setMessages((prev) => [
      ...prev,
      { from: 'user', text: trimmed },
      { from: 'bot', text: generateReply(trimmed) },
    ]);
    if (text === undefined) setChatInput('');
  };

  const embedCode = `<script src="https://cdn.fallensaints.store/widget.js" data-bot="${botName}" data-tone="${tone.toLowerCase()}" data-pos="${position.toLowerCase()}" async></script>`;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold tracking-tight">
            Chat assistant
          </h1>
          <p className="text-xs sm:text-sm mt-1" style={{ color: theme.textMuted }}>
            Customize your storefront assistant and test live answers from your catalog & FAQs.
          </p>
        </div>

        <label className="flex items-center gap-2.5 cursor-pointer select-none">
          <span className="text-xs font-semibold" style={{ color: theme.textSecondary }}>
            Show on my website
          </span>
          <button
            type="button"
            onClick={() => {
              setEnabled((v) => !v);
              onShowToast(!enabled ? 'Chat widget enabled on storefront' : 'Chat widget hidden');
            }}
            className="w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer"
            style={{ backgroundColor: enabled ? theme.accent : theme.borderStrong }}
          >
            <div
              className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                enabled ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </label>
      </div>

      {/* Split Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* Left Configuration Studio */}
        <div
          className="xl:col-span-5 rounded-3xl border p-5 space-y-4"
          style={{ backgroundColor: theme.surface, borderColor: theme.border }}
        >
          {/* Tabs */}
          <div className="flex items-center gap-1 p-1 rounded-xl border" style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border }}>
            {[
              { id: 'Look', icon: Paintbrush },
              { id: 'Knowledge', icon: BookOpen },
              { id: 'Data & privacy', icon: ShieldCheck },
              { id: 'Install', icon: Code2 },
            ].map((t) => {
              const Icon = t.icon;
              const active = configTab === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setConfigTab(t.id)}
                  className="flex-1 flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-[11px] font-semibold cursor-pointer transition-colors"
                  style={{
                    backgroundColor: active ? theme.surface : 'transparent',
                    color: active ? theme.text : theme.textMuted,
                  }}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{t.id}</span>
                </button>
              );
            })}
          </div>

          {configTab === 'Look' && (
            <div className="space-y-4 text-xs">
              {/* Name */}
              <div>
                <label className="block text-[11px] font-semibold mb-1.5" style={{ color: theme.textMuted }}>
                  Name
                </label>
                <input
                  value={botName}
                  onChange={(e) => setBotName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border outline-none font-medium"
                  style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border, color: theme.text }}
                />
              </div>

              {/* Tone */}
              <div>
                <label className="block text-[11px] font-semibold mb-1.5" style={{ color: theme.textMuted }}>
                  Tone
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {['Friendly', 'Neutral', 'Playful'].map((t) => (
                    <button
                      key={t}
                      onClick={() => setTone(t)}
                      className="py-2 rounded-xl border font-semibold cursor-pointer transition-colors"
                      style={{
                        backgroundColor: tone === t ? theme.accentSoft : theme.surfaceMuted,
                        borderColor: tone === t ? theme.accent : theme.border,
                        color: tone === t ? theme.accent : theme.textSecondary,
                      }}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Avatar */}
              <div>
                <label className="block text-[11px] font-semibold mb-1.5" style={{ color: theme.textMuted }}>
                  Avatar
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {AVATARS.map((a) => (
                    <button
                      key={a.id}
                      onClick={() => setAvatarId(a.id)}
                      className="p-2 rounded-xl border flex flex-col items-center gap-1 cursor-pointer"
                      style={{
                        backgroundColor: avatarId === a.id ? theme.accentSoft : theme.surfaceMuted,
                        borderColor: avatarId === a.id ? theme.accent : theme.border,
                      }}
                    >
                      <span
                        className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold"
                        style={{ backgroundColor: a.bg }}
                      >
                        {a.glyph}
                      </span>
                      <span className="text-[10px] font-medium">{a.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Button & Position */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold mb-1.5" style={{ color: theme.textMuted }}>
                    Button
                  </label>
                  <select
                    value={buttonStyle}
                    onChange={(e) => setButtonStyle(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border outline-none cursor-pointer"
                    style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border, color: theme.text }}
                  >
                    <option value="Bubble">Bubble</option>
                    <option value="Bubble + label">Bubble + label</option>
                    <option value="Pill">Pill</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold mb-1.5" style={{ color: theme.textMuted }}>
                    Position
                  </label>
                  <div className="grid grid-cols-2 gap-1.5">
                    {['Left', 'Right'].map((pos) => (
                      <button
                        key={pos}
                        onClick={() => setPosition(pos)}
                        className="py-2 rounded-xl border font-semibold cursor-pointer"
                        style={{
                          backgroundColor: position === pos ? theme.accentSoft : theme.surfaceMuted,
                          borderColor: position === pos ? theme.accent : theme.border,
                          color: position === pos ? theme.accent : theme.textSecondary,
                        }}
                      >
                        {pos}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Greeting */}
              <div>
                <label className="block text-[11px] font-semibold mb-1.5" style={{ color: theme.textMuted }}>
                  Greeting
                </label>
                <textarea
                  rows={2}
                  value={greeting}
                  onChange={(e) => {
                    setGreeting(e.target.value);
                    setMessages((prev) => [{ from: 'bot', text: e.target.value }, ...prev.slice(1)]);
                  }}
                  className="w-full px-3 py-2 rounded-xl border outline-none resize-none"
                  style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border, color: theme.text }}
                />
              </div>

              {/* Suggested Questions */}
              <div>
                <label className="block text-[11px] font-semibold mb-1.5" style={{ color: theme.textMuted }}>
                  Suggested questions
                </label>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {suggested.map((chip, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px]"
                      style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border }}
                    >
                      {chip}
                      <button
                        onClick={() => setSuggested((prev) => prev.filter((_, idx) => idx !== i))}
                        className="opacity-60 hover:opacity-100 cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    value={newChip}
                    onChange={(e) => setNewChip(e.target.value)}
                    placeholder="Add quick prompt..."
                    className="flex-1 px-3 py-1.5 rounded-xl border outline-none text-xs"
                    style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border, color: theme.text }}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!newChip.trim()) return;
                      setSuggested((prev) => [...prev, newChip.trim()]);
                      setNewChip('');
                    }}
                    className="px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer"
                    style={{ backgroundColor: theme.primary, color: theme.primaryText }}
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          )}

          {configTab === 'Knowledge' && (
            <div className="space-y-2.5 text-xs">
              {[
                { key: 'catalog', title: 'Live Product Catalog', desc: `${STORE_PRODUCTS.length} synced products & stock counts` },
                { key: 'orders', title: 'Order Status Lookup', desc: `${orders.length} active orders indexed` },
                { key: 'sizing', title: 'Size & Fit Guide', desc: 'Boxy 260 GSM streetwear measurements' },
                { key: 'returns', title: 'Return & Exchange Policy', desc: '14-day exchange rules & pickup FAQ' },
              ].map((item) => (
                <label
                  key={item.key}
                  className="flex items-center justify-between p-3 rounded-2xl border cursor-pointer"
                  style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border }}
                >
                  <div>
                    <div className="font-semibold">{item.title}</div>
                    <div className="text-[11px]" style={{ color: theme.textMuted }}>{item.desc}</div>
                  </div>
                  <input
                    type="checkbox"
                    checked={knowledge[item.key]}
                    onChange={() => setKnowledge((k) => ({ ...k, [item.key]: !k[item.key] }))}
                    className="w-4 h-4 accent-emerald-500 cursor-pointer"
                  />
                </label>
              ))}
            </div>
          )}

          {configTab === 'Data & privacy' && (
            <div className="space-y-3 text-xs" style={{ color: theme.textSecondary }}>
              <div className="p-3.5 rounded-2xl border" style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border }}>
                <div className="font-bold mb-1" style={{ color: theme.text }}>Order verification</div>
                Order status lookups require matching order ID in Customer mode; Guests only see catalog & policy answers.
              </div>
              <div className="p-3.5 rounded-2xl border" style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border }}>
                <div className="font-bold mb-1" style={{ color: theme.text }}>Zero PII retention</div>
                Prototype chat transcripts remain strictly in your current browser session.
              </div>
            </div>
          )}

          {configTab === 'Install' && (
            <div className="space-y-3 text-xs">
              <p style={{ color: theme.textMuted }}>
                Paste this snippet before the closing <code className="font-mono">&lt;/body&gt;</code> tag of your storefront:
              </p>
              <pre
                className="p-3 rounded-2xl border font-mono text-[11px] overflow-x-auto"
                style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border }}
              >
                {embedCode}
              </pre>
              <button
                onClick={() => {
                  navigator.clipboard?.writeText(embedCode);
                  setCopiedEmbed(true);
                  onShowToast('Embed snippet copied');
                  setTimeout(() => setCopiedEmbed(false), 1600);
                }}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer"
                style={{ backgroundColor: theme.primary, color: theme.primaryText }}
              >
                {copiedEmbed ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedEmbed ? 'Copied snippet' : 'Copy snippet'}
              </button>
            </div>
          )}
        </div>

        {/* Right Live Storefront Preview ("Try it") */}
        <div
          className="xl:col-span-7 rounded-3xl border overflow-hidden shadow-xl"
          style={{ backgroundColor: theme.surface, borderColor: theme.border }}
        >
          {/* Preview Browser Chrome */}
          <div
            className="px-4 py-2.5 border-b flex items-center justify-between gap-3"
            style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border }}
          >
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" style={{ color: theme.accent }} />
                Try it
              </span>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded-md border" style={{ borderColor: theme.border, color: theme.textMuted }}>
                fallensaints.store
              </span>
            </div>

            <div className="flex items-center gap-1 p-0.5 rounded-lg border" style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
              {['Customer', 'Guest'].map((mode) => (
                <button
                  key={mode}
                  onClick={() => setPreviewMode(mode)}
                  className="px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer"
                  style={{
                    backgroundColor: previewMode === mode ? theme.primary : 'transparent',
                    color: previewMode === mode ? theme.primaryText : theme.textMuted,
                  }}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          {/* Storefront Canvas */}
          <div className="relative min-h-[470px] bg-zinc-950 text-white p-5 flex flex-col justify-between overflow-hidden">
            {/* Storefront Header */}
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <span className="font-display font-extrabold tracking-widest text-xs">
                  {preset.brandName}
                </span>
                <div className="flex items-center gap-4 text-[11px] text-zinc-400">
                  <span>Drops</span>
                  <span>Lookbook</span>
                  <span className="flex items-center gap-1 text-white">
                    <ShoppingBag className="w-3 h-3" /> Cart (2)
                  </span>
                </div>
              </div>

              {/* Hero */}
              <div className="py-5">
                <div className="text-[10px] uppercase tracking-widest text-emerald-400 font-semibold">
                  DROP 02 ARCHIVE · {previewMode.toUpperCase()} SESSION
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-black tracking-tight mt-1">
                  {preset.tagline}
                </h3>
                <button
                  onClick={() => setChatOpen(true)}
                  className="mt-3 px-4 py-1.5 rounded-full bg-white text-zinc-950 text-xs font-bold cursor-pointer hover:opacity-90"
                >
                  Shop the drop
                </button>
              </div>

              {/* Mini Product Cards */}
              <div className="grid grid-cols-3 gap-3 mt-1">
                {STORE_PRODUCTS.slice(0, 3).map((prod) => (
                  <div
                    key={prod.id}
                    className="rounded-2xl border border-white/10 bg-zinc-900/90 p-3 flex flex-col justify-between"
                  >
                    <div
                      className="h-20 rounded-xl mb-2.5 flex items-center justify-center text-xs font-display font-bold tracking-widest text-white/30"
                      style={{ backgroundColor: prod.color }}
                    >
                      {preset.badge}
                    </div>
                    <div className="text-[11px] font-semibold truncate">{prod.name}</div>
                    <div className="text-[10px] font-mono text-zinc-400 mt-0.5">
                      {formatMoney(prod.price, regionCode)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating Interactive Chat Widget inside Storefront */}
            {enabled && (
              <div
                className={`absolute bottom-4 ${
                  position === 'Left' ? 'left-4' : 'right-4'
                } z-20 flex flex-col ${position === 'Left' ? 'items-start' : 'items-end'} gap-2 max-w-[310px] w-[calc(100%-2rem)]`}
              >
                {chatOpen && (
                  <div className="w-full rounded-2xl bg-white text-slate-900 shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
                    {/* Chat Header */}
                    <div className="px-3.5 py-2.5 bg-zinc-900 text-white flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span
                          className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                          style={{ backgroundColor: selectedAvatar.bg }}
                        >
                          {selectedAvatar.glyph}
                        </span>
                        <div>
                          <div className="text-xs font-bold leading-tight">{botName}</div>
                          <div className="text-[10px] text-emerald-400">Online · {tone}</div>
                        </div>
                      </div>
                      <button
                        onClick={() => setChatOpen(false)}
                        className="p-1 rounded-lg hover:bg-white/10 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Messages */}
                    <div className="p-3 space-y-2 max-h-48 overflow-y-auto bg-slate-50 text-xs">
                      {messages.map((m, i) => (
                        <div
                          key={i}
                          className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                          <div
                            className={`max-w-[85%] px-3 py-2 rounded-2xl leading-relaxed ${
                              m.from === 'user'
                                ? 'bg-zinc-900 text-white rounded-br-xs'
                                : 'bg-white border border-slate-200 text-slate-800 rounded-bl-xs'
                            }`}
                          >
                            {m.text}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Suggested Chips */}
                    <div className="px-3 py-2 bg-white border-t border-slate-100 flex flex-wrap gap-1">
                      {suggested.map((q, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleSend(q)}
                          className="px-2 py-1 rounded-full bg-slate-100 hover:bg-slate-200 text-[10px] font-medium text-slate-700 cursor-pointer transition-colors"
                        >
                          {q}
                        </button>
                      ))}
                    </div>

                    {/* Input */}
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        handleSend();
                      }}
                      className="p-2 bg-white border-t border-slate-200 flex items-center gap-1.5"
                    >
                      <input
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        placeholder={`Ask ${botName} anything...`}
                        className="flex-1 px-2.5 py-1.5 text-xs bg-slate-100 rounded-xl outline-none text-slate-900"
                      />
                      <button
                        type="submit"
                        className="p-2 rounded-xl text-white cursor-pointer"
                        style={{ backgroundColor: selectedAvatar.bg }}
                      >
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    </form>
                  </div>
                )}

                {/* Launcher Button */}
                <button
                  onClick={() => setChatOpen((v) => !v)}
                  className="flex items-center gap-2 px-3.5 py-2.5 rounded-full shadow-xl text-white text-xs font-bold cursor-pointer transition-transform hover:scale-105"
                  style={{ backgroundColor: selectedAvatar.bg }}
                >
                  <MessageSquare className="w-4 h-4" />
                  {buttonStyle !== 'Bubble' && <span>Ask {botName}</span>}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
