import { getReq } from "./http";
import type { GameListRespVO, QuickPlayRespVO } from "@/types/playerApi";
import { isPlayerApiMockEnabled, mockGamesList, mockQuickPlay } from "./playerApi.mock";

export const GAMES_LIST_PATH = "/api/games/list";
export const GAMES_QUICK_PLAY_PATH = "/api/games/quick-play";

export function fetchGamesList(signal?: AbortSignal): Promise<GameListRespVO[]> {
  if (isPlayerApiMockEnabled()) return mockGamesList(signal);
  return getReq<GameListRespVO[]>(GAMES_LIST_PATH, { signal });
}

export function fetchQuickPlay(signal?: AbortSignal): Promise<QuickPlayRespVO> {
  if (isPlayerApiMockEnabled()) return mockQuickPlay(signal);
  return getReq<QuickPlayRespVO>(GAMES_QUICK_PLAY_PATH, { signal });
}