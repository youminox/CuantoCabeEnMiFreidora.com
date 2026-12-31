"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";
import { detectUserAmazonRegion, type AmazonStoreRegion } from "@/lib/amazon";
import { formatFetchedAtEs } from "@/lib/amazon-creators-client";

export interface ChatRecommendedProduct {
  asin?: string | null;
  name: string;
  badge?: string | null;
  note?: string | null;
  url: string;
  image_url?: string | null;
  price_display?: string | null;
  list_price_display?: string | null;
  savings_percentage?: number | null;
  in_stock?: boolean | null;
  is_out_of_stock?: boolean | null;
  live?: boolean;
  region?: AmazonStoreRegion;
  fetched_at?: string | null;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  recommended_products?: ChatRecommendedProduct[];
}

const DEFAULT_WELCOME =
  "¡Hola! Soy el asistente de CuantoCabeEnMiFreidora.com. Dime cuántas personas sois en casa, qué quieres cocinar (pollo entero, patatas, croquetas, dos platos a la vez) o qué freidora tienes (Cosori, Ninja, Philips, Cecotec, Xiaomi, Moulinex) y te calculo litros, tiempos y accesorios exactos.";

const INITIAL_SUGGESTIONS = [
  "¿Cuántos litros necesito para 4 personas y pollo entero?",
  "¿Cosori TurboBlaze 6L o Ninja Foodi Dual Zone 9.5L?",
  "¿Qué moldes de silicona y accesorios necesito para 6L?",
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
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const detail = (e as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setRegion(detail);
    };
    window.addEventListener("ccemf-region-change", onRegion);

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
    return () => {
      window.removeEventListener("ccemf-region-change", onRegion);
      window.removeEventListener(OPEN_CHAT_EVENT, onOpenEvent);
    };
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  function trackProductClick(prod: ChatRecommendedProduct) {
    try {
      const payload = JSON.stringify({
        action: "track_click",
        session_id: sessionId,
        visitor_id: visitorId,
        article_slug: prod.asin || "chat-product",
        article_title: prod.name,
        category: "chat_recommended_product",
        target_url: prod.url,
        page_url: window.location.href,
      });
      if (typeof navigator.sendBeacon === "function") {
        navigator.sendBeacon(
          CHAT_ENDPOINT,
          new Blob([payload], { type: "application/json" })
        );
        return;
      }
      fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
        keepalive: true,
      }).catch(() => {});
    } catch {
      // never block navigation
    }
  }

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

    const activeRegion = detectUserAmazonRegion();
    setRegion(activeRegion);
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
          region: activeRegion,
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.ok) {
        if (data.session_id) setSessionId(data.session_id);
        const recProducts: ChatRecommendedProduct[] = Array.isArray(data.recommended_products)
          ? data.recommended_products
          : [];
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: data.reply,
            recommended_products: recProducts,
          },
        ]);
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
        <div className="flex h-[540px] w-[375px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-3xl border border-[#261811]/15 bg-white shadow-2xl">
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
                  En línea · {region === "ES" ? "Amazon España" : "Amazon USA/Latam"}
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
            {messages.map((m, idx) => {
              const products = m.recommended_products || [];
              const liveDateLabel = (() => {
                const liveWithDate = products.find(
                  (p) =>
                    p.region === "ES" &&
                    p.live === true &&
                    Boolean(p.price_display) &&
                    !p.is_out_of_stock &&
                    p.fetched_at
                );
                return formatFetchedAtEs(liveWithDate?.fetched_at);
              })();

              return (
                <div key={idx} className="space-y-2">
                  <div
                    className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 leading-relaxed whitespace-pre-wrap ${
                        m.role === "user"
                          ? "bg-[#261811] text-[#fbf4ec]"
                          : "border border-[#e6d3c1] bg-white text-[#261811] shadow-xs"
                      }`}
                    >
                      {m.content}
                    </div>
                  </div>

                  {m.role === "assistant" && products.length > 0 && (
                    <div className="space-y-2 pl-1 pr-2">
                      <p className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#7b5d4d]">
                        Modelos recomendados en Amazon:
                      </p>
                      {products.map((prod, pIdx) => {
                        const isLiveES =
                          prod.region === "ES" &&
                          prod.live === true &&
                          Boolean(prod.price_display) &&
                          !prod.is_out_of_stock;
                        return (
                          <div
                            key={`${prod.asin || prod.name}-${pIdx}`}
                            className="rounded-2xl border border-[#e6d3c1] bg-white p-2.5 shadow-xs"
                          >
                            <div className="flex items-start gap-2.5">
                              {prod.image_url && (
                                <a
                                  href={prod.url}
                                  target="_blank"
                                  rel="nofollow sponsored noopener noreferrer"
                                  onClick={() => trackProductClick(prod)}
                                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#e6d3c1] bg-white p-1"
                                >
                                  <img
                                    src={prod.image_url}
                                    alt={prod.name}
                                    loading="lazy"
                                    className="max-h-full max-w-full object-contain"
                                  />
                                </a>
                              )}
                              <div className="min-w-0 flex-1">
                                {prod.badge && (
                                  <span className="inline-block rounded-full bg-[#efb98b]/55 px-2 py-0.5 text-[9px] font-extrabold uppercase text-[#261811]">
                                    {prod.badge}
                                  </span>
                                )}
                                <p className="mt-0.5 font-display text-xs font-black leading-snug text-[#261811] line-clamp-2">
                                  {prod.name}
                                </p>
                                {prod.note && (
                                  <p className="mt-0.5 text-[10px] leading-snug text-[#593e31] line-clamp-2">
                                    {prod.note}
                                  </p>
                                )}

                                {isLiveES && (
                                  <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                                    <span className="font-mono text-xs font-black text-[#261811]">
                                      {prod.price_display}
                                    </span>
                                    {prod.list_price_display &&
                                      prod.list_price_display !== prod.price_display && (
                                        <span className="font-mono text-[10px] text-[#7b5d4d] line-through">
                                          {prod.list_price_display}
                                        </span>
                                      )}
                                    {typeof prod.savings_percentage === "number" &&
                                      prod.savings_percentage > 0 && (
                                        <span className="rounded-full bg-emerald-600 px-1.5 py-0.5 font-mono text-[9px] font-extrabold text-white">
                                          -{prod.savings_percentage}%
                                        </span>
                                      )}
                                    {prod.in_stock && (
                                      <span className="text-[10px] font-bold text-emerald-700">
                                        ✓ En stock
                                      </span>
                                    )}
                                  </div>
                                )}

                                {prod.region === "ES" &&
                                  prod.live === true &&
                                  prod.is_out_of_stock && (
                                    <span className="mt-1 inline-block rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900">
                                      Temporalmente sin stock
                                    </span>
                                  )}

                                <div className="mt-2">
                                  <a
                                    href={prod.url}
                                    target="_blank"
                                    rel="nofollow sponsored noopener noreferrer"
                                    onClick={() => trackProductClick(prod)}
                                    className="inline-flex items-center gap-1.5 rounded-full bg-[#261811] px-3 py-1 text-[10px] font-extrabold text-[#fbf4ec] hover:bg-[#3d281e]"
                                  >
                                    <span>
                                      {prod.region === "US"
                                        ? "Ver en Amazon USA/Latam"
                                        : "Ver en Amazon España"}
                                    </span>
                                    <span>→</span>
                                  </a>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                      {liveDateLabel && (
                        <p className="text-[9px] leading-tight text-[#7b5d4d]">
                          * Precios Amazon.es actualizados el {liveDateLabel} (sujetos a cambios).
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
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

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[#e6d3c1] bg-white p-2.5"
          >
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
