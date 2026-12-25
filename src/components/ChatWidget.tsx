"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const DEFAULT_WELCOME =
  "¡Hola! Soy el asistente de CuantoCabeEnMiFreidora.com. Dime cuántas personas sois en casa, qué quieres cocinar (pollo entero, patatas, croquetas, dos platos a la vez) o qué freidora tienes (Cosori, Ninja, Philips, Cecotec, Xiaomi, Moulinex) y te calculo litros, tiempos y accesorios exactos.";

const INITIAL_SUGGESTIONS = [
  "¿Cuántos litros necesito para 4 personas y pollo entero?",
  "¿Cosori TurboBlaze 6L o Ninja Foodi Dual Zone 9.5L?",
  "¿Cómo limpiar la resistencia superior sin dañar mi airfryer?",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: DEFAULT_WELCOME },
  ]);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState<string>("ccemf-visitor");
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      let vid = localStorage.getItem("ccemf_visitor_id");
      if (!vid) {
        vid = `ccemf-${Math.random().toString(36).slice(2, 10)}`;
        localStorage.setItem("ccemf_visitor_id", vid);
      }
      setVisitorId(vid);
    } catch {
      // ignore storage errors
    }

    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok && d?.config?.welcome_message) {
          setMessages([{ role: "assistant", content: d.config.welcome_message }]);
        }
      })
      .catch(() => {});

    const onOpenEvent = (ev: Event) => {
      const custom = ev as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom?.detail?.prompt) setInput(custom.detail.prompt);
    };
    window.addEventListener(OPEN_CHAT_EVENT, onOpenEvent);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpenEvent);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

    setMessages((prev) => [...prev, { role: "user", content: clean }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorId,
          session_id: sessionId,
          page_url: window.location.href,
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.ok) {
        if (data.session_id) setSessionId(data.session_id);
        setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
        if (Array.isArray(data.suggested_options) && data.suggested_options.length > 0) {
          setSuggestions(data.suggested_options);
        }
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "No pude responder en este instante. Prueba en unos segundos o usa nuestra Calculadora 3 en 1 de Litros, Tiempos y Consumo arriba.",
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Error temporal de conexión. Mientras tanto, calcula litros, tiempos de cocción y kWh en nuestra Calculadora Interactiva.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {open ? (
        <div className="flex h-[510px] w-[355px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-3xl border border-[#261811]/15 bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-[#261811] px-4 py-3 text-[#fbf4ec]">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#efb98b] text-xs font-black text-[#261811]">
                🍟
              </span>
              <div>
                <p className="font-display text-sm font-extrabold leading-tight">
                  Asesor Freidoras de Aire
                </p>
                <p className="font-mono text-[10px] text-[#efb98b]">
                  En línea · Litros, Recetas y Modelos
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Cerrar chat"
              className="rounded-lg px-2 py-1 text-xs text-[#efb98b] hover:bg-white/10 hover:text-white cursor-pointer"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-[#fbf4ec] p-3.5 text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed whitespace-pre-wrap ${
                    m.role === "user"
                      ? "bg-[#261811] text-[#fbf4ec]"
                      : "border border-[#e6d3c1] bg-white text-[#261811] shadow-xs"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl border border-[#e6d3c1] bg-white px-3.5 py-2 text-[#7b5d4d]">
                  Calculando capacidad y recomendación...
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {suggestions.length > 0 && (
            <div className="flex flex-wrap gap-1.5 border-t border-[#e6d3c1] bg-white px-3 py-2">
              {suggestions.slice(0, 3).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => sendMessage(s)}
                  className="rounded-full border border-[#e6d3c1] bg-[#fbf4ec] px-2.5 py-1 text-[10px] font-semibold text-[#593e31] hover:border-[#c95b32] hover:text-[#261811] cursor-pointer text-left"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-[#e6d3c1] bg-white p-2.5">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ej: Qué molde sirve para Cosori 6L o Ninja..."
              className="flex-1 rounded-full border border-[#e6d3c1] bg-[#fbf4ec]/50 px-3.5 py-2 text-xs text-[#261811] outline-none focus:border-[#261811]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-full bg-[#261811] px-4 py-2 text-xs font-extrabold text-[#fbf4ec] hover:bg-[#3d281e] disabled:opacity-50 cursor-pointer"
            >
              Enviar
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-2.5 rounded-full border border-[#efb98b]/50 bg-[#261811] px-4 py-3 text-xs font-extrabold text-[#fbf4ec] shadow-xl hover:bg-[#3d281e] transition-transform hover:-translate-y-0.5 cursor-pointer"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#efb98b] text-[11px] text-[#261811]">
            🍟
          </span>
          <span>¿Cuántos litros necesito?</span>
        </button>
      )}
    </div>
  );
}
