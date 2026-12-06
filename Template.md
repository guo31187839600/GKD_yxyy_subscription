# GKD_yxyy_subscription（言笑晏晏）

---

## 这是什么

一个 GKD 第三方订阅规则集：基于无障碍服务，在检测到开屏广告、弹窗广告、更新提示等界面时自动点击关闭。

规则基础来自 [AIsouler/GKD_subscription](https://github.com/AIsouler/GKD_subscription)（作者已停止维护并归档），本仓库在其规则快照上继续使用与调整。

---

## 订阅

复制以下任意一个链接，在 GKD → 订阅 → 右上角 + → 粘贴链接导入

- GitHub 源（默认，与订阅内的更新地址一致）

```txt
https://raw.githubusercontent.com/guo31187839600/GKD_yxyy_subscription/main/dist/GKD_yxyy_subscription.json5
```

- jsDelivr 源（大陆网络打不开 GitHub 时用）

```txt
https://cdn.jsdelivr.net/gh/guo31187839600/GKD_yxyy_subscription@main/dist/GKD_yxyy_subscription.json5
```

- gh-proxy 源（备用）

```txt
https://gh-proxy.com/https://raw.githubusercontent.com/guo31187839600/GKD_yxyy_subscription/main/dist/GKD_yxyy_subscription.json5
```

- 当前版本: v--VERSION--

- 当前订阅文件已适配 --APP_SIZE-- 个应用，共有 --GROUP_SIZE-- 应用规则组，--GLOBALGROUP_SIZE-- 全局规则组

- 查看 [适配 APP 列表](./dist/README.md)

- 如何编写订阅/贡献此项目 -> [CONTRIBUTING.md](./CONTRIBUTING.md)

## 说明

- **默认只启用 `开屏广告` 一类规则**，其余（更新提示、局部广告、全屏广告、权限提示等）需要在 GKD 里手动打开，建议按需开启。规则开得越多，查询越慢、耗电越高 -> [耗电说明](https://gkd.li/guide/faq#power)

- **北京时间每天凌晨 3 点自动构建发布**，规则无改动则不发版；在 GKD 订阅界面下拉即可检测更新 -> [更新日志](https://github.com/guo31187839600/GKD_yxyy_subscription/releases)

- **全局规则只对不在黑名单里的应用生效**（微信、支付宝、GKD 自身等 348 个应用已在 `src/globalDefaultApps.ts` 中排除）

- **规则分类按组名前缀自动归类**：名称以 `开屏广告` 开头的规则组默认启用，其余类别（更新提示、局部广告、全屏广告、权限提示等）默认禁用，可在 GKD「规则类别」里按类批量开关

- **全局规则只跑开屏广告**：`更新提示-全局`、`青少年模式-全局` 默认关闭，开屏广告-全局的匹配窗口为 6 秒，以减少每个应用前台持续查询的耗电

- **请求适配或报告问题 -> [点击反馈](https://github.com/guo31187839600/GKD_yxyy_subscription/issues)**

- **欢迎贡献规则**，提交 PR 前请先阅读 [贡献指南](./CONTRIBUTING.md) 和 [API 文档](https://gkd.li/api/)，规则写法可参考 [Selectors.md](./Selectors.md)

## 来源与声明

- 规则来自 [AIsouler/GKD_subscription](https://github.com/AIsouler/GKD_subscription)（已归档停止维护，原作者声明：禁止在国内平台传播、仅供学习使用），以及 [gkd-kit/subscription](https://github.com/gkd-kit/subscription) 等社区的公开规则
- 上游停更后，规则会随 App 改版逐步失效，本订阅只做力所能及的修补，不保证覆盖率
- 所有规则仅供学习与个人使用，请勿用于商业用途

## 其他

- [GKD 官网](https://gkd.li/)｜[基础使用教程](https://gkd.li/guide/)｜[常见问题](https://gkd.li/guide/faq)｜[API 文档](https://gkd.li/api/)

- 使用 [GKD订阅模板](https://github.com/gkd-kit/subscription-template) 可以快速构建自己的订阅

- 使用 [GKD网页审查工具增强脚本](https://github.com/adproqwq/MakeGKDInspectBetter) 可以提高规则编写效率

## 感谢

- [gkd-kit/gkd](https://github.com/gkd-kit/gkd) — 应用本体
- [AIsouler/GKD_subscription](https://github.com/AIsouler/GKD_subscription) — 本订阅的规则基础
- [gkd-kit/subscription-template](https://github.com/gkd-kit/subscription-template) — 仓库模板
