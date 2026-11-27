import { useEffect, useLayoutEffect } from "react";
import { LobbyBanner } from "@/components/lobby/LobbyBanner";
import { LobbyJackpot } from "@/components/lobby/LobbyJackpot";
import { LobbyBuildingActivityDevPanel } from "@/components/lobby/LobbyMainPerya/LobbyBuildingActivityDevPanel.tsx";
import { LobbyMainPerya } from "@/components/lobby/LobbyMainPerya";
import { LobbyTipsBar } from "@/components/lobby/LobbyTipsBar";
import { useLobbyGamesList } from "@/hooks/useLobbyGamesList";
import { attachLobbyBuildingDevTools, startLobbyBuildingIntro } from "@/lobby/buildingActivity.ts";
import { useLobbyStore } from "@/stores/useLobbyStore";
import "./index.scss";

export function LobbyMapPage() {
  useLobbyGamesList();
  const announceMarquee = useLobbyStore((s) => s.announceMarquee);

  useLayoutEffect(() => {
    startLobbyBuildingIntro();
  }, []);

  useEffect(() => {
    attachLobbyBuildingDevTools();
  }, []);

  return (
    <div className="lobby-map-page">
      <LobbyJackpot />
      <LobbyBanner />
      <LobbyTipsBar
        message={announceMarquee ?? undefined}
        onClick={() => useLobbyStore.getState().setAnnounceModalOpen(true)}
      />
      <LobbyMainPerya />
      <LobbyBuildingActivityDevPanel />
    </div>
  );
}