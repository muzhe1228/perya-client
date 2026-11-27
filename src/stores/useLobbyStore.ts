import { create } from "zustand";
import {
  LOBBY_MAIN_BUILDING_ACTIVITY_DEFAULT,
  type LobbyMainBuildingActivityState,
  type LobbyMainBuildingId,
} from "@/components/lobby/LobbyMainPerya/constants.ts";
import { LOBBY_JP_PREVIEW_AMOUNT } from "@/data/lobbyData";
import type { GameListRespVO } from "@/types/playerApi";
import { quantMoney } from "@/utils/format";

interface LobbyState {
  bannerIndex: number;
  noticeModalOpen: boolean;
  /** 地图 JP 奖池；接口未返回前为占位预览值 */
  jackpotAmount: number;
  jackpotUpdatedAt: number | null;
  /** 四建筑活动 Spine 态（粉 PP / 黄 HT / 蓝 DB / 绿 CG） */
  buildingActivity: Record<LobbyMainBuildingId, LobbyMainBuildingActivityState>;
  /** 进厅逐个 up 序列是否进行中 */
  buildingIntroSeqActive: boolean;
  buildingIntroSeqIndex: number;
  /** `games/list`；null = 未拉取或失败，建筑点击回退 mock 路由 */
  gamesList: GameListRespVO[] | null;
  /** 公告条文；null = 未拉到，跑马灯用本地默认文案 */
  announceMarquee: string | null;
  /** 第一条公告，点公告条才打开 */
  announceNotice: { title: string; body: string } | null;
  announceModalOpen: boolean;
  /** 轻提示；自增 id 用来在文案相同时也能重新计时 */
  lightTip: { id: number; message: string } | null;
  setGamesList: (list: GameListRespVO[] | null) => void;
  setAnnounceMarquee: (text: string | null) => void;
  setAnnounceNotice: (notice: { title: string; body: string } | null) => void;
  setAnnounceModalOpen: (open: boolean) => void;
  showLightTip: (message: string) => void;
  clearLightTip: () => void;
  setBannerIndex: (index: number) => void;
  setNoticeModalOpen: (open: boolean) => void;
  setBuildingActivity: (id: LobbyMainBuildingId, state: LobbyMainBuildingActivityState) => void;
  /** 轮询 / 推送写入；仅当金额变化时更新，便于 MainNum 滚字 */
  setJackpotAmount: (amount: number, updatedAt?: number) => void;
  /** 推送层便捷入口（金额字符串或 number） */
  patchLobbyJackpotFromServer: (amount: string | number, updatedAt?: number) => void;
}

export const useLobbyStore = create<LobbyState>((set, get) => ({
  bannerIndex: 0,
  noticeModalOpen: false,
  jackpotAmount: LOBBY_JP_PREVIEW_AMOUNT,
  jackpotUpdatedAt: null,
  buildingActivity: { ...LOBBY_MAIN_BUILDING_ACTIVITY_DEFAULT },
  buildingIntroSeqActive: false,
  buildingIntroSeqIndex: 0,
  gamesList: null,
  announceMarquee: null,
  announceNotice: null,
  announceModalOpen: false,
  lightTip: null,
  setGamesList: (gamesList) => set({ gamesList }),
  setAnnounceMarquee: (announceMarquee) => set({ announceMarquee }),
  setAnnounceNotice: (announceNotice) => set({ announceNotice }),
  setAnnounceModalOpen: (announceModalOpen) => set({ announceModalOpen }),
  showLightTip: (message) => {
    const text = message.trim();
    if (!text) return;
    set((prev) => ({ lightTip: { id: (prev.lightTip?.id ?? 0) + 1, message: text } }));
  },
  clearLightTip: () => set({ lightTip: null }),
  setBannerIndex: (bannerIndex) => set({ bannerIndex }),
  setNoticeModalOpen: (noticeModalOpen) => set({ noticeModalOpen }),
  setBuildingActivity: (id, state) =>
    set((prev) => ({
      buildingActivity: { ...prev.buildingActivity, [id]: state },
    })),
  setJackpotAmount: (amount, updatedAt) => {
    if (!Number.isFinite(amount)) return;
    if (get().jackpotAmount === amount) {
      if (updatedAt != null) set({ jackpotUpdatedAt: updatedAt });
      return;
    }
    set({
      jackpotAmount: amount,
      jackpotUpdatedAt: updatedAt ?? Date.now(),
    });
  },
  patchLobbyJackpotFromServer: (raw, updatedAt) => {
    get().setJackpotAmount(quantMoney(raw), updatedAt);
  },
}));