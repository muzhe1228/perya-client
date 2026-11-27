import cgPage from "@/mocks/sub-lobby/cg.json";
import {
  isSubLobbyGameId,
  type SubLobbyGameId,
} from "@/config/subLobbyAssets";
import type { SubLobbyPageDto, SubLobbyRoomDto } from "@/types/subLobby";
import type { LobbyMainBuildingId } from "@/components/lobby/LobbyMainPerya/constants.ts";
import { findGameForBuilding } from "@/utils/gameEntry";
import { showApiTip } from "@/feedback/lobbyFeedback";
import { useLobbyStore } from "@/stores/useLobbyStore";
import { fetchGamesList } from "./games";
import { getReq } from "./http";

/**
 * 文档没有二级房间接口。页头用 `GET /api/games/list` 的 gameName / maxOddsLabel。
 * 房间人数、奖池、Live / Egame、维护仍用 `src/mocks/sub-lobby/cg.json`。
 */
export const SUB_LOBBY_PAGE_PATH = (gameId: string) => `/api/perya/lobby/game/${gameId}`;

const GAME_TITLES: Record<SubLobbyGameId, string> = {
  cg: "Color Game",
  db: "Drop Ball",
  ht: "Hantak",
  pp: "Pula Puti",
  mk: "Makhorka",
  ts: "Tetris",
};

function withMaxOdds(tags: string[], label?: string): string[] {
  const odds = label?.trim();
  if (!odds) return tags;
  const text = /up to/i.test(odds) ? odds : `UP TO ${odds}`;
  let replaced = false;
  const next = tags.map((tag) => {
    if (!replaced && /x/i.test(tag)) {
      replaced = true;
      return text;
    }
    return tag;
  });
  return replaced ? next : [...next, text];
}

function mockPageFor(gameId: SubLobbyGameId): SubLobbyPageDto {
  const base = cgPage as SubLobbyPageDto;
  const title = GAME_TITLES[gameId];
  return {
    gameId,
    title,
    tips: `Welcome to ${title}!!`,
    rooms: base.rooms.map((room) => ({
      ...room,
      id: gameId === "cg" ? room.id : `${gameId}-${room.id}`,
    })),
  };
}

function applyGameList(
  page: SubLobbyPageDto,
  gameId: SubLobbyGameId,
  games: Awaited<ReturnType<typeof fetchGamesList>>,
): SubLobbyPageDto {
  const building: LobbyMainBuildingId | null =
    gameId === "cg" || gameId === "db" || gameId === "ht" || gameId === "pp" ? gameId : null;
  const game = building ? findGameForBuilding(building, games) : null;
  if (!game) return page;
  const title = game.gameName?.trim() || page.title;
  return {
    ...page,
    title,
    tips: `Welcome to ${title}!!`,
    rooms: page.rooms.map((room: SubLobbyRoomDto) => ({
      ...room,
      tags: withMaxOdds(room.tags, game.maxOddsLabel),
    })),
  };
}

/** 二级大厅页数据：mock 读 JSON；上线后同一函数走 HTTP */
export async function fetchSubLobbyPage(
  gameId: string,
  signal?: AbortSignal,
): Promise<SubLobbyPageDto | null> {
  if (!isSubLobbyGameId(gameId)) return Promise.resolve(null);

  if (import.meta.env.VITE_SUB_LOBBY_API === "1") {
    return getReq<SubLobbyPageDto>(SUB_LOBBY_PAGE_PATH(gameId), { signal });
  }

  if (signal?.aborted) {
    return Promise.reject(new DOMException("Aborted", "AbortError"));
  }
  const page = mockPageFor(gameId);
  const cachedGames = useLobbyStore.getState().gamesList;
  if (cachedGames?.length) {
    return applyGameList(page, gameId, cachedGames);
  }
  try {
    const games = await fetchGamesList(signal);
    if (signal?.aborted) {
      return Promise.reject(new DOMException("Aborted", "AbortError"));
    }
    return applyGameList(page, gameId, games ?? []);
  } catch (err) {
    if (signal?.aborted || (err instanceof DOMException && err.name === "AbortError")) {
      return Promise.reject(err);
    }
    showApiTip(err, "Couldn't load game info");
    return page;
  }
}