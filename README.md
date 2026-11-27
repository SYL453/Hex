# Hex · 模拟小手机

[![Release](https://img.shields.io/badge/release-v4.03-brightgreen)](https://github.com/SYL453/Hex/releases/latest)
[![Platform](https://img.shields.io/badge/platform-Android%207.0%2B-blue)](https://github.com/SYL453/Hex/releases/latest)
[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)
[![Core](https://img.shields.io/badge/core-single%20HTML-orange)](web/assets/index.html)
[![Offline](https://img.shields.io/badge/data-100%25%20local-purple)](docs/CUSTOMIZE.md)

把整个手机系统装进一个应用：聊天、电话、音乐、看书、健康、购物、外卖、游戏……
角色会像真实的人一样在这些场景里与你互动。

单文件 HTML + Android WebView 壳，**完全离线可用，数据只存在本地**。

---

## 下载

<p align="center">
  <a href="https://github.com/SYL453/Hex/releases/latest">
    <img src="https://img.shields.io/badge/%E4%B8%8B%E8%BD%BD-APK%20v4.03-2ea44f?style=for-the-badge" alt="下载 APK" height="44">
  </a>
</p>

| 方式 | 地址 | 说明 |
|---|---|---|
| **GitHub Releases** | [下载最新 APK](https://github.com/SYL453/Hex/releases/latest) | 推荐，带版本历史 |
| **应用内更新** | `https://syl453.github.io/hex-update/` | 国内访问更稳，装完后自动检查 |
| **直链** | [Hex.apk](https://github.com/SYL453/Hex/releases/download/v4.03/Hex.apk) | 最新版安装包 |

- 包名：`com.taiji.phone`
- 最低系统：Android 7.0（API 24）
- 覆盖安装不会丢数据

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

---

## 安装

去 [Releases](https://github.com/SYL453/Hex/releases/latest) 下载 `Hex.apk`，传到手机安装即可。
首次启动会自动初始化演示数据。

---

## 构建

需要：JDK 11 · Android SDK build-tools 34 · Python 3

```powershell
$env:HEX_KS_PASS = "你的 keystore 口令"
.\build_copy.ps1            # 官方通道 official
.\build_copy.ps1 custom     # 个人通道 custom
```

产物：`C:\Users\Public\taiji-copy-build\taiji-copy.apk`

---

## 个人定制

**不要直接改 `index.html`。** 所有个人改动写在 `web/assets/custom/` 里，更新时不会被覆盖。

```js
// custom/custom.js
HEX_HOOKS.onBoot(function () { console.log('boot'); });
HEX_HOOKS.onRender(function () { /* 每次重绘后 */ });
HEX_HOOKS.onMessage(function (m) { /* {who,text,type} */ });
```

详见 **[docs/CUSTOMIZE.md](docs/CUSTOMIZE.md)**。

---

## 开源约定

- 官方通道 `official` 由作者维护；个人部署请改包名、改签名、用 `custom` 通道
- **不要把签名 keystore 提交到仓库**
- 个人构建的合规与安全由构建者自行负责

---

## 许可证

[MIT](LICENSE)
