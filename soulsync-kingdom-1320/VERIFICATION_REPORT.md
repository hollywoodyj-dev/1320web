# 验证报告｜Cursor 交接包 v0.3.9（2026-11-20）
交付依据：本 ZIP（无 Git）。逐文件哈希见 SHA256SUMS.txt。

| 文件 | sha256 |
|---|---|
| src/current/…v0.3.9-handoff-candidate-dev.html | cde7af17db06738e4a7f8c5fb301c7b575f16ba5844de7ff0c0eeec79e2e49b7 |
| src/current/…-selftest.html | 585e2809a81d65783deb92b28b7ce690a27a3bd45764c3c92afafb1ff19d52ae |
| 冻结基线 v0.2.2 | ff97cda62ab14382f789193278fff7eead0970fe9eb0906a46f50aa1bfb1e7de（未改动） |

## 已执行（Chromium 自动化，非真机）
- 官方冒烟 smoke_test.py：ALL PASS（见下方打包后复核）。
- accept_flow（390/360 及减少动效）、accept_branches（320）、accept_review_fixes、accept_share_focus_snapshot：均 FAILED: []。
- 覆盖：18 个 S1 动作、S3 确认/旁观/重确认、S2 带走后文本全局不可读、S0 呼吸中途结束、重玩中途离开恢复、旧记录兼容、私人卡下载、明信片 1440/1920、保存文件与预览逐字节一致、联系方式拦截、预览失败重试、场景入口焦点、快照隔离（生成中途改状态不影响图片）。

## 未完成
iPhone Safari / Android Chrome 真机；水声风声与主题音乐听感；1280 与字体放大；真实玩家试玩；第二阶段；官方算法/内容/图腾接入。

## 状态
PREVIEW=NOT_AUTHORIZED　DEPLOY=NOT_AUTHORIZED　PUBLIC_LAUNCH=NOT_AUTHORIZED　OFFICIAL_ALGORITHM_CONNECTED=FALSE
