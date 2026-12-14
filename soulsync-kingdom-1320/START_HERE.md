# START HERE — SoulSync Kingdom × 1320 SoulCode｜Cursor 交接包 v0.3.9

整理日期：2026-11-20（Australia/Sydney）　状态：**内部开发交接。Preview、部署、公开上线均未授权。** 无 Git 仓库，本 ZIP 即交付依据。

## 0. 先看这三条
1. **从这个文件继续：** `src/current/soulsync-kingdom-1320-v0.3.9-handoff-candidate-dev.html`（sha256 `cde7af17db06738e4a7f8c5fb301c7b575f16ba5844de7ff0c0eeec79e2e49b7`）。干净版，不含 `#selftest` / `window.__ssk`。
2. **测试入口：** 同目录 `-selftest.html`（sha256 `585e2809a81d65783deb92b28b7ce690a27a3bd45764c3c92afafb1ff19d52ae`），只比干净版多一行钩子。不要把钩子合进干净版。
3. `src/frozen-baseline-v0.2.2/` 冻结基线只读。要改就复制到新文件名；**不覆盖已有文件**。

当前仍是**离线、单文件、无网络、无浏览器存储**原型。蓝图是 DEMO，官方 1320 算法、官方卡牌内容、每编号图腾**尚未接入**（见 `docs/GAPS_AND_NOVA_INPUTS.md`、`docs/INTEGRATION_NOVA_CONTENT_TOTEMS.md`）。已撤回的 S2=月＋日、S3=月×日**不得**当作算法。

## 1. 状态（诚实版）
**Chromium 自动化通过；真机验证待完成；前一轮审阅提出的三项（预览失败重试、场景入口焦点、完整绘图快照）已修复并有对应自动化测试，但仍建议接手人独立复跑。**

## 2. 运行与测试
无需构建。直接用浏览器打开 src/current 下的 HTML，手机宽度建议 360/390/430，桌面 1280。
```
pip install playwright && playwright install chromium
npm test                       # tools/smoke_test.py：官方冒烟
npm run accept:flow            # 全流程 → 汇光 → 回顾 → 私人卡 → 明信片
npm run accept:branches        # 18 个 S1 动作、S3/S2/S0 分支、重玩、旧记录兼容（320 宽）
npm run accept:review-fixes    # 门前文案、焦点、水声、S0 词模板、结果页图案、保存与预览一致
npm run accept:share-focus-snapshot  # 失败重试、场景入口焦点、快照隔离
npm run verify-hashes
```
每个验收脚本末尾打印 `FAILED: []` 为通过。**以上全部只在 Chromium 跑过。**

## 3. 本包相对 v0.2.3 的变化
- 画面与趣味层（v0.3）：梦境召唤、图腾收集、竖版分享海报、角色装扮；四境地图动画；门前三问动画卡；3D 门；年轻化文案；S1 六个原创意象（灯/种子/河/山/门/火）。
- v0.3.7：S1 18 个动作、S3 显式确认/旁观、S2 保留或让水带走、S0 自然完成；私人回顾前置；私人卡动态高度；明信片勾选→预览→保存/分享。
- v0.3.8：预览快照与版本号、新增合成水声与风声（噪声经滤波与音量调制，主动开关）、S0 词模板、结果页带回图案、焦点管理、品牌官网与游戏入口分开配置。
- v0.3.9：预览失败可「重新生成」、场景入口焦点不再被覆盖、明信片绘图读取完整快照（角色/完成状态/意象/节奏）。
- 变更与验证记录：`docs/changes/`；执行文件：`docs/design/四境体验与分享优化执行文件_v1.0.txt`。

## 4. 主题音乐（未接入游戏）
`bgm/`：设计说明、合成模块 soulsync-bgm.js、手机试听页、96 秒试听 mp3。**听感未经人工评价；未做真机验证；接入规则见设计说明 §4。**

## 5. 接入位置（v0.3.9 行号已变，请按函数名搜索）
| 要接入 | 函数/常量 |
|---|---|
| 官方蓝图计算（唯一替换点，禁止静默回退 DEMO） | `Adapter1320.compute`，调用点 `setBirth` |
| 官方卡牌内容 / 每编号图腾 | `DEMO.cards`、`getFoundation`、`totem()`、`totemRow()` |
| 蓝图卡与私人卡 | `cardLines()`、`exportCard()` |
| 明信片 | `renderPoster(o)`（o.snap 为完整快照）、`pcRefresh/pcOut` |
| 公开星愿 payload（6 键白名单，不要扩展） | `buildPublicStarPayload` |
| 游戏入口 / 品牌官网配置 | `GAME_URL`（仅 https）、`BRAND_SITE` |
| 记录结构 / 版本 | `explorationRecords()`、`SCENE_VERSION=demo-0.3.7` |
| S1 动作配置 | `S1_CFG`；文案在 `ZH`，`NEWZH` 覆盖旧键 |
| 声音 | `startAmb/stopAmb`（水声、风声）、`tone`（S3） |

## 6. 已知问题 / 未完成
1. 蓝图为 DEMO；官方图腾仅 4 枚 fixture，每编号映射未提供，游戏内未加载官方 WebP。
2. 真机（iPhone Safari 安全区/音频解锁/系统分享/下载，Android Chrome）未测；水声风声听感未评；1280 桌面与系统字体放大未专门测。
3. 英文未翻译；多人星墙、账号、支付、审核未连接。
4. 第二阶段（生日入口延后、朋友链接揭晓、后端与撤销）未做；游戏正式入口地址未配置，明信片不显示网址或二维码。
5. 真实玩家试玩尚未进行（执行文件 §13 有题目）。
6. `docs/DESIGN_SYSTEM_AND_COPY.md` 与 `assets/inline-extracted/` 基于 v0.2.3，行号和部分内容已过期，仅作历史参考。

## 7. 硬性纪律
不发网络请求；不写 localStorage/sessionStorage/cookie；用户文本一律转义；不发明官方算法/编号/卡牌/图腾；不改冻结基线；干净版不加 selftest 钩子；不覆盖已有文件；改动后重算 SHA-256；密钥不进包；未经批准不创建 Preview、不部署、不公开上线。公开 payload 恰 6 键；明信片只含预览中明确勾选的字段，不含生日、门前回答、固定蓝图、私人文字、自定名称。

## 8. 目录
```
src/current/               ★ v0.3.9 干净版 + selftest
src/frozen-baseline-v0.2.2/  冻结基线
src/archive-superseded/    v0.2–v0.2.3、v0.3.7、v0.3.8
tests/                     验收脚本 + 各版本生成脚本
tools/                     smoke_test.py、extract_inline_assets.py（v0.2.3 用）
bgm/                       主题音乐设计与原型
docs/ assets/              设计文档、Nova 接入、官方 4 枚 fixture WebP、占位图腾
```
