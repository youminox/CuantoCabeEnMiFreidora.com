export const CHAT_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/cuantocabeenmifreidora-chat";

export const OPEN_CHAT_EVENT = "ccemf-open-chat";

export function openAirFryerChat(prompt?: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(OPEN_CHAT_EVENT, { detail: { prompt } }));
}

export type CalculatorTabId = "capacity" | "times" | "energy";

export function scrollToCalculator(opts?: { tab?: CalculatorTabId }) {
  if (typeof window === "undefined") return;
  if (opts?.tab) {
    window.dispatchEvent(new CustomEvent("ccemf-select-calculator", { detail: opts }));
  }
  const el = document.getElementById("calculadora-freidora");
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
