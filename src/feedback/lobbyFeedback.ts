import { ApiError } from "@/api/http";
import { useLobbyStore } from "@/stores/useLobbyStore";

const API_TIP_DEDUP_MS = 3000;

let lastApiTip = { text: "", at: 0 };

export function isAbortError(err: unknown): boolean {
  if (!err || typeof err !== "object") return false;
  const named = err as { name?: string; code?: string };
  return named.name === "AbortError" || named.name === "CanceledError" || named.code === "ERR_CANCELED";
}

function messageOf(err: unknown, fallback: string): string {
  if (err instanceof ApiError) {
    const msg = err.message.trim();
    if (msg && msg !== "Request failed" && !msg.startsWith("Request failed (")) return msg;
  }
  return fallback;
}

/** 全局轻提示。取消的请求不提示；刷新框已打开时不再叠一条。 */
export function showApiTip(err: unknown, fallback: string): void {
  if (isAbortError(err)) return;
  if (useLobbyStore.getState().noticeModalOpen) return;
  const text = messageOf(err, fallback);
  const now = Date.now();
  if (lastApiTip.text === text && now - lastApiTip.at < API_TIP_DEDUP_MS) return;
  lastApiTip = { text, at: now };
  useLobbyStore.getState().showLightTip(text);
  if (import.meta.env.DEV) console.warn("[api]", err);
}

/** 大厅内容加载失败：带 Retry 的 Notice，点 Retry 刷新页面。 */
export function showReloadNotice(): void {
  useLobbyStore.getState().setNoticeModalOpen(true);
}
