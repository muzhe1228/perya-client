# Perya 客户端 API 文档

## 通用约定

### 统一响应 `ResponseVO`

```json
{
  "code": "0000",
  "msg": "",
  "data": {}
}
```

| 字段 | 类型 | 说明 |
|------|------|------|
| code | String | 业务状态码，`0000` 表示成功 |
| msg | String | 提示信息 |
| data | Object / Array / null | 业务数据 |

### 常用错误码

| code | 说明 |
|------|------|
| 0000 | 成功 |
| 0001 | 请求无效 |
| 0002 | 服务不可用 / 未实现 |
| 0004 | 参数错误 |
| 0005 | Token 无效或过期 |
| 0006 | 未授权 |
| 0007 | 记录不存在 |
| 0008 | 系统维护 |
| 9999 | 未预期系统错误 |

### 请求 Headers

| Header | 说明 |
|--------|------|
| `TOKEN` | 玩家 JWT。需登录接口必填；带 `@SkipToken` 的接口可不传 |
| `CHANNEL_ID` | 渠道 ID。`GET /api/cms/activity/list` **必填**，缺失返回 `0004` |
| `TERMINAL` | 终端类型，登录可选。取值：`h5`（默认）、`web` |

### 鉴权对照

| 路径 | 鉴权 |
|------|------|
| `POST /api/user/login` | 免 TOKEN |
| `POST /api/user/balance` | 需 TOKEN |
| `POST /api/user/details` | 需 TOKEN |
| `GET /api/games/list` | 免 TOKEN |
| `GET /api/games/quick-play` | 免 TOKEN |
| `GET /api/cms/advert/list` | 免 TOKEN |
| `GET /api/cms/announce/list` | 免 TOKEN |
| `GET /api/cms/announce/get` | 免 TOKEN |
| `GET /api/cms/activity/list` | 免 TOKEN（需 `CHANNEL_ID`） |
| `GET /api/cms/activity/entrance` | 免 TOKEN |
## 接口目录

