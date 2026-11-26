/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly DEV: boolean;
  readonly PROD: boolean;
  readonly MODE: string;
  readonly VITE_APP_ENV: string;
  readonly VITE_API_BASE_URL: string;
  readonly VITE_ENABLE_TRACKING: string;
  readonly VITE_ARMS_PID: string;
  readonly VITE_ARMS_ENDPOINT: string;
  readonly VITE_LOBBY_JP_POLL_MS?: string;
  readonly VITE_LOBBY_JP_MOCK?: string;
  readonly VITE_SUB_LOBBY_API?: string;
  readonly VITE_TERMINAL?: string;
  readonly VITE_CPMS_CHANNEL_ID?: string;
  readonly VITE_CPMS_ACCESS_TOKEN?: string;
  readonly VITE_CPMS_PLAYER_NAME?: string;
  readonly VITE_CPMS_NICK_NAME?: string;
  readonly VITE_CPMS_PID?: string;
  readonly VITE_CPMS_GAME_ID?: string;
  readonly VITE_CPMS_LANG?: string;
  readonly VITE_CPMS_AVATAR?: string;
  readonly VITE_CPMS_PLATFORM_ID?: string;
  readonly VITE_PLAYER_AUTO_LOGIN?: string;
  readonly VITE_PLAYER_TEMP_LOGIN?: string;
  readonly VITE_USE_GAMES_API?: string;
  /** 1=玩家端 10 个接口走 src/mocks/player-api，不打 QAT */
  readonly VITE_PLAYER_API_MOCK?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}

declare module "*.scss" {
  const css: string;
  export default css;
}