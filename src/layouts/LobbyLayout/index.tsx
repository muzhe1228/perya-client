import activityBackIcon from "@/assets/images/avtivity/btn-back.png";
import lobbyMainBg from "@/assets/images/main-bg.jpg";
import playMapBg from "@/assets/images/play-map.png";
import lobbySubBg from "@/assets/images/sub-bg.jpg";
import { LobbyBottomBar } from "@/components/lobby/LobbyBottomBar";
import { LobbyHeader } from "@/components/lobby/LobbyHeader";
import { LobbyLightTip } from "@/components/lobby/LobbyLightTip";
import { LobbySystemNotice } from "@/components/lobby/LobbySystemNotice";
import { getSubLobbyAssets } from "@/config/subLobbyAssets";
import { LobbyTempLoginModal } from "@/components/lobby/LobbyTempLoginModal";
import { useLobbyAnnounce } from "@/hooks/useLobbyAnnounce";
import { LOBBY_NOTICE } from "@/data/lobbyData";
import { isGamesListApiEnabled } from "@/hooks/useLobbyGamesList";
import { useLobbyJackpotSync } from "@/hooks/useLobbyJackpotSync";
import { useLobbyUserSync } from "@/hooks/useLobbyUserSync";
import { isTempLoginEnabled } from "@/hooks/usePlayerSession";
import { useLobbyStore } from "@/stores/useLobbyStore";
import { useUserStore } from "@/stores/useUserStore";
import { showApiTip } from "@/feedback/lobbyFeedback";
import { enterQuickPlay } from "@/utils/gameEntry";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { useRef, useState } from "react";
import "./index.scss";

function isLobbyMapRoute(pathname: string) {
  return pathname === "/" || pathname === "";
}

function isLobbyActivityRoute(pathname: string) {
  return pathname === "/activity" || pathname.endsWith("/activity");
}

function isLobbySubGameRoute(pathname: string) {
  return /\/game\/[^/]+$/.test(pathname);
}

/** 大厅壳：Header + 内容 + BottomBar */
export function LobbyLayout() {
  useLobbyJackpotSync();
  useLobbyUserSync();

  const userInfo = useUserStore((s) => s.userInfo);
  const [loginDismissed, setLoginDismissed] = useState(false);

  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isMap = isLobbyMapRoute(pathname);
  const isActivity = isLobbyActivityRoute(pathname);
  const isSubGame = isLobbySubGameRoute(pathname);
  const isSubPage = isActivity || isSubGame;

  const noticeModalOpen = useLobbyStore((s) => s.noticeModalOpen);
  const setNoticeModalOpen = useLobbyStore((s) => s.setNoticeModalOpen);
  const announceNotice = useLobbyStore((s) => s.announceNotice);
  const announceModalOpen = useLobbyStore((s) => s.announceModalOpen);
  const setAnnounceModalOpen = useLobbyStore((s) => s.setAnnounceModalOpen);
  const quickPlayLock = useRef(false);

  useLobbyAnnounce();

  const onPlay = () => {
    if (!isGamesListApiEnabled()) {
      useLobbyStore.getState().showLightTip("PLAY · 功能占位");
      return;
    }
    if (quickPlayLock.current) return;
    quickPlayLock.current = true;
    enterQuickPlay(navigate)
      .catch((err) => {
        showApiTip(err, "Couldn't start the game");
      })
      .finally(() => {
        quickPlayLock.current = false;
      });
  };

  return (
    <div
      className={`lobby-page page-wrapper${
        isMap
          ? " lobby-page--map"
          : isSubPage
            ? " lobby-page--sub lobby-page--no-bottom"
            : " lobby-page--inner"
      }`}
    >
      {isMap ? (
        <>
          <img className="lobby-page__map-bg" src={lobbyMainBg} alt="" draggable={false} aria-hidden />
          <img className="playMapBg" src={playMapBg} alt="" draggable={false} aria-hidden />
        </>
      ) : null}
      {isSubPage ? (
        <img className="lobby-page__sub-bg" src={lobbySubBg} alt="" draggable={false} aria-hidden />
      ) : null}

      <LobbyHeader
        className={isSubPage ? "lobby-header--activity-back" : undefined}
        backIcon={isSubPage ? activityBackIcon : undefined}
        settingsIcon={isSubGame ? getSubLobbyAssets(pathname.split("/").pop() ?? "")?.settings : undefined}
        displayName={userInfo.nickName || userInfo.username || (userInfo.token ? "Player" : "未登录")}
        userLevel={userInfo.userLevel}
        avatarUrl={userInfo.avatar}
        balance={userInfo.balance ?? 0}
        onSettings={() => useLobbyStore.getState().showLightTip("设置 · 功能占位")}
        onHome={() => (isMap ? useLobbyStore.getState().showLightTip("返回 · 功能占位") : navigate("/"))}
        onAddBalance={() => useLobbyStore.getState().showLightTip("充值 · 功能占位")}
      />

      <main className="lobby-page__main">
        <Outlet />
      </main>

      {isSubPage ? null : (
        <LobbyBottomBar
          onActivity={() => navigate("/activity")}
          onPlay={onPlay}
          onMission={() => useLobbyStore.getState().showLightTip("Mission · 功能占位")}
        />
      )}

      <LobbySystemNotice
        open={noticeModalOpen}
        elevated
        headline="Failed To Load Lobby Content"
        body="Please check your internet connection and try again."
        mascot
        onClose={() => setNoticeModalOpen(false)}
        onRetry={() => window.location.reload()}
      />

      <LobbySystemNotice
        open={announceModalOpen && !noticeModalOpen}
        headline={announceNotice?.title || "Notice"}
        body={announceNotice?.body || LOBBY_NOTICE}
        onClose={() => setAnnounceModalOpen(false)}
      />

      <LobbyLightTip />

      <LobbyTempLoginModal
        open={isTempLoginEnabled() && !userInfo.token && !loginDismissed}
        onDismiss={() => setLoginDismissed(true)}
        onSuccess={() => setLoginDismissed(true)}
      />
    </div>
  );
}