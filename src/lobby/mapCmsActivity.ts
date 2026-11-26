import actCg from "@/assets/images/avtivity/act-cg.png";
import actDb from "@/assets/images/avtivity/act-db.png";
import actPp from "@/assets/images/avtivity/act-pp.png";
import logoCg from "@/assets/images/avtivity/logo-bg.png";
import logoDb from "@/assets/images/avtivity/logo-db.png";
import logoPp from "@/assets/images/avtivity/logo-pp.png";
import { LOBBY_ACTIVITY_ITEMS, type LobbyActivityAction, type LobbyActivityItem, type LobbyActivityTheme } from "@/data/lobbyActivityData";
import type { CmsActivityListRespVO } from "@/types/playerApi";

function fmtDay(iso?: string): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso.slice(0, 10).replace(/-/g, "/");
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}/${m}/${day}`;
}

function themeOf(item: CmsActivityListRespVO): LobbyActivityTheme {
  const hint = `${item.details?.gameType ?? ""} ${item.name ?? ""} ${(item.details?.gameIds ?? []).join(" ")}`.toLowerCase();
  if (hint.includes("drop") || hint.includes("db")) return "blue";
  if (hint.includes("pula") || hint.includes("puti") || hint.includes("pp")) return "pink";
  if (hint.includes("hantak") || hint.includes("ht")) return "glod";
  return "green";
}

const HERO: Record<LobbyActivityTheme, string> = {
  blue: actDb,
  green: actCg,
  green1: actCg,
  pink: actPp,
  glod: actCg,
};

const LOGO: Record<LobbyActivityTheme, string> = {
  blue: logoDb,
  green: logoCg,
  green1: logoCg,
  pink: logoPp,
  glod: logoPp,
};

function actionOf(item: CmsActivityListRespVO): LobbyActivityAction {
  const now = Date.now();
  const start = item.startTime ? Date.parse(item.startTime) : NaN;
  const end = item.endTime ? Date.parse(item.endTime) : NaN;
  if (Number.isFinite(end) && end < now) return "eventEnded";
  if (Number.isFinite(start) && start > now) return "comingSoon";
  if (item.details?.dispatchStopped) return "completed";
  if (item.activityType === "FREE_PLAY") return "freePlay";
  return "playNow";
}

export function mapCmsActivity(item: CmsActivityListRespVO, index: number): LobbyActivityItem {
  const designed = LOBBY_ACTIVITY_ITEMS.find((row) => row.id === item.activityId);
  if (designed) {
    const gameId = item.details?.gameIds?.map((id) => id.trim()).find(Boolean);
    return {
      ...designed,
      title: item.name?.trim() || designed.title,
      hero: item.imageUrl?.trim() || designed.hero,
      gameId: gameId || designed.gameId,
    };
  }

  const theme = themeOf(item);
  const start = fmtDay(item.startTime);
  const end = fmtDay(item.endTime);
  return {
    id: item.activityId || `activity-${index}`,
    title: item.name?.trim() || "Activity",
    dateRange: start && end ? `${start} ~ ${end}` : start || end,
    hero: item.imageUrl?.trim() || HERO[theme],
    logo: LOGO[theme],
    theme,
    action: actionOf(item),
    gameId: item.details?.gameIds?.find((id) => id.trim())?.trim(),
  };
}
