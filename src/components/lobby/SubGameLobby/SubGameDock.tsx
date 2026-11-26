import { GameStrokeText } from "@/components/game-ui";
import {
  SUB_LOBBY_DOCK_ORDER,
  type SubLobbyAssets,
  type SubLobbyGameId,
} from "@/config/subLobbyAssets";
import type { SubLobbyDockMode } from "@/types/subLobby";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";

export function SubGameDock({
  assets,
  activeId,
  mode,
  onModeChange,
}: {
  assets: SubLobbyAssets;
  activeId: SubLobbyGameId;
  mode: SubLobbyDockMode;
  onModeChange: (mode: SubLobbyDockMode) => void;
}) {
  const navigate = useNavigate();
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollGamesNext = () => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: Math.max(96, el.clientWidth * 0.55), behavior: "smooth" });
  };

  const onPickGame = (id: SubLobbyGameId) => {
    if (id === activeId) return;
    navigate(`/game/${id}`);
  };

  return (
    <footer className="sub-game-dock">
      <div className="sub-game-dock__mode" role="tablist" aria-label="房间类型">
        <button
          type="button"
          role="tab"
          aria-selected={mode === "live"}
          className={`sub-game-dock__mode-btn${mode === "live" ? " is-active" : ""} is-click`}
          onClick={() => onModeChange("live")}
        >
          {mode === "live" ? (
            <GameStrokeText
              className="sub-game-dock__mode-label"
              text="LIVE"
              color="#DDF1FF"
              strokeWidth={2}
              strokeColor="#0F75BD"
              shadow="0px 2px 0px #0F75BD"
            />
          ) : (
            "LIVE"
          )}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "egame"}
          className={`sub-game-dock__mode-btn${mode === "egame" ? " is-active" : ""} is-click`}
          onClick={() => onModeChange("egame")}
        >
          {mode === "egame" ? (
            <GameStrokeText
              className="sub-game-dock__mode-label sub-game-dock__mode-label--egame"
              text="E-GAME"
              color="#DDF1FF"
              strokeWidth={2}
              strokeColor="#0F75BD"
              shadow="0px 2px 0px #0F75BD"
            />
          ) : (
            "E-GAME"
          )}
        </button>
      </div>

      <div className="sub-game-dock__rail">
        <div ref={scrollRef} className="sub-game-dock__games-scroll">
          {SUB_LOBBY_DOCK_ORDER.map((id) => (
            <button
              key={id}
              type="button"
              className={`sub-game-dock__game is-click${id === activeId ? " is-active" : ""}`}
              aria-label={id}
              aria-current={id === activeId ? "page" : undefined}
              onClick={() => onPickGame(id)}
            >
              <img src={assets.dock[id]} alt="" draggable={false} />
            </button>
          ))}
        </div>
        <button
          type="button"
          className="sub-game-dock__more is-click"
          aria-label="查看更多游戏"
          onClick={scrollGamesNext}
        >
          <img src={assets.dockArrow} alt="" draggable={false} />
        </button>
      </div>
    </footer>
  );
}