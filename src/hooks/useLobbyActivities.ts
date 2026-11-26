import { useEffect, useState } from "react";
import { fetchActivityEntrance, fetchActivityList } from "@/api/cms";
import { showApiTip } from "@/feedback/lobbyFeedback";
import { LOBBY_ACTIVITY_ITEMS, type LobbyActivityItem } from "@/data/lobbyActivityData";
import { isGamesListApiEnabled } from "@/hooks/useLobbyGamesList";
import { mapCmsActivity } from "@/lobby/mapCmsActivity";
import { useUserStore } from "@/stores/useUserStore";

function resolvePid(pid?: string): string {
  return pid?.trim() || import.meta.env.VITE_CPMS_PID?.trim() || "";
}

/** 活动页：入口开关 + `GET /api/cms/activity/list`。免 TOKEN，但 list 必须有 pId。失败时保留本地占位卡片。 */
export function useLobbyActivityItems(): { loading: boolean; items: readonly LobbyActivityItem[] } {
  const pid = useUserStore((s) => s.userInfo.pid);
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState<readonly LobbyActivityItem[]>(LOBBY_ACTIVITY_ITEMS);

  useEffect(() => {
    if (!isGamesListApiEnabled()) {
      setLoading(false);
      setItems(LOBBY_ACTIVITY_ITEMS);
      return;
    }

    const pId = resolvePid(pid);
    const ac = new AbortController();
    setLoading(true);
    (async () => {
      try {
        const entrance = await fetchActivityEntrance(ac.signal);
        if (ac.signal.aborted) return;
        if (entrance?.enabled === false) {
          setItems([]);
          setLoading(false);
          return;
        }
        if (!pId) {
          setItems(LOBBY_ACTIVITY_ITEMS);
          setLoading(false);
          return;
        }
        const list = await fetchActivityList(pId, ac.signal);
        if (ac.signal.aborted) return;
        setItems((list ?? []).map(mapCmsActivity));
        setLoading(false);
      } catch (err) {
        if (ac.signal.aborted) return;
        setItems(LOBBY_ACTIVITY_ITEMS);
        setLoading(false);
        showApiTip(err, "Couldn't load activities");
      }
    })();

    return () => ac.abort();
  }, [pid]);

  return { loading, items };
}
