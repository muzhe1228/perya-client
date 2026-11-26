/**
 * HTTP 与后续按域拆分的 API 模块统一由此导出。
 */
export {
  CMS_ACTIVITY_ENTRANCE_PATH,
  CMS_ACTIVITY_LIST_PATH,
  CMS_ADVERT_LIST_PATH,
  CMS_ANNOUNCE_GET_PATH,
  CMS_ANNOUNCE_LIST_PATH,
  fetchActivityEntrance,
  fetchActivityList,
  fetchAdvertList,
  fetchAnnounceDetail,
  fetchAnnounceList,
} from "./cms";
export {
  GAMES_LIST_PATH,
  GAMES_QUICK_PLAY_PATH,
  fetchGamesList,
  fetchQuickPlay,
} from "./games";
export {
  fetchLobbyJackpot,
  LOBBY_JACKPOT_PATH,
  type LobbyJackpotDto,
} from "./lobby";
export { fetchSubLobbyPage, SUB_LOBBY_PAGE_PATH } from "./subLobby";
export {
  USER_BALANCE_PATH,
  USER_DETAILS_PATH,
  USER_LOGIN_PATH,
  fetchUserBalance,
  fetchUserDetails,
  loginUser,
} from "./user";
export {
  API_PREFIX,
  ApiError,
  bindDelete,
  bindGet,
  bindPost,
  bindPut,
  createHttp,
  deleteReq,
  getReq,
  http,
  postReq,
  putReq,
} from "./http";
