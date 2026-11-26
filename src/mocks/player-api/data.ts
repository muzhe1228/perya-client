import actCg from "@/assets/images/avtivity/act-cg.png";
import actDb from "@/assets/images/avtivity/act-db.png";
import actPp from "@/assets/images/avtivity/act-pp.png";
import avatarImg from "@/assets/images/avatar.png";
import bannerImg from "@/assets/images/banner.png";
import cgVideo from "@/assets/video/cg.mp4";
import dbVideo from "@/assets/video/db.mp4";
import htVideo from "@/assets/video/ht.mp4";
import ppVideo from "@/assets/video/pp.mp4";
import { LOBBY_NOTICE } from "@/data/lobbyData";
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
  UserLoginRespVO,
} from "@/types/playerApi";

/** 与文档 `ResponseVO` 一致：`code` / `msg` / `data` */
export interface PlayerApiMockEnvelope<T> {
  code: string;
  msg: string;
  data: T;
}

function ok<T>(data: T): PlayerApiMockEnvelope<T> {
  return { code: "0000", msg: "", data };
}

/** POST /api/user/login → UserLoginRespVO */
export const MOCK_USER_LOGIN: PlayerApiMockEnvelope<UserLoginRespVO> = ok({
  playerName: "player",
  nickName: "Player",
  avatar: avatarImg,
  userLevel: 1,
  lang: "zh-CN",
  balance: 12880.5,
  ip: "127.0.0.1",
  token: "mock-player-token",
});

/** POST /api/user/details → UserDetailsRespVO */
export const MOCK_USER_DETAILS: PlayerApiMockEnvelope<UserDetailsRespVO> = ok({
  userId: "u_1001",
  nickName: "Player",
  playerName: "player",
  avatar: avatarImg,
  userLevel: 1,
  balance: 12880.5,
});

/** POST /api/user/balance → UserBalanceRespVO */
export const MOCK_USER_BALANCE: PlayerApiMockEnvelope<UserBalanceRespVO> = ok({
  userId: "u_1001",
  balance: 12880.5,
});

const colorGame: GameListRespVO = {
  gameId: "color-game",
  gameName: "Color Game",
  mediaType: 2,
  mediaUrl: cgVideo,
  coverUrl: actCg,
  maxOddsLabel: "100X",
  entryType: 1,
  jumpMethod: 1,
  entryParam: "/game/cg",
};

const dropBall: GameListRespVO = {
  gameId: "drop-ball",
  gameName: "Drop Ball",
  mediaType: 2,
  mediaUrl: dbVideo,
  coverUrl: actDb,
  maxOddsLabel: "500X",
  entryType: 1,
  jumpMethod: 1,
  entryParam: "/game/db",
};

const hantak: GameListRespVO = {
  gameId: "hantak",
  gameName: "Hantak",
  mediaType: 2,
  mediaUrl: htVideo,
  coverUrl: actCg,
  maxOddsLabel: "200X",
  entryType: 1,
  jumpMethod: 1,
  entryParam: "/game/ht",
};

const pulaPuti: GameListRespVO = {
  gameId: "pula-puti",
  gameName: "Pula Puti",
  mediaType: 2,
  mediaUrl: ppVideo,
  coverUrl: actPp,
  maxOddsLabel: "100X",
  entryType: 1,
  jumpMethod: 1,
  entryParam: "/game/pp",
};

/** GET /api/games/list → GameListRespVO[] */
export const MOCK_GAMES_LIST: PlayerApiMockEnvelope<GameListRespVO[]> = ok([
  colorGame,
  dropBall,
  hantak,
  pulaPuti,
]);

/** GET /api/games/quick-play → QuickPlayRespVO */
export const MOCK_QUICK_PLAY: PlayerApiMockEnvelope<QuickPlayRespVO> = ok({ ...colorGame });

/** GET /api/cms/announce/list → CmsAnnounceListRespVO[] */
export const MOCK_ANNOUNCE_LIST: PlayerApiMockEnvelope<CmsAnnounceListRespVO[]> = ok([
  { id: 1, title: "Welcome to Perya Lobby" },
  { id: 2, title: "Welcome Bonus" },
]);

/** GET /api/cms/announce/get → CmsAnnounceDetailRespVO */
export const MOCK_ANNOUNCE_DETAILS: Record<number, PlayerApiMockEnvelope<CmsAnnounceDetailRespVO>> = {
  1: ok({
    id: 1,
    title: "Welcome to Perya Lobby",
    content: LOBBY_NOTICE,
  }),
  2: ok({
    id: 2,
    title: "Welcome Bonus",
    content: "Welcome to Perya Lobby! Get 100% Welcome Bonus!",
  }),
};

