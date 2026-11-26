/** 玩家端模型，字段以 `docs/API.md` 为准 */

export interface UserLoginReqVO {
  playerName?: string;
  nickName?: string;
  avatar?: string;
  userLevel?: number;
  profileBadge?: string;
  pid?: string;
  channelId?: string;
  gameId?: string;
  lang?: string;
  accessToken?: string;
}

export interface UserLoginRespVO {
  playerName?: string;
  nickName?: string;
  avatar?: string;
  userLevel?: number;
  lang?: string;
  balance?: number;
  ip?: string;
  token?: string;
}

export interface UserDetailsRespVO {
  userId?: string;
  nickName?: string;
  playerName?: string;
  avatar?: string;
  userLevel?: number;
  balance?: number;
}

export interface UserBalanceRespVO {
  userId?: string;
  balance?: number;
}

/** 大厅游戏列表 / 快捷开局 */
export interface GameListRespVO {
  gameId?: string;
  gameName?: string;
  mediaType?: number;
  mediaUrl?: string;
  coverUrl?: string;
  maxOddsLabel?: string;
  entryType?: number;
  jumpMethod?: number;
  entryParam?: string;
}

export type QuickPlayRespVO = GameListRespVO;

export interface CmsAnnounceListRespVO {
  id?: number;
  title?: string;
}

export interface CmsAnnounceDetailRespVO {
  id?: number;
  title?: string;
  content?: string;
}

/** 广告展示位置：1 轮播 2 Jackpot 3 活动中心 */
export type CmsAdvertPosition = 1 | 2 | 3;

export interface CmsAdvertListRespVO {
  id?: number;
  title?: string;
  mediaType?: number;
  mediaUrl?: string;
  coverUrl?: string;
  clickAction?: number;
  jumpUrl?: string;
  jumpType?: number;
  jumpMethod?: number;
  jumpParam?: string;
  detailMediaType?: number;
  detailMediaUrl?: string;
  detailCoverUrl?: string;
}

export interface CmsActivityDetailsDTO {
  gameType?: string;
  campaignId?: string;
  dispatchStopped?: boolean;
  gameIds?: string[];
  tableCodes?: string[];
}

export interface CmsActivityListRespVO {
  activityType?: string;
  activityId?: string;
  name?: string;
  startTime?: string;
  endTime?: string;
  imageUrl?: string | null;
  details?: CmsActivityDetailsDTO;
}

export interface CmsActivityEntranceRespVO {
  enabled?: boolean;
}