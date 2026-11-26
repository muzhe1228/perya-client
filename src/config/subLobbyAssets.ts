import dockCg from "@/assets/images/subPerya/cg-dock-cg.png";
import dockDb from "@/assets/images/subPerya/cg-dock-db.png";
import dockHt from "@/assets/images/subPerya/cg-dock-ht.png";
import dockPp from "@/assets/images/subPerya/cg-dock-pp.png";
import btnFree from "@/assets/images/subPerya/cg-btn-free.png";
import btnPlay from "@/assets/images/subPerya/cg-btn-play.png";
import btnHeart from "@/assets/images/subPerya/cg-btn-heart.png";
import btnHeartActive from "@/assets/images/subPerya/cg-btn-heart-active.png";
import btnSettings from "@/assets/images/subPerya/cg-btn-settings.png";
import bannerJackpot from "@/assets/images/subPerya/cg-banner-jackpot.png";
import iconArrow from "@/assets/images/subPerya/cg-icon-arrow.png";
import panelRoadmap from "@/assets/images/subPerya/cg-panel-roadmap.png";
import thumbLive from "@/assets/images/subPerya/cg-thumb-live.png";
import titleDice from "@/assets/images/subPerya/cg-title-dice.png";
import titlePlate from "@/assets/images/subPerya/cg-title-plate.png";

export const SUB_LOBBY_GAME_IDS = ["cg", "db", "ht", "pp", "mk", "ts"] as const;
export type SubLobbyGameId = (typeof SUB_LOBBY_GAME_IDS)[number];

/** 底栏游戏切换顺序 */
export const SUB_LOBBY_DOCK_ORDER: readonly SubLobbyGameId[] = ["db", "ht", "pp", "cg", "mk", "ts"];

/** 前端静态切图（不进 JSON） */
export interface SubLobbyAssets {
  titlePlate: string;
  titleDice: string;
  settings: string;
  thumbLive: string;
  bannerJackpot: string;
  panelRoadmap: string;
  btnFree: string;
  btnPlay: string;
  btnHeart: string;
  btnHeartActive: string;
  dockArrow: string;
  dock: Record<SubLobbyGameId, string>;
}

const SHARED_ASSETS: SubLobbyAssets = {
  titlePlate,
  titleDice,
  settings: btnSettings,
  thumbLive,
  bannerJackpot,
  panelRoadmap,
  btnFree,
  btnPlay,
  btnHeart,
  btnHeartActive,
  dockArrow: iconArrow,
  dock: { cg: dockCg, db: dockDb, ht: dockHt, pp: dockPp, mk: dockPp, ts: dockPp },
};

export function isSubLobbyGameId(id: string | undefined): id is SubLobbyGameId {
  if (!id) return false;
  return (SUB_LOBBY_GAME_IDS as readonly string[]).includes(id);
}

export function getSubLobbyAssets(gameId: string | undefined): SubLobbyAssets | undefined {
  return isSubLobbyGameId(gameId) ? SHARED_ASSETS : undefined;
}