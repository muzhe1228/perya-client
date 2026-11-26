import { InfiniteList } from "@/components/InfiniteList";
import { LobbyActivityCard } from "@/components/lobby/LobbyActivityCard";
import { GameStrokeText } from "@/components/game-ui";
import { LobbyBanner } from "@/components/lobby/LobbyBanner";
import { useLobbyActivityItems } from "@/hooks/useLobbyActivities";
import { useLobbyStore } from "@/stores/useLobbyStore";
import { apiGameIdToLobbyBuildingId } from "@/config/lobbyGameIdMap";
import { enterGameFromListItem } from "@/utils/gameEntry";
import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import "./index.scss";

/** 大厅 Activity 列表（设计稿 src/assets/images/avtivity/ui-page.png） */
export function LobbyActivityPage() {
  const navigate = useNavigate();
  const { loading, items } = useLobbyActivityItems();
  const sentinelRef = useCallback((_node: HTMLDivElement | null) => {}, []);

  const onAction = (gameId: string | undefined, title: string, label: string) => {
    if (!gameId) {
      if (import.meta.env.DEV) useLobbyStore.getState().showLightTip(`${title} · ${label} 占位`);
      return;
    }
    const building = apiGameIdToLobbyBuildingId(gameId);
    if (!building) {
      if (import.meta.env.DEV) useLobbyStore.getState().showLightTip(`${title} · ${label} 占位`);
      return;
    }
    enterGameFromListItem(navigate, { gameId, entryType: 1 }, building);
  };

  return (
    <div className="lobby-activity-page">
      <header className="lobby-activity-page__head">
        <GameStrokeText
          className="lobby-activity-page__title"
          text="Activity"
          color="#fff"
          strokeWidth={0}
          shadow="0px 2px 0px #0193EFB2"
        />
      </header>

      <LobbyBanner position={3} />

      <InfiniteList
        className="lobby-activity-page__scroll"
        loading={loading}
        hasMore={false}
        empty={!loading && items.length === 0}
        sentinelRef={sentinelRef}
        gap={14}
        emptyNode="暂无活动"
      >
        {items.map((item) => (
          <LobbyActivityCard
            key={item.id}
            item={item}
            onAction={(label) => onAction(item.gameId, item.title, label)}
          />
        ))}
      </InfiniteList>
    </div>
  );
}