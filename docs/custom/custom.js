/* ============================================================
 *  Hex 个人定制脚本
 *  这个文件不会被官方更新覆盖。
 *  通过 HEX_HOOKS 挂接，不要直接改 index.html 核心代码。
 *
 *  可用钩子：
 *    HEX_HOOKS.onBoot(fn)      App 启动完成
 *    HEX_HOOKS.onRender(fn)    每次界面重绘后（fn 无参）
 *    HEX_HOOKS.onMessage(fn)   收发一条消息时（fn({who,text,type})）
 *    HEX_HOOKS.onTheme(fn)     换主题时
 *    HEX_HOOKS.registerApp({id,name,icon,render})  注册自定义小 App
 *
 *  HEX_HOOKS.channel  当前构建通道（official / custom）
 *  HEX_HOOKS.version  当前版本号
 * ============================================================ */

// 示例 1：启动后打一行日志
HEX_HOOKS.onBoot(function () {
  console.log('[custom] Hex ' + HEX_HOOKS.version + ' / ' + HEX_HOOKS.channel);
});

// 示例 2：每次重绘后做点事（注意别写死循环的 setTimeout）
HEX_HOOKS.onRender(function () {
  // 例如：给桌面加一个自己的角标
  // var dock = document.querySelector('.dock');
  // if (dock) dock.dataset.mine = '1';
});

// 示例 3：监听消息
HEX_HOOKS.onMessage(function (m) {
  // console.log('消息', m.who, m.text);
});
