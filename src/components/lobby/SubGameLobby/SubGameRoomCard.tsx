import { useState } from "react";
import { GameStrokeText } from "@/components/game-ui";
import { MainNum } from "@/components/RollingNumber";
import type { SubLobbyAssets } from "@/config/subLobbyAssets";
import type { SubLobbyRoomDto } from "@/types/subLobby";
import { fmtPeso } from "@/utils/format";
import iconPlayer from "@/assets/images/subPerya/cg-people.png";

function formatPlayers(n: number) {
  return n.toLocaleString("en-US");
}

export function SubGameRoomCard({
  room,
  assets,
  onAction: _onAction,
}: {
  room: SubLobbyRoomDto;
  assets: SubLobbyAssets;
  onAction: (room: SubLobbyRoomDto) => void;
}) {
  const [fav, setFav] = useState(false);

  const jpValue = fmtPeso(room.jackpotAmount);

  return (
    <article className={`sub-game-room sub-game-room--${room.variant}`}>
      <div className="sub-game-room__thumb">
        <img className="sub-game-room__live" src={assets.thumbLive} alt="" draggable={false} />
        <button
          type="button"
          className="sub-game-room__heart is-click"
          aria-label={fav ? "cancel favorite" : "favorite"}
          aria-pressed={fav}
          onClick={() => setFav((v) => !v)}
        >
          <img src={fav ? assets.btnHeartActive : assets.btnHeart} alt="favorite icon" draggable={false} />
        </button>
        <p className="sub-game-room__players">
          <img className="sub-game-room__players-icon" src={iconPlayer} alt="people icon" draggable={false} />
          <GameStrokeText text={formatPlayers(room.players)} color="#67F7FF" strokeColor="#084985" strokeWidth={1} shadow={undefined} />
        </p>
        <div className="sub-game-room__tag">{room.variant.toUpperCase()}</div>
      </div>

      <div className="sub-game-room__body">
        <ul className="sub-game-room__tags">
          {room.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <div className="card-content">
          {room.variant === 'jackpot' ? <div className="sub-game-room__jackpot">
            <img className="sub-game-room__jackpot-bg" src={assets.bannerJackpot} alt="" draggable={false} />
            <div className="sub-game-room__jackpot-text">
              <div className="sub-game-room__jackpot-amount">
                <MainNum
                  value={jpValue}
                  fontSize={24}
                  maxWidth={224}
                  fitChars={jpValue}
                  animated
                  rollPulse={false}
                />
              </div>
            </div>
          </div> : <div className="sub-game-room__bonus">
            <div className="sub-game-room__bonus-label">{room.jackpotLabel ?? "JACKPOT"}</div>
            <div className="sub-game-room__bonus-amount">
              <GameStrokeText text={room?.jackpotLabel ?? ""} strokeColor="#0A5298" strokeWidth={8} shadow={'0px 4px 2px #003BB066;'} />
            </div>
          </div>}
        </div>
        <div className=" sub-game-room__footer">
          <img className="sub-game-room__roadmap" src={assets.panelRoadmap} alt="" draggable={false} />
          <div className="sub-game-room__side">
            {room.action === "free" ? (
              <button
                type="button"
                className="sub-game-room__action sub-game-room__action--img is-click"
                aria-label="Free"
                onClick={() => _onAction(room)}
              >
                <img src={assets.btnFree} alt="" draggable={false} />
              </button>
            ) : (
              <button
                type="button"
                className="sub-game-room__action sub-game-room__action--img is-click"
                aria-label="Play"
                onClick={() => _onAction(room)}
              >
                <img src={assets.btnPlay} alt="" draggable={false} />
              </button>
            )}
          </div>
        </div>


      </div>


    </article>
  );
}