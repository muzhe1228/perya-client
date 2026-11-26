import { useEffect, useRef } from "react";
import { fetchAnnounceDetail, fetchAnnounceList } from "@/api/cms";
import { showApiTip } from "@/feedback/lobbyFeedback";
import { isGamesListApiEnabled } from "@/hooks/useLobbyGamesList";
import { useLobbyStore } from "@/stores/useLobbyStore";

export interface LobbyAnnounceNotice {
  title: string;
  body: string;
}

function toPlainText(raw: string | undefined): string {
  return (raw ?? "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** 拉公告：第一条弹窗，全部标题/正文拼进地图跑马灯。免 TOKEN，本次进页只请求一次。 */
export function useLobbyAnnounce(onNotice: (notice: LobbyAnnounceNotice) => void): void {
  const setAnnounceMarquee = useLobbyStore((s) => s.setAnnounceMarquee);
  const shown = useRef(false);
  const onNoticeRef = useRef(onNotice);
  onNoticeRef.current = onNotice;

  useEffect(() => {
    if (!isGamesListApiEnabled()) {
      setAnnounceMarquee(null);
      return;
    }
    if (shown.current) return;

    const ac = new AbortController();

    (async () => {
      try {
        const list = await fetchAnnounceList(ac.signal);
        if (ac.signal.aborted) return;

        const rows: { title: string; content: string }[] = [];
        for (const item of list ?? []) {
          if (ac.signal.aborted) return;
          const title = item.title?.trim() || "";
          if (item.id == null) {
            if (title) rows.push({ title, content: "" });
            continue;
          }
          try {
            const detail = await fetchAnnounceDetail(item.id, ac.signal);
            if (ac.signal.aborted) return;
            rows.push({
              title: detail.title?.trim() || title,
              content: toPlainText(detail.content),
            });
          } catch (err) {
            if (ac.signal.aborted) return;
            if (title) rows.push({ title, content: "" });
            showApiTip(err, "Couldn't load announcements");
          }
        }

        const marquee = rows
          .map((row) =>
            [row.title, row.content && row.content !== row.title ? row.content : ""]
              .filter(Boolean)
              .join(" "),
          )
          .filter(Boolean)
          .join("    ");
        setAnnounceMarquee(marquee || null);
        shown.current = true;

        const first = rows.find((row) => row.title || row.content);
        if (!first) return;
        onNoticeRef.current({
          title: first.title || "公告",
          body: first.content || first.title,
        });
      } catch (err) {
        if (ac.signal.aborted) return;
        setAnnounceMarquee(null);
        showApiTip(err, "Couldn't load announcements");
      }
    })();

    return () => ac.abort();
  }, [setAnnounceMarquee]);
}
