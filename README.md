## 文档

- [Perya 大厅 Figma 设计稿与规范摘要](docs/figma-perya-lobby.md)
- [当前迭代的 5 张画板实现映射](docs/lobby-figma-screens.md)

## Git hooks（中文 commit）

```bash
git config core.hooksPath .githooks
```

`commit-msg` 要求 subject 含汉字；`pre-commit` 跑 `npm run type-check`。

## Git 工作流

```bash
npm run flow:start -- feat/xxx
npm run flow:done -- feat/xxx
npm run flow:release -- sit
```

## 图片压缩

```bash
npm run images:compress          # 写回 src/assets
npm run images:compress -- --check   # dry-run
```

## 环境

| 命令 | mode |
|------|------|
| `npm run dev` | **qat**（与 `dev:qat` 相同，读 `.env.qat`） |
| `npm run dev:uat` / `dev:prod` | 对应 `.env.*` |
| `npm run build:prod` 等 | 同名 build |

## 玩家端 API（QAT Swagger）

- 文档：`docs/API.md`（后端接口文档）
- 封装：`src/api/user.ts`、`games.ts`、`cms.ts`；类型 `src/types/playerApi.ts`
- 请求头：`TOKEN` / `CHANNEL_ID` / `TERMINAL`（见 `src/api/http.ts`）
- QAT 自动登录：`.env.qat` 配置 `VITE_PLAYER_AUTO_LOGIN=1`、`VITE_CPMS_ACCESS_TOKEN`、渠道等后 `npm run dev:qat`
- **临时登录（dev/qat）**：无 token 时弹出表单（`LobbyTempLoginModal`）；填 `channelId` + `accessToken` 后顶栏接 `details`/`balance`。关闭：`VITE_PLAYER_TEMP_LOGIN=0`
- **地图游戏列表**：进大厅地图拉 `GET /api/games/list`；建筑点击按 `entryType`/`jumpMethod` 分流。关闭：`VITE_USE_GAMES_API=0`；`gameId` 别名见 `src/config/lobbyGameIdMap.ts`
