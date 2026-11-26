import { useEffect, useState } from "react";
import { fetchAdvertList } from "@/api/cms";
import { showApiTip } from "@/feedback/lobbyFeedback";
import { isGamesListApiEnabled } from "@/hooks/useLobbyGamesList";
import type { CmsAdvertListRespVO, CmsAdvertPosition } from "@/types/playerApi";

/** `GET /api/cms/advert/list`。免 TOKEN。null = 未接或失败，调用方沿用本地占位。 */
export function useLobbyAdverts(position: CmsAdvertPosition): CmsAdvertListRespVO[] | null {
  const [list, setList] = useState<CmsAdvertListRespVO[] | null>(null);

  useEffect(() => {
    if (!isGamesListApiEnabled()) {
      setList(null);
      return;
    }

    const ac = new AbortController();
    fetchAdvertList(position, ac.signal)
      .then((rows) => {
        if (!ac.signal.aborted) setList(rows ?? []);
      })
      .catch((err) => {
        if (ac.signal.aborted) return;
        setList(null);
        showApiTip(err, "Couldn't load banners");
      });

    return () => ac.abort();
  }, [position]);

  return list;
}

/** 大厅轮播：`position=1` */
export function useLobbyCarouselAdverts(): CmsAdvertListRespVO[] | null {
  return useLobbyAdverts(1);
}
