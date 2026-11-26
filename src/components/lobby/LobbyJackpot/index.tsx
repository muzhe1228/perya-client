import { useRef } from "react";
import { MainNum } from "@/components/RollingNumber";
import { SpinePlayer, type SpinePlayerHandle } from "@/components/SpinePlayer";
import { useLobbyAdverts } from "@/hooks/useLobbyAdverts";
import { cmsAdvertVisual } from "@/lobby/cmsAdvertMedia";
import { openCmsAdvert } from "@/lobby/openCmsAdvert";
import { useLobbyStore } from "@/stores/useLobbyStore";
import { fmtPeso } from "@/utils/format";
import {
  // LOBBY_JP_NUM_BONE,
  LOBBY_JP_SPINE_ANIM,
  LOBBY_JP_SPINE_BASE,
  LOBBY_JP_SPINE_NAME,
} from "./constants.ts";
import "./index.scss";

// type BonePos = { x: number; y: number; rotation: number };

function LobbyJackpotAmount({ amount }: { amount: number }) {
  return (
    <div
      className="lobby-jackpot__num"
    >
      <MainNum
        value={fmtPeso(amount)}
        fontSize={11}
        maxWidth={80}
        animated
        rollPulse={false}
      />
    </div>
  );
}

/** 大厅地图右上角 Jackpot（PeryaLobby_jp 循环动画） */
export function LobbyJackpot() {
  const spineRef = useRef<SpinePlayerHandle>(null);
  const amount = useLobbyStore((s) => s.jackpotAmount);
  const advert = useLobbyAdverts(2)?.[0];
  const visual = advert ? cmsAdvertVisual(advert) : null;
  const clickable = advert != null && advert.clickAction !== 3;

  const handleLoaded = () => {
    spineRef.current?.playAnimation(LOBBY_JP_SPINE_ANIM, true);
  };

  // const renderJackpotAmount = (bones: Record<string, BonePos>) => {
  //   const pos = bones[LOBBY_JP_NUM_BONE];
  //   if (!pos) return null;
  //   return <LobbyJackpotAmount amount={amount} />;
  // };

  return (
    <div className="lobby-jackpot" aria-hidden={!clickable}>
      <LobbyJackpotAmount amount={amount} />
      {visual?.kind === "video" ? (
        <video
          className="lobby-jackpot__ad"
          src={visual.src}
          autoPlay
          loop
          muted
          playsInline
        />
      ) : visual ? (
        <img className="lobby-jackpot__ad" src={visual.src} alt="" draggable={false} />
      ) : (
        <SpinePlayer
          ref={spineRef}
          baseUrl={LOBBY_JP_SPINE_BASE}
          name={LOBBY_JP_SPINE_NAME}
          showOverlay={false}
          fullResolution
          // trackBones={[LOBBY_JP_NUM_BONE]}
          // overlays={renderJackpotAmount}
          onLoaded={handleLoaded}
          onError={(err?: Error) => {
            if (import.meta.env.DEV) console.error("[LobbyJackpot]", err);
          }}
        />
      )}
      {clickable && advert ? (
        <button
          type="button"
          className="lobby-jackpot__hit"
          aria-label={advert.title?.trim() || "Jackpot"}
          onClick={() => openCmsAdvert(advert)}
        />
      ) : null}
    </div>
  );
}