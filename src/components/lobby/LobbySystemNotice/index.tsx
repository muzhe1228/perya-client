import btnRetry from "@/assets/images/toast/btn-retry.png";
import iconClose from "@/assets/images/toast/icon-close.png";
import jingling from "@/assets/images/toast/jingling.png";
import toastBg from "@/assets/images/toast/toast-bg.png";
import "./index.scss";
import { GameStrokeText } from "@/components/game-ui";

export interface LobbySystemNoticeProps {
  open: boolean;
  onClose: () => void;
  /** 顶栏短标题，设计稿是 Notice */
  tabTitle?: string;
  headline: string;
  body?: string;
  /** 加载失败插画 */
  mascot?: boolean;
  onRetry?: () => void;
  /** 盖住登录框，用于必须处理的刷新提示 */
  elevated?: boolean;
}

/** 需手动关闭的系统弹窗。底图、关闭、Retry 用 toast 资源。 */
export function LobbySystemNotice({
  open,
  onClose,
  tabTitle = "Notice",
  headline,
  body,
  mascot = false,
  onRetry,
  elevated = false,
}: LobbySystemNoticeProps) {
  if (!open) return null;

  return (
    <div
      className={`lobby-system-notice${elevated ? " is-elevated" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="lobby-system-notice-title"
    >
      <button type="button" className="lobby-system-notice__backdrop" aria-label="关闭" onClick={onClose} />
      <div className={`lobby-system-notice__panel${mascot ? " is-failure" : ""}`}>
        <img className="lobby-system-notice__bg" src={toastBg} alt="" draggable={false} />
        <p className="lobby-system-notice__tab">
          <GameStrokeText text={tabTitle} strokeWidth={0} shadow={'0px 3px 1px #073874CC'} />
        </p>
        <button type="button" className="lobby-system-notice__close is-click" aria-label="关闭" onClick={onClose}>
          <img src={iconClose} alt="" draggable={false} />
        </button>
        <div className="lobby-system-notice__content">
          <h2 id="lobby-system-notice-title" className="lobby-system-notice__headline">
            {headline}
          </h2>
          {body ? <p className="lobby-system-notice__body">{body}</p> : null}
          {mascot ? (
            <img className="lobby-system-notice__mascot" src={jingling} alt="" draggable={false} />
          ) : null}
          {onRetry ? (
            <button type="button" className="lobby-system-notice__retry is-click" onClick={onRetry}>
              <img src={btnRetry} alt="Retry" draggable={false} />
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
