import { useMemo, useState, type FormEvent } from "react";
import { ApiError } from "@/api/http";
import { showApiTip } from "@/feedback/lobbyFeedback";
import { establishPlayerSession } from "@/hooks/usePlayerSession";
import type { UserLoginReqVO } from "@/types/playerApi";
import "./index.scss";

const DRAFT_KEY = "perya-temp-login-draft";

type Draft = UserLoginReqVO;

function readDraft(): Draft {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (raw) return JSON.parse(raw) as Draft;
  } catch {
    // ignore
  }
  return {
    channelId: import.meta.env.VITE_CPMS_CHANNEL_ID?.trim() || "",
    accessToken: import.meta.env.VITE_CPMS_ACCESS_TOKEN?.trim() || "",
    playerName: import.meta.env.VITE_CPMS_PLAYER_NAME?.trim() || "",
    nickName: import.meta.env.VITE_CPMS_NICK_NAME?.trim() || "",
    pid: import.meta.env.VITE_CPMS_PID?.trim() || "",
    gameId: import.meta.env.VITE_CPMS_GAME_ID?.trim() || "perya",
    lang: import.meta.env.VITE_CPMS_LANG?.trim() || "zh-CN",
  };
}

function saveDraft(draft: Draft): void {
  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  } catch {
    // ignore
  }
}

export function LobbyTempLoginModal({
  open,
  onDismiss,
  onSuccess,
}: {
  open: boolean;
  onDismiss: () => void;
  onSuccess: () => void;
}) {
  const initial = useMemo(() => readDraft(), []);
  const [form, setForm] = useState<Draft>(initial);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;

  const setField = (key: keyof Draft, value: string) => {
    setForm((s) => ({ ...s, [key]: value }));
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!form.accessToken?.trim()) {
      setError("请填写 accessToken");
      return;
    }
    if (!form.channelId?.trim()) {
      setError("请填写 channelId");
      return;
    }

    setLoading(true);
    try {
      saveDraft(form);
      await establishPlayerSession({
        ...form,
        accessToken: form.accessToken.trim(),
        channelId: form.channelId.trim(),
      });
      onSuccess();
    } catch (err) {
      const msg =
        err instanceof ApiError
          ? `${err.code}: ${err.message}`
          : err instanceof Error
            ? err.message
            : "登录失败";
      setError(msg);
      showApiTip(err, "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="lobby-temp-login lobby-modal" role="dialog" aria-modal="true" aria-labelledby="lobby-temp-login-title">
      <button type="button" className="lobby-modal__backdrop" aria-label="关闭" onClick={onDismiss} />
      <form className="lobby-modal__panel lobby-temp-login__panel" onSubmit={submit}>
        <h2 id="lobby-temp-login-title" className="lobby-modal__title">
          QAT 临时登录
        </h2>
        <p className="lobby-modal__body">接入 CPMS 票据，成功后顶栏显示余额与昵称。</p>

        <label className="lobby-temp-login__field">
          <span>channelId *</span>
          <input
            value={form.channelId ?? ""}
            onChange={(ev) => setField("channelId", ev.target.value)}
            autoComplete="off"
          />
        </label>
        <label className="lobby-temp-login__field">
          <span>accessToken *</span>
          <input
            value={form.accessToken ?? ""}
            onChange={(ev) => setField("accessToken", ev.target.value)}
            autoComplete="off"
          />
        </label>
        <label className="lobby-temp-login__field">
          <span>playerName</span>
          <input value={form.playerName ?? ""} onChange={(ev) => setField("playerName", ev.target.value)} />
        </label>
        <label className="lobby-temp-login__field">
          <span>nickName</span>
          <input value={form.nickName ?? ""} onChange={(ev) => setField("nickName", ev.target.value)} />
        </label>
        <label className="lobby-temp-login__field">
          <span>pid</span>
          <input value={form.pid ?? ""} onChange={(ev) => setField("pid", ev.target.value)} />
        </label>

        {error ? <p className="lobby-temp-login__error">{error}</p> : null}

        <button type="submit" className="lobby-modal__action is-click" disabled={loading}>
          {loading ? "登录中…" : "登录"}
        </button>
        <button type="button" className="lobby-temp-login__skip is-click" onClick={onDismiss}>
          稍后再说（顶栏仍为占位）
        </button>
      </form>
    </div>
  );
}