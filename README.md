# Hex · 模拟小手机

把整个手机系统装进一个应用：聊天、电话、音乐、看书、健康、购物、外卖、游戏……
角色会像真实的人一样在这些场景里与你互动。

单文件 HTML + Android WebView 壳，**完全离线可用，数据只存在本地**。

---

## 功能

| 模块 | 说明 |
|---|---|
| 聊天 | 文字/图片/语音/表情/位置/转账/名片/链接/文件/音乐/日记/相册/通话，OOC 修正、人设纠偏、心声、自动回复 |
| 角色 | 手动创建 / 文件导入 / AI 推荐，结构化人设，面具、作息、长期记忆 |
| 线下 | 约会地点、好感度门控、体力金币、AI 代管、拾光复盘 |
| 生活 | 电话（通话/联系人/营业厅）、音乐、看书、健康、专注、相册、日历、记事、钱包 |
| 消费 | 购物（实物）、外卖（餐饮）、优惠券、促销码、支付、物流、评价、仿真动态 |
| 娱乐 | 单人小游戏 + 双人互动游戏、需要你（点单式陪伴）、小助手问答 |
| 系统 | 主题美化、桌面组件、深色模式、设置搜索、存储清理、备份 |

## 安装

下载最新 APK 安装即可。首次启动会自动初始化演示数据。

## 构建

```bash
# 需要 JDK 11、Android SDK build-tools 34、Python 3
$env:HEX_KS_PASS = "你的 keystore 口令"
./build_copy.ps1            # 官方通道
./build_copy.ps1 custom     # 个人通道
```

产物：`C:\Users\Public\taiji-copy-build\taiji-copy.apk`

## 个人定制

**不要直接改 `index.html`。** 所有个人改动写在 `web/assets/custom/` 里，更新时不会被覆盖。

```js
// custom/custom.js
HEX_HOOKS.onBoot(function () { console.log('boot'); });
HEX_HOOKS.onRender(function () { /* 每次重绘后 */ });
HEX_HOOKS.onMessage(function (m) { /* {who,text,type} */ });
```

详见 [`docs/CUSTOMIZE.md`](docs/CUSTOMIZE.md)。

## 开源约定

- 官方通道 `official` 由作者维护；个人部署请改包名、改签名、用 `custom` 通道
- **不要把签名 keystore 提交到仓库**
- 个人构建的合规与安全由构建者自行负责

## 许可证

[MIT](LICENSE)
