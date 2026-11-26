import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface UserInfo {
  username: string;
  token: string;
  nickName?: string;
  balance?: number;
  avatar?: string;
  userLevel?: number;
  /** 登录请求里的平台 ID，活动列表 `pId` 用 */
  pid?: string;
}

interface UserState {
  userInfo: UserInfo;
  setUser: (info: Partial<UserInfo>) => void;
  logout: () => void;
}

const initialUserInfo: UserInfo = { username: "", token: "" };

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      userInfo: initialUserInfo,
      setUser: (info) =>
        set((s) => ({ userInfo: { ...s.userInfo, ...info } })),
      logout: () => set({ userInfo: initialUserInfo }),
    }),
    { name: "perya-user" },
  ),
);
