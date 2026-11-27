import { fetchSubLobbyPage } from "@/api/subLobby";
import { isAbortError } from "@/feedback/lobbyFeedback";
import { SubGameLobby } from "@/components/lobby/SubGameLobby";
import { getSubLobbyAssets } from "@/config/subLobbyAssets";
import { useEffect, useState } from "react";
import type { SubLobbyPageDto } from "@/types/subLobby";
import { Navigate, useParams } from "react-router-dom";

/** 单游戏二级大厅：JSON 页数据 + 本地切图 */
export function SubGameLobbyPage() {
  const { gameId } = useParams<{ gameId: string }>();
  const assets = getSubLobbyAssets(gameId);
  const [page, setPage] = useState<SubLobbyPageDto | null | undefined>(undefined);

  useEffect(() => {
    if (!gameId || !assets) return;
    const ac = new AbortController();
    fetchSubLobbyPage(gameId, ac.signal)
      .then((data) => {
        if (!ac.signal.aborted) setPage(data);
      })
      .catch((err) => {
        if (ac.signal.aborted || isAbortError(err)) return;
        setPage(null);
      });
    return () => ac.abort();
  }, [gameId, assets]);

  if (!assets) {
    return <Navigate to="/" replace />;
  }

  if (page === undefined) {
    return null;
  }

  if (!page) {
    return <Navigate to="/" replace />;
  }

  return <SubGameLobby page={page} assets={assets} />;
}