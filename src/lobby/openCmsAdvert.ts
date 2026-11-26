import { GAME_JUMP_POST_MESSAGE, GAME_JUMP_URL } from "@/utils/gameEntry";
import type { CmsAdvertListRespVO } from "@/types/playerApi";

/** AdvertClickAction：1 跳转 2 详情媒资 3 仅展示 */
const ADVERT_CLICK_JUMP = 1;
const ADVERT_CLICK_DETAIL = 2;

export function openCmsAdvert(ad: CmsAdvertListRespVO): void {
  const action = ad.clickAction ?? ADVERT_CLICK_JUMP;
  if (action === 3) return;

  if (action === ADVERT_CLICK_DETAIL) {
    const url = ad.detailMediaUrl?.trim() || ad.detailCoverUrl?.trim() || "";
    if (/^https?:\/\//i.test(url)) window.open(url, "_blank", "noopener,noreferrer");
    return;
  }

  const jumpUrl = ad.jumpUrl?.trim() ?? "";
  if (/^https?:\/\//i.test(jumpUrl)) {
    window.location.assign(jumpUrl);
    return;
  }

  const param = ad.jumpParam?.trim() || jumpUrl;
  if (!param) return;

  const method = ad.jumpMethod ?? GAME_JUMP_URL;
  if (method === GAME_JUMP_POST_MESSAGE) {
    const target = window.parent !== window ? window.parent : window;
    target.postMessage({ source: "perya-client", type: "advert-jump", jumpParam: param }, "*");
    return;
  }

  if (param.startsWith("/")) {
    window.location.assign(param);
  }
}
