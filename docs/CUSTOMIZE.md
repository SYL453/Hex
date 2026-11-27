# 个人定制与部署指南

## 三层结构

| 层 | 位置 | 更新时 |
|---|---|---|
| 核心层 | `web/assets/index.html` | 整体替换 |
| 定制层 | `web/assets/custom/` | 永不覆盖 |
| 数据层 | IndexedDB / localStorage | 永不覆盖 |

## 三把锁

1. **通道锁**：`BUILD_CHANNEL`（构建注入）与 `version.json` 的 `channel` 必须一致，否则跳过更新
2. **签名锁**：不同 keystore 签名的 APK 无法互相覆盖安装
3. **包名锁**：改 `app/AndroidManifest.xml` 的 `package` 即可并存

## 定制

改样式：`custom/custom.css`
```css
.phone { --primary: #2f6fed; }
```

加逻辑：`custom/custom.js`
```js
HEX_HOOKS.onRender(function () { /* ... */ });
```

## HEX_HOOKS API

| 方法 | 说明 |
|---|---|
| `onBoot(fn)` | 启动完成 |
| `onRender(fn)` | 每次重绘后 |
| `onMessage(fn)` | 收发消息，参数 `{who,text,type}` |
| `onTheme(fn)` | 切换主题 |
| `registerApp(def)` | 注册自定义小 App |
| `HEX_HOOKS.channel` / `.version` | 当前通道 / 版本 |

所有钩子内部有 `try/catch`，报错不会带崩应用。

## 发布自己的更新

准备两个文件放到任意静态托管：

```
your-server/
  ├── Hex.apk
  └── version.json
```

```json
{
  "versionCode": 100,
  "versionName": "1.00",
  "channel": "custom",
  "title": "我的 Hex 更新",
  "notes": "改动说明",
  "apkUrl": "https://你的域名/hex/Hex.apk",
  "size": 12345678
}
```

`size` 必须等于 APK 的实际字节数。

## 升级不丢定制

上游更新 → 只替换 `web/assets/index.html` 等核心文件 → `custom/` 原样保留 → 重新构建即可。
