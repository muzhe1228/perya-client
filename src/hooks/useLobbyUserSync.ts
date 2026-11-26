import { useEffect, useRef } from "react";
import { showApiTip } from "@/feedback/lobbyFeedback";
import { refreshPlayerProfile } from "@/hooks/usePlayerSession";
import { useUserStore } from "@/stores/useUserStore";

const BALANCE_POLL_MS = 60_000;

/** 有 token 时拉取 details / balance；并定时刷新余额 */
export function useLobbyUserSync(): void {
  const token = useUserStore((s) => s.userInfo.token);
  const tick = useRef(0);

  useEffect(() => {
    if (!token) return;
    const ac = new AbortController();
    tick.current += 1;
    let tipped = false;
    const run = () => {
      refreshPlayerProfile(ac.signal).catch((err) => {
        if (ac.signal.aborted || tipped) return;
        tipped = true;
        showApiTip(err, "Couldn't refresh balance");
      });
    };
    run();
    const id = window.setInterval(run, BALANCE_POLL_MS);
    return () => {
      ac.abort();
      clearInterval(id);
    };
  }, [token]);
}