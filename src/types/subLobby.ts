/** 二级大厅接口 JSON（与后端字段对齐，mock 同结构） */
export type SubLobbyRoomVariant = "jackpot" | "bonus" | "free" | "maintain";

export type SubLobbyRoomAction = "play" | "free";

export type SubLobbyDockMode = "live" | "egame";

export interface SubLobbyRoomDto {
  id: string;
  variant: SubLobbyRoomVariant;
  tags: string[];
  jackpotLabel?: string;
  jackpotAmount?: string;
  players: number;
  action: SubLobbyRoomAction;
  mode: SubLobbyDockMode;
}

export interface SubLobbyPageDto {
  gameId: string;
  title: string;
  tips: string;
  rooms: SubLobbyRoomDto[];
}