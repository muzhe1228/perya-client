import type { NavigateFunction } from "react-router-dom";
import { fetchQuickPlay } from "@/api/games";
import {
  LOBBY_BUILDING_API_GAME_IDS,
  apiGameIdToLobbyBuildingId,
  lobbyBuildingIdToRouteSegment,
} from "@/config/lobbyGameIdMap";
import type { LobbyMainBuildingId } from "@/components/lobby/LobbyMainPerya/constants.ts";
import type { GameListRespVO } from "@/types/playerApi";

/** entryType：1 游戏大厅 2 指定桌台 */
export const GAME_ENTRY_LOBBY = 1;
export const GAME_ENTRY_TABLE = 2;

/** jumpMethod：1 链接 2 postMessage */
export const GAME_JUMP_URL = 1;
export const GAME_JUMP_POST_MESSAGE = 2;

function normalizeGameId(id: string): string {
  return id.trim().toLowerCase().replace(/\s+/g, "-");
}

/** 建筑预览：优先 `games/list` 的媒资，没有则用本地 mp4。 */
export function buildingPreviewMedia(
  game: GameListRespVO | null,
  fallbackVideo: string,
): { kind: "video" | "image"; src: string } {
  const media = game?.mediaUrl?.trim() || "";
  const cover = game?.coverUrl?.trim() || "";
  if (game?.mediaType === 1) {
    const src = media || cover;
    if (src) return { kind: "image", src };
  }
  if (game?.mediaType === 2 && media) return { kind: "video", src: media };
  if (game?.mediaType === 2 && cover) return { kind: "image", src: cover };
  return { kind: "video", src: fallbackVideo };
}

export function findGameForBuilding(
  buildingId: LobbyMainBuildingId,
  games: readonly GameListRespVO[] | null | undefined,
): GameListRespVO | null {
  if (!games?.length) return null;
  const normalizedAliases = new Set(
    LOBBY_BUILDING_API_GAME_IDS[buildingId].map(normalizeGameId),
  );
  normalizedAliases.add(normalizeGameId(buildingId));
  return (
    games.find((g) => {
      const id = g.gameId;
      return id != null && normalizedAliases.has(normalizeGameId(id));
    }) ?? null
  );
}

function applyJumpByMethod(
  jumpMethod: number | undefined,
  entryParam: string | undefined,
): boolean {
  const param = entryParam?.trim() ?? "";
  if (!param) return false;

  const method = jumpMethod ?? GAME_JUMP_URL;

  if (method === GAME_JUMP_POST_MESSAGE) {
    const target = window.parent !== window ? window.parent : window;
    target.postMessage(
      { source: "perya-client", type: "game-entry", entryParam: param },
      "*",
    );
    if (import.meta.env.DEV && target === window) {
      console.info("[gameEntry] postMessage (无父窗口)", param);
    }
    return true;
  }

  if (/^https?:\/\//i.test(param)) {
    window.location.assign(param);
    return true;
  }
  return false;
}

/**
 * 按 `games/list` 项分流；无匹配项时走本地 `/game/:buildingId`。
 */
export function enterGameFromListItem(
  navigate: NavigateFunction,
  game: GameListRespVO,
  fallbackBuildingId: LobbyMainBuildingId,
): void {
  const entryType = game.entryType ?? GAME_ENTRY_LOBBY;

  if (entryType === GAME_ENTRY_TABLE) {
    if (applyJumpByMethod(game.jumpMethod, game.entryParam)) return;
    const param = game.entryParam?.trim();
    if (param) {
      if (param.startsWith("/")) {
        navigate(param);
        return;
      }
      const building = apiGameIdToLobbyBuildingId(param);
      if (building) {
        navigate(`/game/${lobbyBuildingIdToRouteSegment(building)}`);
        return;
      }
    }
    if (import.meta.env.DEV) {
      console.warn("[gameEntry] 桌台入口缺少有效 entryParam", game);
    }
  }

  const routeFromApi = apiGameIdToLobbyBuildingId(game.gameId);
  const segment = routeFromApi
    ? lobbyBuildingIdToRouteSegment(routeFromApi)
    : fallbackBuildingId;
  navigate(`/game/${segment}`);
}

/** 底栏 PLAY：`GET /api/games/quick-play` 后按入口字段进房 */
export async function enterQuickPlay(navigate: NavigateFunction): Promise<void> {
  const game = await fetchQuickPlay();
  if (!game?.gameId && !game?.entryParam) {
    throw new Error("quick play empty");
  }
  const building = apiGameIdToLobbyBuildingId(game.gameId) ?? "cg";
  enterGameFromListItem(navigate, game, building);
}

export function enterLobbyBuilding(
  navigate: NavigateFunction,
  buildingId: LobbyMainBuildingId,
  games: readonly GameListRespVO[] | null | undefined,
): void {
  const match = findGameForBuilding(buildingId, games);
  if (match) {
    enterGameFromListItem(navigate, match, buildingId);
    return;
  }
  navigate(`/game/${lobbyBuildingIdToRouteSegment(buildingId)}`);
}