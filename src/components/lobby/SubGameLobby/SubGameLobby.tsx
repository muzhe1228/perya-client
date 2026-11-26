import { InfiniteList } from "@/components/InfiniteList";
import { GameStrokeText } from "@/components/game-ui";
import type { SubLobbyAssets, SubLobbyGameId } from "@/config/subLobbyAssets";
import type { SubLobbyDockMode, SubLobbyPageDto, SubLobbyRoomDto } from "@/types/subLobby";
import { useCallback, useMemo, useState } from "react";
import { SubGameDock } from "./SubGameDock";
import { SubGameRoomCard } from "./SubGameRoomCard";
import { useLobbyStore } from "@/stores/useLobbyStore";
import tipsIcon from "@/assets/images/icon-subtips.png";
import "./index.scss";

export function SubGameLobby({
  page,
  assets,
}: {
  page: SubLobbyPageDto;
  assets: SubLobbyAssets;
}) {
  const sentinelRef = useCallback((_node: HTMLDivElement | null) => {}, []);
  const [dockMode, setDockMode] = useState<SubLobbyDockMode>("live");
  const { title, tips, rooms: allRooms, gameId } = page;

  const rooms = useMemo(
    () => allRooms.filter((r) => r.mode === dockMode),
    [allRooms, dockMode],
  );

  const onRoomAction = (room: SubLobbyRoomDto) => {
    const label = room.action === "free" ? "FREE" : "PLAY";
    if (import.meta.env.DEV) useLobbyStore.getState().showLightTip(`${title} · ${room.id} · ${label} 占位`);
  };

  return (
    <div className="sub-game-lobby">
      <div className="sub-game-lobby__tips">
        <img className="sub-game-lobby__tips-icon" src={tipsIcon} alt="" draggable={false} />
        {tips}
      </div>

      <div className="sub-game-lobby__title">
        <img className="sub-game-lobby__title-plate" src={assets.titlePlate} alt="" draggable={false} />
        <img className="sub-game-lobby__title-dice" src={assets.titleDice} alt="" draggable={false} />
        <GameStrokeText
          className="sub-game-lobby__title-text"
          text={title}
          color="#fff"
          strokeColor="#78D24F"
          strokeWidth={3}
          shadow="0px 3px 2px #0A6A4D"
        />
      </div>

      <InfiniteList
        className="sub-game-lobby__scroll"
        loading={false}
        hasMore={false}
        empty={rooms.length === 0}
        sentinelRef={sentinelRef}
        gap={12}
        emptyNode="暂无房间"
      >
        {rooms.map((room) => (
          <SubGameRoomCard key={room.id} room={room} assets={assets} onAction={onRoomAction} />
        ))}
      </InfiniteList>

      <SubGameDock
        activeId={gameId as SubLobbyGameId}
        assets={assets}
        mode={dockMode}
        onModeChange={setDockMode}
      />
    </div>
  );
}