- [用户](#用户)
  - [POST /api/user/login](#post-apiuserlogin)
  - [POST /api/user/balance](#post-apiuserbalance)
  - [POST /api/user/details](#post-apiuserdetails)
- [游戏](#游戏)
  - [GET /api/games/list](#get-apigameslist)
  - [GET /api/games/quick-play](#get-apigamesquick-play)
- [CMS](#cms)
  - [GET /api/cms/advert/list](#get-apicmsadvertlist)
  - [GET /api/cms/announce/list](#get-apicmsannouncelist)
  - [GET /api/cms/announce/get](#get-apicmsannounceget)
  - [GET /api/cms/activity/list](#get-apicmsactivitylist)
  - [GET /api/cms/activity/entrance](#get-apicmsactivityentrance)

---

## 用户

### POST /api/user/login

登录

| 项 | 说明 |
|----|------|
| 鉴权 | 免 TOKEN（`@SkipToken`） |
| Headers | `TERMINAL` 可选，默认 `h5` |
| Body | `application/json` |

**请求字段**

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| playerName | String | — | 玩家名 |
| nickName | String | — | 昵称 |
| avatar | String | — | 头像 |
| userLevel | Integer | — | 用户等级 |
| profileBadge | String | — | 徽章 |
| pid | String | — | 平台 ID（pId） |
| channelId | String | — | 渠道 ID |
| gameId | String | — | 游戏 ID |
| lang | String | — | 语言 |
| accessToken | String | — | 接入方 accessToken |

**响应 `data`**

| 字段 | 类型 | 说明 |
|------|------|------|
| playerName | String | 玩家名 |
| nickName | String | 昵称 |
| avatar | String | 头像 |
| userLevel | Integer | 用户等级 |
| lang | String | 语言 |
| balance | Double | 余额 |
| ip | String | 客户端 IP |
| token | String | 玩家 JWT，后续需登录接口放入 Header `TOKEN` |

**示例**

```json
{
  "code": "0000",
  "msg": "",
  "data": {
    "playerName": "player001",
    "nickName": "Ace",
    "avatar": "https://cdn.example.com/a.png",
    "userLevel": 1,
    "lang": "en",
    "balance": 1000.0,
    "ip": "127.0.0.1",
    "token": "eyJhbGciOi..."
  }
}
```

### POST /api/user/balance

余额

| 项 | 说明 |
|----|------|
| 鉴权 | 需 TOKEN |
| Headers | `TOKEN` 必填 |
| Body | 无 Body；`userId` / `playerName` 由 Token 解析 |

**响应 `data`**

| 字段 | 类型 | 说明 |
|------|------|------|
| userId | String | 用户 ID |
| balance | Double | 余额 |

**示例**

```json
{
  "code": "0000",
  "msg": "",
  "data": {
    "userId": "10001",
    "balance": 1000.0
  }
}
```

### POST /api/user/details

基本信息

| 项 | 说明 |
|----|------|
| 鉴权 | 需 TOKEN |
| Headers | `TOKEN` 必填 |
| Body | 无 Body；`userId` / `playerName` 由 Token 解析 |

**响应 `data`**

| 字段 | 类型 | 说明 |
|------|------|------|
| userId | String | 用户 ID |
| nickName | String | 别名 |
| playerName | String | 用户名 |
| avatar | String | 头像 |
| userLevel | Integer | 等级 |
| balance | Double | 余额 |

**示例**

```json
{
  "code": "0000",
  "msg": "",
  "data": {
    "userId": "10001",
    "nickName": "Ace",
    "playerName": "player001",
    "avatar": "https://cdn.example.com/a.png",
    "userLevel": 1,
    "balance": 1000.0
  }
}
```

---

## 游戏

> 大厅游戏列表与快捷开局为**全局**配置，不再依赖 / 使用 `CHANNEL_ID`。

### GET /api/games/list

大厅游戏列表

| 项 | 说明 |
|----|------|
| 鉴权 | 免 TOKEN（`@SkipToken`） |
| Headers | 无特殊要求 |
| Query / Body | 无 |

**响应 `data`**

`List<GameListRespVO>`

| 字段 | 类型 | 说明 |
|------|------|------|
| gameId | String | 游戏业务 ID |
| gameName | String | 游戏名称 |
| mediaType | Integer | 媒资类型：`1`=图片 `2`=视频 |
| mediaUrl | String | 媒资地址 |
| coverUrl | String | 封面地址 |
| maxOddsLabel | String | 最高倍率文案 |
| entryType | Integer | 入口类型：`1`=游戏大厅 `2`=指定桌台 |
| jumpMethod | Integer | 跳转方式：`1`=跳转链接 `2`=postMessage |
| entryParam | String | 跳转参数 |

**示例**

```json
{
  "code": "0000",
  "msg": "",
  "data": [
    {
      "gameId": "G001",
      "gameName": "Color Game",
      "mediaType": 1,
      "mediaUrl": "https://cdn.example.com/game.png",
      "coverUrl": null,
      "maxOddsLabel": "x100",
      "entryType": 1,
      "jumpMethod": 1,
      "entryParam": "https://game.example.com/lobby"
    }
  ]
}
```

### GET /api/games/quick-play

快捷开局

| 项 | 说明 |
|----|------|
| 鉴权 | 免 TOKEN（`@SkipToken`） |
| Headers | 无特殊要求 |
| Query / Body | 无 |
| 说明 | `data` 为**单个对象**；未配置或隐藏时为 `null`（不是数组） |

**响应 `data`**

`QuickPlayRespVO` 或 `null`

| 字段 | 类型 | 说明 |
|------|------|------|
| gameId | String | 游戏业务 ID |
| gameName | String | 游戏名称 |
| mediaType | Integer | 媒资类型：`1`=图片 `2`=视频 |
| mediaUrl | String | 媒资地址 |
| coverUrl | String | 封面地址 |
| maxOddsLabel | String | 最高倍率文案 |
| entryType | Integer | 入口类型：`1`=游戏大厅 `2`=指定桌台 |
| jumpMethod | Integer | 跳转方式：`1`=跳转链接 `2`=postMessage |
| entryParam | String | 跳转参数 |

**示例（有配置）**

```json
{
  "code": "0000",
  "msg": "",
  "data": {
    "gameId": "G001",
    "gameName": "Color Game",
    "mediaType": 1,
    "mediaUrl": "https://cdn.example.com/qp.png",
    "coverUrl": null,
    "maxOddsLabel": "x100",
    "entryType": 2,
    "jumpMethod": 2,
    "entryParam": "{\"tableCode\":\"T01\"}"
  }
}
```

**示例（无配置 / 隐藏）**

```json
{
  "code": "0000",
  "msg": "",
  "data": null
}
```

---

## CMS

### GET /api/cms/advert/list

广告列表

| 项 | 说明 |
|----|------|
| 鉴权 | 免 TOKEN（`@SkipToken`） |
| Headers | 无特殊要求 |
| Query | `position` 必填 |

**Query 参数**

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| position | Integer | 是 | 展示位置：`1`=轮播广告 `2`=Jackpot `3`=活动中心 |

**响应 `data`**

`List<CmsAdvertListRespVO>`

| 字段 | 类型 | 说明 |
|------|------|------|
| id | Long | 表主键 |
| title | String | 标题 |
| mediaType | Integer | 媒资类型：`1`=图片 `2`=视频 |
| mediaUrl | String | 媒资地址 |
| coverUrl | String | 封面地址 |
| clickAction | Integer | 点击行为：`1`=跳转地址 `2`=展示详情媒资 `3`=仅展示 |
| jumpUrl | String | 跳转 URL |
| jumpType | Integer | 跳转类型：`1`=大厅 `2`=桌台 |
| jumpMethod | Integer | 跳转方式：`1`=链接 `2`=postMessage |
| jumpParam | String | 跳转参数 |
| detailMediaType | Integer | 详情媒资类型：`1`=图片 `2`=视频 |
| detailMediaUrl | String | 详情媒资地址 |
| detailCoverUrl | String | 详情封面地址 |

**示例**

```json
{
  "code": "0000",
  "msg": "",
  "data": [
    {
      "id": 1,
      "title": "Banner A",
      "mediaType": 1,
      "mediaUrl": "https://cdn.example.com/banner.png",
      "coverUrl": null,
      "clickAction": 1,
      "jumpUrl": "https://game.example.com/lobby",
      "jumpType": 1,
      "jumpMethod": 1,
      "jumpParam": "https://game.example.com/lobby",
      "detailMediaType": null,
      "detailMediaUrl": null,
      "detailCoverUrl": null
    }
  ]
}
```

### GET /api/cms/announce/list

系统公告列表

| 项 | 说明 |
|----|------|
| 鉴权 | 免 TOKEN（`@SkipToken`） |
| Headers | 无特殊要求 |
| Query / Body | 无 |

**响应 `data`**

`List<CmsAnnounceListRespVO>`

| 字段 | 类型 | 说明 |
|------|------|------|
| id | Long | ID |
| title | String | 标题 |

**示例**

```json
{
  "code": "0000",
  "msg": "",
  "data": [
    {
      "id": 10,
      "title": "Maintenance Notice"
    }
  ]
}
```

### GET /api/cms/announce/get

系统公告详情

| 项 | 说明 |
|----|------|
| 鉴权 | 免 TOKEN（`@SkipToken`） |
| Headers | 无特殊要求 |
| Query | `id` 必填 |
| 错误 | 记录不存在时返回 `0007` |

**Query 参数**

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | Long | 是 | 公告 ID |

**响应 `data`**

| 字段 | 类型 | 说明 |
|------|------|------|
| id | Long | ID |
| title | String | 标题 |
| content | String | 正文 |

**示例**

```json
{
  "code": "0000",
  "msg": "",
  "data": {
    "id": 10,
    "title": "Maintenance Notice",
    "content": "System maintenance at 02:00 UTC."
  }
}
```

### GET /api/cms/activity/list

大厅活动列表

| 项 | 说明 |
|----|------|
| 鉴权 | 免 TOKEN（`@SkipToken`） |
| Headers | `CHANNEL_ID` **必填**；缺失返回 `0004` |
| Query | `pId` 必填 |

**Query 参数**

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| pId | String | 是 | 平台 ID |

**响应 `data`**

`List<CmsActivityListRespVO>`

| 字段 | 类型 | 说明 |
|------|------|------|
| activityType | String | 活动类型：`COLOR_WAR` \| `FREE_PLAY` |
| activityId | String | 活动 ID |
| name | String | 活动名称 |
| startTime | String | 开始时间，ISO 8601 UTC |
| endTime | String | 结束时间，ISO 8601 UTC |
| imageUrl | String | 图片；`COLOR_WAR` 恒为 `null` |
| details | Object | 类型专属字段，见下表 |

**`details` 字段**

| 字段 | 类型 | 适用类型 | 说明 |
|------|------|----------|------|
| gameType | String | COLOR_WAR | 游戏类型 |
| campaignId | String | FREE_PLAY | 活动投放 ID |
| dispatchStopped | Boolean | FREE_PLAY | `true` = 停止发放 |
| gameIds | String[] | — | 关联游戏 ID 列表 |
| tableCodes | String[] | — | 关联桌台编码列表 |

**示例**

```json
{
  "code": "0000",
  "msg": "",
  "data": [
    {
      "activityType": "FREE_PLAY",
      "activityId": "ACT001",
      "name": "Free Play Week",
      "startTime": "2026-01-01T00:00:00Z",
      "endTime": "2026-01-07T23:59:59Z",
      "imageUrl": "https://cdn.example.com/act.png",
      "details": {
        "gameType": null,
        "campaignId": "CMP001",
        "dispatchStopped": false,
        "gameIds": ["G001"],
        "tableCodes": ["T01"]
      }
    }
  ]
}
```

### GET /api/cms/activity/entrance

活动入口是否启用

| 项 | 说明 |
|----|------|
| 鉴权 | 免 TOKEN（`@SkipToken`） |
| Headers | 无特殊要求 |
| Query / Body | 无 |

**响应 `data`**

| 字段 | 类型 | 说明 |
|------|------|------|
| enabled | Boolean | 是否开启入口 |

**示例**

```json
{
  "code": "0000",
  "msg": "",
  "data": {
    "enabled": true
  }
}
```
