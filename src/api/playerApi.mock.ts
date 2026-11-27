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

const ENGLISH_NICKS = [
  "Alex",
  "Jordan",
  "Mia",
  "Leo",
  "Emma",
  "Noah",
  "Luna",
  "Oscar",
  "Ruby",
  "Ethan",
  "Chloe",
  "Ryan",
  "Sofia",
  "Jake",
  "Ava",
  "Mason",
  "Lily",
  "Owen",
  "Nora",
  "Caleb",
];

/** 本次打开页面固定一组，刷新才会再随机。login / details / balance 共用。 */
const sessionNick = ENGLISH_NICKS[Math.floor(Math.random() * ENGLISH_NICKS.length)];
const sessionBalance = Math.round((800 + Math.random() * 49200) * 100) / 100;

function fulfill<T>(label: string, data: T, signal?: AbortSignal): Promise<T> {
  if (signal?.aborted) {
    return Promise.reject(new DOMException("Aborted", "AbortError"));
  }
  if (import.meta.env.DEV) {
    console.groupCollapsed(`[mock] ${label}`);
    console.log(data);
    console.groupEnd();
  }
  return Promise.resolve(data);
}

export function mockLoginUser(body: UserLoginReqVO, signal?: AbortSignal): Promise<UserLoginRespVO> {
  const base = MOCK_USER_LOGIN.data;
  return fulfill(
    "POST /api/user/login",
    {
      ...base,
      playerName: body.playerName?.trim() || sessionNick.toLowerCase(),
      nickName: body.nickName?.trim() || sessionNick,
      balance: sessionBalance,
      avatar: body.avatar?.trim() || base.avatar,
      userLevel: body.userLevel ?? base.userLevel,
      lang: body.lang?.trim() || base.lang,
    },
    signal,
  );
}

export function mockUserDetails(signal?: AbortSignal): Promise<UserDetailsRespVO> {
  const base = MOCK_USER_DETAILS.data;
  return fulfill(
    "POST /api/user/details",
    {
      ...base,
      playerName: sessionNick.toLowerCase(),
      nickName: sessionNick,
      balance: sessionBalance,
    },
    signal,
  );
}

export function mockUserBalance(signal?: AbortSignal): Promise<UserBalanceRespVO> {
  return fulfill(
    "POST /api/user/balance",
    { ...MOCK_USER_BALANCE.data, balance: sessionBalance },
    signal,
  );
}

export function mockGamesList(signal?: AbortSignal): Promise<GameListRespVO[]> {
  return fulfill("GET /api/games/list", MOCK_GAMES_LIST.data, signal);
}

export function mockQuickPlay(signal?: AbortSignal): Promise<QuickPlayRespVO> {
  return fulfill("GET /api/games/quick-play", MOCK_QUICK_PLAY.data, signal);
}

export function mockAnnounceList(signal?: AbortSignal): Promise<CmsAnnounceListRespVO[]> {
  return fulfill("GET /api/cms/announce/list", MOCK_ANNOUNCE_LIST.data, signal);
}

export function mockAnnounceDetail(id: number, signal?: AbortSignal): Promise<CmsAnnounceDetailRespVO> {
  const hit = MOCK_ANNOUNCE_DETAILS[id] ?? MOCK_ANNOUNCE_DETAILS[1];
  return fulfill(`GET /api/cms/announce/get?id=${id}`, hit.data, signal);
}

export function mockAdvertList(
  position: CmsAdvertPosition,
  signal?: AbortSignal,
): Promise<CmsAdvertListRespVO[]> {
  return fulfill(`GET /api/cms/advert/list?position=${position}`, MOCK_ADVERT_LIST[position].data, signal);
}

export function mockActivityList(signal?: AbortSignal): Promise<CmsActivityListRespVO[]> {
  return fulfill("GET /api/cms/activity/list", MOCK_ACTIVITY_LIST.data, signal);
}

export function mockActivityEntrance(signal?: AbortSignal): Promise<CmsActivityEntranceRespVO> {
  return fulfill("GET /api/cms/activity/entrance", MOCK_ACTIVITY_ENTRANCE.data, signal);
}
