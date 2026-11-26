import type { LobbyMainBuildingId } from "@/components/lobby/LobbyMainPerya/constants.ts";

/**
 * 地图建筑 id ↔ 后端 `games/list` 的 `gameId` 别名。
 * 后端定稿后只改此表，避免全库搜字符串。
 */
export const LOBBY_BUILDING_API_GAME_IDS: Record<LobbyMainBuildingId, readonly string[]> = {
  cg: ["cg", "color-game", "colorgame", "color_game", "COLOR_GAME"],
  db: ["db", "drop-ball", "dropball", "drop_ball"],
  ht: ["ht", "hantak", "han-tak"],
  pp: ["pp", "pula-puti", "pulaputi", "pula_puti"],
};

function normalizeGameId(id: string): string {
  return id.trim().toLowerCase().replace(/\s+/g, "-");
}

export function apiGameIdToLobbyBuildingId(
  gameId: string | undefined,
): LobbyMainBuildingId | null {
  if (!gameId) return null;
  const norm = normalizeGameId(gameId);
  for (const [building, aliases] of Object.entries(LOBBY_BUILDING_API_GAME_IDS) as [
    LobbyMainBuildingId,
    readonly string[],
  ][]) {
    if (aliases.some((a) => normalizeGameId(a) === norm)) return building;
  }
  if (norm in LOBBY_BUILDING_API_GAME_IDS) {
    return norm as LobbyMainBuildingId;
  }
  return null;
}

export function lobbyBuildingIdToRouteSegment(buildingId: LobbyMainBuildingId): string {
  return buildingId;
}