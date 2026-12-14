import React, { useState, useEffect } from 'react';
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
  RotateCcw,
} from 'lucide-react';
import { STORE_PRESETS, formatMoney } from '../theme/themes';

const AVATARS = [
  { id: 'saint', label: 'FS', bg: '#10B981', glyph: '✦' },
  { id: 'spark', label: 'AI', bg: '#6366F1', glyph: '⚡' },
  { id: 'crown', label: 'VIP', bg: '#F59E0B', glyph: '★' },
  { id: 'ghost', label: 'BOT', bg: '#EC4899', glyph: '◈' },
];

export default function ChatAssistantPage({
  theme,
  storePresetId,
  regionCode,
  orders,
  products = [],
  config,
  onUpdateConfig,
  onShowToast,
}) {
  const preset = STORE_PRESETS[storePresetId] || STORE_PRESETS['fallen-saints'];

  const [configTab, setConfigTab] = useState('Look');
  const [newChip, setNewChip] = useState('');
  const [previewMode, setPreviewMode] = useState('Customer');
  const [chatOpen, setChatOpen] = useState(true);
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState([{ from: 'bot', text: config.greeting }]);
  const [copiedEmbed, setCopiedEmbed] = useState(false);

  const {
    enabled,
    botName,
    tone,
    avatarId,
    buttonStyle,
    position,
    greeting,
    suggested,
    knowledge,
  } = config;

  const setField = (patch) => onUpdateConfig((prev) => ({ ...prev, ...patch }));

  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].from === 'bot') {
        return [{ from: 'bot', text: greeting }];
      }
      return prev;
    });
  }, [greeting]);

  const selectedAvatar = AVATARS.find((a) => a.id === avatarId) || AVATARS[0];

  const generateReply = (question) => {
    const q = question.toLowerCase();
    const prefix =
      tone === 'Playful'
        ? 'Gotchu! ✨ '
        : tone === 'Neutral'
        ? 'Here are the details: '
        : 'Happy to help! ';

    // Order status lookup
    const idMatch = q.match(/fs-\d+/i);
    if (q.includes('order') || q.includes('track') || idMatch) {
      if (previewMode === 'Guest') {
        return `${prefix}You're currently browsing as a Guest. Please switch to Customer mode (or sign in) to inspect live order tracking.`;
      }
      if (!knowledge.orders) {
        return `${prefix}Order lookup is currently disabled in my Knowledge settings — please enable "Order Status Lookup" to check orders.`;
      }
      const matched = idMatch
        ? orders.find((o) => o.id.toLowerCase() === idMatch[0].toLowerCase())
        : orders[0];
      if (!matched) {
        return `${prefix}I couldn't find an order matching ${idMatch[0].toUpperCase()}. Double-check the order ID and try again.`;
      }
      return `${prefix}Order ${matched.id} (${matched.items[0]}) is currently "${matched.status}" heading to ${matched.city}${
        matched.tracking ? ` via ${matched.courier} (${matched.tracking})` : ''
      }.`;
    }

    // Product catalog match
    const matchedProd = products.find((p) => {
      const tokens = p.name.toLowerCase().split(/\s+/).filter((w) => w.length > 2);
      return tokens.some((tok) => q.includes(tok));
    });
    if (matchedProd || q.includes('stock') || q.includes('price') || q.includes('catalog')) {
      if (!knowledge.catalog) {
        return `${prefix}Live catalog access is currently turned off in Knowledge settings.`;
      }
      const target = matchedProd || products[0];
      if (target) {
        return `${prefix}${target.name} (${target.category}) is ${target.status.toLowerCase()} with ${target.stock} units left at ${formatMoney(target.price, regionCode)}.`;
      }
    }

    // Sizing guide
    if (q.includes('size') || q.includes('fit')) {
      if (!knowledge.sizing) {
        return `${prefix}Size & Fit guide is currently disabled in Knowledge settings.`;
      }
      return `${prefix}Our ${preset.brandName} pieces run true to size with a relaxed boxy silhouette. Size up for an oversized drape.`;
    }

    // Return policy
    if (q.includes('return') || q.includes('exchange') || q.includes('refund')) {
      if (!knowledge.returns) {
        return `${prefix}Return policy details are currently disabled in Knowledge settings.`;
      }
      return `${prefix}We offer easy 14-day exchanges & returns on unworn items with tags attached.`;
    }

    return `${prefix}Thanks for asking about "${question}". You can explore our latest ${preset.brandName} collection or use code WELCOME15 for 15% off!`;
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

  const storeDomain = preset.domain || 'fallensaints.store';
  const embedCode = `<script src="https://cdn.${storeDomain}/widget.js" data-bot="${botName}" data-tone="${tone.toLowerCase()}" data-pos="${position.toLowerCase()}" async></script>`;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold tracking-tight">
            Chat assistant
          </h1>
          <p className="text-xs sm:text-sm mt-1" style={{ color: theme.textMuted }}>
            Customize your storefront assistant and test live answers from your catalog & order data.
          </p>
        </div>

        <label className="flex items-center gap-2.5 cursor-pointer select-none">
          <span className="text-xs font-semibold" style={{ color: theme.textSecondary }}>
            Show on my website
          </span>
          <button
            type="button"
            onClick={() => {
              setField({ enabled: !enabled });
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
                  onChange={(e) => setField({ botName: e.target.value })}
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
                      onClick={() => setField({ tone: t })}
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
                      onClick={() => setField({ avatarId: a.id })}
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
                    onChange={(e) => setField({ buttonStyle: e.target.value })}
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
                        onClick={() => setField({ position: pos })}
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
                    const nextVal = e.target.value;
                    setField({ greeting: nextVal });
                    setMessages((prev) => [{ from: 'bot', text: nextVal }, ...prev.slice(1)]);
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
                        onClick={() => setField({ suggested: suggested.filter((_, idx) => idx !== i) })}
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
                      setField({ suggested: [...suggested, newChip.trim()] });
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
                { key: 'catalog', title: 'Live Product Catalog', desc: `${products.length} synced products & stock counts` },
                { key: 'orders', title: 'Order Status Lookup', desc: `${orders.length} active orders indexed` },
                { key: 'sizing', title: 'Size & Fit Guide', desc: `${preset.brandName} sizing measurements` },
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
                    onChange={() =>
                      setField({
                        knowledge: { ...knowledge, [item.key]: !knowledge[item.key] },
                      })
                    }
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
                Order status lookups require Customer mode; Guests only see catalog & policy answers. Toggle Customer / Guest in the preview to test!
              </div>
              <div className="p-3.5 rounded-2xl border" style={{ backgroundColor: theme.surfaceMuted, borderColor: theme.border }}>
                <div className="font-bold mb-1" style={{ color: theme.text }}>Zero PII retention</div>
                Widget preferences persist locally in your browser while chat transcripts remain strictly in your current session.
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
                {storeDomain}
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
                {products.slice(0, 3).map((prod) => (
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
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => setMessages([{ from: 'bot', text: greeting }])}
                          title="Clear chat"
                          className="p-1 rounded-lg hover:bg-white/10 cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setChatOpen(false)}
                          className="p-1 rounded-lg hover:bg-white/10 cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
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
