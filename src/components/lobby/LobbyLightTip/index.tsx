import { useEffect } from "react";
import tipBg from "@/assets/images/toast/tip-bg.png";
import { useLobbyStore } from "@/stores/useLobbyStore";
import "./index.scss";

const TIP_DURATION_MS = 2800;

/** 轻提示：无关闭按钮，到时消失。再调一次会替换当前文案并重新计时。 */
export function LobbyLightTip() {
  const tip = useLobbyStore((s) => s.lightTip);
  const clearLightTip = useLobbyStore((s) => s.clearLightTip);

  useEffect(() => {
    if (!tip) return;
    const timer = window.setTimeout(clearLightTip, TIP_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [tip, clearLightTip]);

  if (!tip) return null;

  return (
    <div className="lobby-light-tip" role="status" aria-live="polite">
      <img className="lobby-light-tip__bg" src={tipBg} alt="" draggable={false} />
      <p className="lobby-light-tip__text">{tip.message}</p>
    </div>
  );
}
