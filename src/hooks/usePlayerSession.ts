import { useEffect, useRef } from "react";
import { fetchUserBalance, fetchUserDetails, loginUser } from "@/api/user";
import { showApiTip } from "@/feedback/lobbyFeedback";
import { useUserStore } from "@/stores/useUserStore";
import type { UserLoginReqVO } from "@/types/playerApi";

function isAutoLoginEnabled(): boolean {
  const flag = import.meta.env.VITE_PLAYER_AUTO_LOGIN;
  return flag === "1" || flag === "true";
}

function buildLoginPayloadFromEnv(): UserLoginReqVO | null {
  const accessToken = import.meta.env.VITE_CPMS_ACCESS_TOKEN?.trim();
  if (!accessToken) return null;

  const channelId = import.meta.env.VITE_CPMS_CHANNEL_ID?.trim();
  return {
    accessToken,
    channelId: channelId || undefined,
    playerName: import.meta.env.VITE_CPMS_PLAYER_NAME?.trim() || undefined,
    nickName: import.meta.env.VITE_CPMS_NICK_NAME?.trim() || undefined,
    pid: import.meta.env.VITE_CPMS_PID?.trim() || undefined,
    gameId: import.meta.env.VITE_CPMS_GAME_ID?.trim() || "perya",
    lang: import.meta.env.VITE_CPMS_LANG?.trim() || "zh-CN",
    avatar: import.meta.env.VITE_CPMS_AVATAR?.trim() || undefined,
  };
}

/**
 * 开发 / QAT：`.env.*` 配齐 CPMS 与 `VITE_PLAYER_AUTO_LOGIN=1` 时启动自动登录。
 * 线上一般由宿主 postMessage / URL 参数换票后再调 `loginUser`。
 */
export function usePlayerSessionBootstrap(): void {
  const setUser = useUserStore((s) => s.setUser);
  const token = useUserStore((s) => s.userInfo.token);
  const started = useRef(false);

  useEffect(() => {
    if (!isAutoLoginEnabled() || token || started.current) return;
    const payload = buildLoginPayloadFromEnv();
    if (!payload) {
      if (import.meta.env.DEV) {
        console.warn(
          "[usePlayerSession] VITE_PLAYER_AUTO_LOGIN 已开但缺少 VITE_CPMS_ACCESS_TOKEN",
        );
      }
      return;
    }

    started.current = true;
    const ac = new AbortController();

    loginUser(payload, ac.signal)
      .then(async (data) => {
        if (!data.token) return;
        setUser({
          token: data.token,
          username: data.playerName ?? "",
          nickName: data.nickName,
          balance: data.balance,
          pid: payload.pid,
        });
        await refreshPlayerProfile(ac.signal);
      })
      .catch((err) => {
        showApiTip(err, "Login failed");
      });

    return () => ac.abort();
  }, [setUser, token]);
}

function applyLoginToStore(
  data: {
    token?: string;
    playerName?: string;
    nickName?: string;
    balance?: number;
  },
  pid?: string,
): void {
  if (!data.token) return;
  useUserStore.getState().setUser({
    token: data.token,
    username: data.playerName ?? "",
    nickName: data.nickName,
    balance: data.balance,
    pid: pid?.trim() || undefined,
  });
}

/** 登录后对齐 `/api/user/details` + `/api/user/balance` */
export async function refreshPlayerProfile(signal?: AbortSignal): Promise<void> {
  const { userInfo } = useUserStore.getState();
  if (!userInfo.token) return;

  const [details, balanceDto] = await Promise.all([
    fetchUserDetails(signal),
    fetchUserBalance(signal),
  ]);

  useUserStore.getState().setUser({
    username: details.playerName ?? userInfo.username,
    nickName: details.nickName ?? userInfo.nickName,
    avatar: details.avatar,
    userLevel: details.userLevel,
    balance: balanceDto.balance ?? details.balance ?? userInfo.balance,
  });
}

/** 宿主 / 临时登录表单：login → store → refresh profile */
export async function establishPlayerSession(
  body: UserLoginReqVO,
  signal?: AbortSignal,
): Promise<void> {
  const data = await loginUser(body, signal);
  if (!data.token) {
    throw new Error("Login response missing token");
  }
  applyLoginToStore(data, body.pid);
  await refreshPlayerProfile(signal);
}

export function isTempLoginEnabled(): boolean {
  if (!import.meta.env.DEV && import.meta.env.VITE_APP_ENV !== "qat") {
    const flag = import.meta.env.VITE_PLAYER_TEMP_LOGIN;
    return flag === "1" || flag === "true";
  }
  const off = import.meta.env.VITE_PLAYER_TEMP_LOGIN;
  if (off === "0" || off === "false") return false;
  return true;
}