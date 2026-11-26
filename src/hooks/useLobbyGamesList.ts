import { useEffect, useRef } from "react";
import { fetchGamesList } from "@/api/games";
import { isAbortError, showReloadNotice } from "@/feedback/lobbyFeedback";
import { useLobbyStore } from "@/stores/useLobbyStore";

export function isGamesListApiEnabled(): boolean {
  const flag = import.meta.env.VITE_USE_GAMES_API;
  if (flag === "0" || flag === "false") return false;
  if (flag === "1" || flag === "true") return true;
  return import.meta.env.VITE_APP_ENV === "qat" || import.meta.env.DEV;
}

/** 大厅地图：`GET /api/games/list`（失败则 store 保持 null，建筑走 mock 路由） */
export function useLobbyGamesList(): void {
  const setGamesList = useLobbyStore((s) => s.setGamesList);
  const started = useRef(false);

  useEffect(() => {
    if (!isGamesListApiEnabled()) return;
    if (started.current) return;
    started.current = true;

    const ac = new AbortController();
    fetchGamesList(ac.signal)
      .then((list) => {
        if (!ac.signal.aborted) setGamesList(list ?? []);
      })
      .catch((err) => {
        if (ac.signal.aborted || isAbortError(err)) return;
        setGamesList(null);
        showReloadNotice();
      });

    return () => ac.abort();
  }, [setGamesList]);
}