/** GET /api/cms/advert/list → CmsAdvertListRespVO[]，key 为 position */
export const MOCK_ADVERT_LIST: Record<CmsAdvertPosition, PlayerApiMockEnvelope<CmsAdvertListRespVO[]>> = {
  1: ok([
    {
      id: 11,
      title: "Julia Barretto Promo",
      mediaType: 1,
      mediaUrl: bannerImg,
      coverUrl: bannerImg,
      clickAction: 1,
      jumpUrl: "/activity",
      jumpType: 1,
      jumpMethod: 1,
      jumpParam: "/activity",
      detailMediaType: 1,
      detailMediaUrl: bannerImg,
      detailCoverUrl: bannerImg,
    },
    {
      id: 12,
      title: "Color Game",
      mediaType: 1,
      mediaUrl: actCg,
      coverUrl: actCg,
      clickAction: 3,
      jumpUrl: "",
      jumpType: 1,
      jumpMethod: 1,
      jumpParam: "",
      detailMediaType: 1,
      detailMediaUrl: actCg,
      detailCoverUrl: actCg,
    },
  ]),
  2: ok([
    {
      id: 21,
      title: "Jackpot",
      clickAction: 1,
      jumpUrl: "/game/cg",
      jumpType: 1,
      jumpMethod: 1,
      jumpParam: "/game/cg",
    },
  ]),
  3: ok([
    {
      id: 31,
      title: "Color Game",
      mediaType: 1,
      mediaUrl: actCg,
      coverUrl: actCg,
      clickAction: 1,
      jumpUrl: "/game/cg",
      jumpType: 1,
      jumpMethod: 1,
      jumpParam: "/game/cg",
    },
    {
      id: 32,
      title: "Drop Ball",
      mediaType: 1,
      mediaUrl: actDb,
      coverUrl: actDb,
      clickAction: 1,
      jumpUrl: "/game/db",
      jumpType: 1,
      jumpMethod: 1,
      jumpParam: "/game/db",
    },
    {
      id: 33,
      title: "Pula Puti",
      mediaType: 1,
      mediaUrl: actPp,
      coverUrl: actPp,
      clickAction: 1,
      jumpUrl: "/game/pp",
      jumpType: 1,
      jumpMethod: 1,
      jumpParam: "/game/pp",
    },
  ]),
};

/** GET /api/cms/activity/list → CmsActivityListRespVO[] */
const ACTIVITY_START = "2026-12-10T00:00:00+08:00";
const ACTIVITY_END = "2027-03-21T23:59:59+08:00";

/** 与活动页 6 张卡片同一套 id / 主图。按钮态由页面按 activityId 对上本地卡片。 */
export const MOCK_ACTIVITY_LIST: PlayerApiMockEnvelope<CmsActivityListRespVO[]> = ok([
  {
    activityType: "COLOR_WAR",
    activityId: "db-drop-ball",
    name: "Drop Ball",
    startTime: ACTIVITY_START,
    endTime: ACTIVITY_END,
    imageUrl: actDb,
    details: { gameType: "drop-ball", gameIds: ["drop-ball"], tableCodes: ["DB-L1"] },
  },
  {
    activityType: "COLOR_WAR",
    activityId: "cg-color-game",
    name: "Color Game",
    startTime: ACTIVITY_START,
    endTime: ACTIVITY_END,
    imageUrl: actCg,
    details: {
      gameType: "color-game",
      dispatchStopped: true,
      gameIds: ["color-game"],
      tableCodes: ["CG-L1"],
    },
  },
  {
    activityType: "COLOR_WAR",
    activityId: "pp-pula-puti",
    name: "Pula Puti",
    startTime: ACTIVITY_START,
    endTime: ACTIVITY_END,
    imageUrl: actPp,
    details: { gameType: "pula-puti", gameIds: ["pula-puti"], tableCodes: ["PP-L1"] },
  },
  {
    activityType: "FREE_PLAY",
    activityId: "db-drop-ball-free",
    name: "Drop Ball",
    startTime: ACTIVITY_START,
    endTime: ACTIVITY_END,
    imageUrl: actDb,
    details: {
      gameType: "drop-ball",
      campaignId: "cmp-free-play",
      dispatchStopped: false,
      gameIds: ["drop-ball"],
      tableCodes: ["DB-L1"],
    },
  },
  {
    activityType: "COLOR_WAR",
    activityId: "ht-hantak-play",
    name: "Hantak",
    startTime: ACTIVITY_START,
    endTime: ACTIVITY_END,
    imageUrl: actCg,
    details: { gameType: "hantak", gameIds: ["hantak"], tableCodes: ["HT-L1"] },
  },
  {
    activityType: "COLOR_WAR",
    activityId: "ht-hantak-ended",
    name: "Hantak",
    startTime: "2026-01-01T00:00:00+08:00",
    endTime: "2026-06-01T00:00:00+08:00",
    imageUrl: actDb,
    details: { gameType: "hantak", gameIds: ["hantak"], tableCodes: ["HT-L2"] },
  },
]);

/** GET /api/cms/activity/entrance → CmsActivityEntranceRespVO */
export const MOCK_ACTIVITY_ENTRANCE: PlayerApiMockEnvelope<CmsActivityEntranceRespVO> = ok({
  enabled: true,
});
