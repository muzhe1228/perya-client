import { getReq } from "./http";
import {
  isPlayerApiMockEnabled,
  mockActivityEntrance,
  mockActivityList,
  mockAdvertList,
  mockAnnounceDetail,
  mockAnnounceList,
} from "./playerApi.mock";
import type {
  CmsActivityEntranceRespVO,
  CmsActivityListRespVO,
  CmsAdvertListRespVO,
  CmsAdvertPosition,
  CmsAnnounceDetailRespVO,
  CmsAnnounceListRespVO,
} from "@/types/playerApi";

export const CMS_ANNOUNCE_LIST_PATH = "/api/cms/announce/list";
export const CMS_ANNOUNCE_GET_PATH = "/api/cms/announce/get";
export const CMS_ADVERT_LIST_PATH = "/api/cms/advert/list";
export const CMS_ACTIVITY_LIST_PATH = "/api/cms/activity/list";
export const CMS_ACTIVITY_ENTRANCE_PATH = "/api/cms/activity/entrance";

export function fetchAnnounceList(signal?: AbortSignal): Promise<CmsAnnounceListRespVO[]> {
  if (isPlayerApiMockEnabled()) return mockAnnounceList(signal);
  return getReq<CmsAnnounceListRespVO[]>(CMS_ANNOUNCE_LIST_PATH, { signal });
}

export function fetchAnnounceDetail(
  id: number,
  signal?: AbortSignal,
): Promise<CmsAnnounceDetailRespVO> {
  if (isPlayerApiMockEnabled()) return mockAnnounceDetail(id, signal);
  return getReq<CmsAnnounceDetailRespVO>(CMS_ANNOUNCE_GET_PATH, {
    signal,
    params: { id },
  });
}

export function fetchAdvertList(
  position: CmsAdvertPosition,
  signal?: AbortSignal,
): Promise<CmsAdvertListRespVO[]> {
  if (isPlayerApiMockEnabled()) return mockAdvertList(position, signal);
  return getReq<CmsAdvertListRespVO[]>(CMS_ADVERT_LIST_PATH, {
    signal,
    params: { position },
  });
}

export function fetchActivityList(
  pId: string,
  signal?: AbortSignal,
): Promise<CmsActivityListRespVO[]> {
  if (isPlayerApiMockEnabled()) return mockActivityList(signal);
  return getReq<CmsActivityListRespVO[]>(CMS_ACTIVITY_LIST_PATH, {
    signal,
    params: { pId },
  });
}

export function fetchActivityEntrance(
  signal?: AbortSignal,
): Promise<CmsActivityEntranceRespVO> {
  if (isPlayerApiMockEnabled()) return mockActivityEntrance(signal);
  return getReq<CmsActivityEntranceRespVO>(CMS_ACTIVITY_ENTRANCE_PATH, { signal });
}