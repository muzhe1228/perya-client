import {
  MOCK_ACTIVITY_ENTRANCE,
  MOCK_ACTIVITY_LIST,
  MOCK_ADVERT_LIST,
  MOCK_ANNOUNCE_DETAILS,
  MOCK_ANNOUNCE_LIST,
  MOCK_GAMES_LIST,
  MOCK_QUICK_PLAY,
  MOCK_USER_BALANCE,
  MOCK_USER_DETAILS,
  MOCK_USER_LOGIN,
} from "@/mocks/player-api/data";
import type {
  CmsActivityEntranceRespVO,
  CmsActivityListRespVO,
  CmsAdvertListRespVO,
  CmsAdvertPosition,
  CmsAnnounceDetailRespVO,
  CmsAnnounceListRespVO,
  GameListRespVO,
  QuickPlayRespVO,
  UserBalanceRespVO,
  UserDetailsRespVO,
  UserLoginReqVO,
  UserLoginRespVO,
} from "@/types/playerApi";

/** `VITE_PLAYER_API_MOCK=1` 时玩家端 10 个接口走 `src/mocks/player-api` */
export function isPlayerApiMockEnabled(): boolean {
  const flag = import.meta.env.VITE_PLAYER_API_MOCK;
  return flag === "1" || flag === "true";
}

function fulfill<T>(data: T, signal?: AbortSignal): Promise<T> {
  if (signal?.aborted) {
    return Promise.reject(new DOMException("Aborted", "AbortError"));
  }
  return Promise.resolve(data);
}

export function mockLoginUser(body: UserLoginReqVO, signal?: AbortSignal): Promise<UserLoginRespVO> {
  const base = MOCK_USER_LOGIN.data;
  return fulfill(
    {
      ...base,
      playerName: body.playerName?.trim() || base.playerName,
      nickName: body.nickName?.trim() || base.nickName,
      avatar: body.avatar?.trim() || base.avatar,
      userLevel: body.userLevel ?? base.userLevel,
      lang: body.lang?.trim() || base.lang,
    },
    signal,
  );
}

export function mockUserDetails(signal?: AbortSignal): Promise<UserDetailsRespVO> {
  return fulfill(MOCK_USER_DETAILS.data, signal);
}

export function mockUserBalance(signal?: AbortSignal): Promise<UserBalanceRespVO> {
  return fulfill(MOCK_USER_BALANCE.data, signal);
}

export function mockGamesList(signal?: AbortSignal): Promise<GameListRespVO[]> {
  return fulfill(MOCK_GAMES_LIST.data, signal);
}

export function mockQuickPlay(signal?: AbortSignal): Promise<QuickPlayRespVO> {
  return fulfill(MOCK_QUICK_PLAY.data, signal);
}

export function mockAnnounceList(signal?: AbortSignal): Promise<CmsAnnounceListRespVO[]> {
  return fulfill(MOCK_ANNOUNCE_LIST.data, signal);
}

export function mockAnnounceDetail(id: number, signal?: AbortSignal): Promise<CmsAnnounceDetailRespVO> {
  const hit = MOCK_ANNOUNCE_DETAILS[id] ?? MOCK_ANNOUNCE_DETAILS[1];
  return fulfill(hit.data, signal);
}

export function mockAdvertList(
  position: CmsAdvertPosition,
  signal?: AbortSignal,
): Promise<CmsAdvertListRespVO[]> {
  return fulfill(MOCK_ADVERT_LIST[position].data, signal);
}

export function mockActivityList(signal?: AbortSignal): Promise<CmsActivityListRespVO[]> {
  return fulfill(MOCK_ACTIVITY_LIST.data, signal);
}

export function mockActivityEntrance(signal?: AbortSignal): Promise<CmsActivityEntranceRespVO> {
  return fulfill(MOCK_ACTIVITY_ENTRANCE.data, signal);
}
