import type { CmsAdvertListRespVO } from "@/types/playerApi";

/** 广告位上要播的媒资。视频没有地址时退回封面图。 */
export function cmsAdvertVisual(
  ad: CmsAdvertListRespVO,
): { kind: "image" | "video"; src: string } | null {
  const media = ad.mediaUrl?.trim() || "";
  const cover = ad.coverUrl?.trim() || "";
  if (ad.mediaType === 2) {
    if (media) return { kind: "video", src: media };
    if (cover) return { kind: "image", src: cover };
    return null;
  }
  const src = media || cover;
  if (!src) return null;
  return { kind: "image", src };
}
