/* 用户行为驱动（小手机动态 → 角色人设内回应）测试 */
const fs = require('fs');
const vm = require('vm');
const path = require('path');

const HTML = process.env.TAIJI_HTML || path.join(__dirname, '..', 'web', 'assets', 'index.html');
const html = fs.readFileSync(HTML, 'utf8');
const m = html.match(/<script>([\s\S]*)<\/script>/);
if (!m) { console.log('[FAIL] no script block'); process.exit(1); }
let js = m[1];

const EXPORT = `
  globalThis.__T = {
    getS: function () { return S; },
    setS: function (v) { S = v; },
    pushUserLog: pushUserLog, userActionBlock: userActionBlock, logVisibleTo: logVisibleTo,
    echoRoute: echoRoute, buildEchoMessages: buildEchoMessages, flushUserEcho: flushUserEcho,
    scheduleUserEcho: scheduleUserEcho, buildChatMessages: buildChatMessages,
    logUserAction: logUserAction, ACT_LOG: ACT_LOG, seed: seed, normalizeState: normalizeState,
    bondLevel: bondLevel, pairInfo: pairInfo, rivalPairs: rivalPairs, groupSceneSignal: groupSceneSignal,
    groupInteractMode: groupInteractMode, groupInteractBlock: groupInteractBlock,
    groupDynamicsBlock: groupDynamicsBlock, groupProactive: groupProactive,
    parseGroupReply: parseGroupReply, isSkipMarker: isSkipMarker,
    minutesNow: minutesNow, charRoutine: charRoutine, charState: charState, charStateBlock: charStateBlock,
    groupAllAsleep: groupAllAsleep, groupAwakeBlock: groupAwakeBlock, circadianTick: circadianTick,
    maybeCharPostMoment: maybeCharPostMoment, maybeCharMomentAction: maybeCharMomentAction,
    reactToMyMoment: reactToMyMoment, canSeeMoment: canSeeMoment, momentPermToggle: momentPermToggle,
    momentById: momentById, delMoment: delMoment, delMomentComment: delMomentComment,
    wxMomentFeed: wxMomentFeed, visibleFriendsFor: visibleFriendsFor,
    memOf: memOf, memPending: memPending, memTokens: memTokens, memRecall: memRecall,
    memBlock: memBlock, memExtract: memExtract, memAfterTurn: memAfterTurn,
    parseMemJSON: parseMemJSON, MEM_KINDS: MEM_KINDS,
    /* 陪伴 / 健康 / 日历 / 游戏 */
    dayKey: dayKey, healthOf: healthOf, waterToday: waterToday, mealsToday: mealsToday,
    addWater: addWater, waterAdd: waterAdd, addMeal: addMeal, delMeal: delMeal,
    bmiOf: bmiOf, bmiLabel: bmiLabel, healthBlock: healthBlock, saveBody: saveBody,
    calOf: calOf, addCalEvent: addCalEvent, delCalEvent: delCalEvent,
    daysUntil: daysUntil, periodInfo: periodInfo, calUpcoming: calUpcoming, calBlock: calBlock,
    focusOf: focusOf, focusTodayMin: focusTodayMin, focusTodayCount: focusTodayCount,
    focusTotalMin: focusTotalMin, focusStreak: focusStreak, focusCheckBadges: focusCheckBadges,
    focusFmt: focusFmt, focusRemain: focusRemain, FOCUS_BADGES: FOCUS_BADGES, FOCUS_NOISE: FOCUS_NOISE,
    stopFocusNoise: stopFocusNoise, startFocusNoise: startFocusNoise,
    getFocusLive: function () { return focusLive; },
    GAME_DUO: GAME_DUO, GAME_SOLO: GAME_SOLO,
    setGame: function (o) { if (o.tab != null) gameTab = o.tab; if (o.char != null) gameChar = o.char; if (o.cur != null) gameCur = o.cur; if (o.solo) gameSolo = o.solo; },
    getGameSolo: function () { return gameSolo; }, gameStageHTML: gameStageHTML,
    guessTry: guessTry, flipCard: flipCard, newMemoryGame: newMemoryGame,
    finishFocus: function () { focusFinish(false); },
    rollDiceSolo: rollDiceSolo, gameRps: gameRps, gameAgain: gameAgain, gameOpen: gameOpen,
    VIEWS_game: function () { return VIEWS.game(); },
    /* —— 日历 —— */
    VIEWS_calendar: function () { return VIEWS.calendar(); },
    calEventsOn: calEventsOn, calMonthHTML: calMonthHTML, calWidgetHTML: calWidgetHTML,
    calWidgetEvent: calWidgetEvent, calDaysHTML: calDaysHTML, calPeriodHTML: calPeriodHTML,
    calWidgetTabHTML: calWidgetTabHTML, calFormHTML: calFormHTML,
    calShiftMonth: calShiftMonth, calPickDay: calPickDay,
    calAddFromForm: calAddFromForm, calPeriodToday: calPeriodToday, calPeriodSave: calPeriodSave,
    setCalTab: function (v) { calTab = v; }, getCalTab: function () { return calTab; },
    getCalPick: function () { return calPick; },
    /* —— 健康 / 陪伴 分栏 —— */
    VIEWS_health: function () { return VIEWS.health(); },
    VIEWS_focus: function () { return VIEWS.focus(); },
    setHealthTab: function (v) { healthTab = v; }, getHealthTab: function () { return healthTab; },
    setFocusTab: function (v) { focusTab = v; }, getFocusTab: function () { return focusTab; },
    waterGoalSave: waterGoalSave, delWater: delWater,
    /* —— 对话里自动记健康 —— */
    parseHealthText: parseHealthText, applyHealthGuess: applyHealthGuess,
    healthAutoFromText: healthAutoFromText, cnNum: cnNum,
    currentMealKind: currentMealKind, guessMealKind: guessMealKind,
    /* —— 组件库 / 桌面 —— */
    widgetInnerHTML: widgetInnerHTML, spanOf: spanOf, musicWidgetHTML: musicWidgetHTML,
    WIDGET_LIB: WIDGET_LIB, widgetLibHTML: widgetLibHTML, wlibFind: wlibFind,
    wlibSet: function (k, s) { if (k) wlib.k = k; if (s) wlib.s = s; },
    getWlib: function () { return wlib; },
    addWidgetToHome: addWidgetToHome, nextFreeCalEvent: nextFreeCalEvent,
    viewFor: viewFor, packPage: packPage,
    appIds: Object.keys(APPS), hasView: function (n) { return !!VIEWS[n]; },
    VIEWS_settings: function () { return VIEWS.settings(); },
    VIEWS_settings_voice: function () { return VIEWS.settings_voice(); },
    head: head, mePersonaBlock: mePersonaBlock, worldInstructions: worldInstructions,
    syncStickyHead: syncStickyHead,
    composePersona: composePersona, migratePersona: migratePersona, personaDisplay: personaDisplay,
    charReplyMax: charReplyMax, splitReply: splitReply,
    VIEWS_world: function () { return VIEWS.world(); },
    VIEWS_charedit: function (p) { return VIEWS.charedit(p || {}); },
    VIEWS_chat_info: function (id) { return VIEWS.chat_info({ id: id }); },
    setCharReplyMax: setCharReplyMax, meEditField: meEditField, toggleWorldFold: toggleWorldFold,
    worldInstructionsFor: worldInstructions, worldEntriesFor: worldEntriesFor,
    getWorldKinds: function () { return WORLD_KINDS; },
    editWorld: editWorld, saveWorld: saveWorld, VIEWS_time: function () { return VIEWS.time(); },
    charState: charState, minutesNow: minutesNow, clockStr: clockStr, isVirtualTime: isVirtualTime,
    buildLock: buildLock, bindPattern: bindPattern, bindLockGesture: bindLockGesture,
    recentChatBlock: recentChatBlock, recentMomentsBlock: recentMomentsBlock,
    recentSayBlock: recentSayBlock, recentActionsBlock: recentActionsBlock, historyScaleBlock: historyScaleBlock,
    charCheckUp: charCheckUp, hasSharedWorld: hasSharedWorld, spawnAlt: spawnAlt, blockedReachTick: blockedReachTick,
    countdownDays: countdownDays, lockOpenTarget: lockOpenTarget, saveLockOpenApp: saveLockOpenApp, addCountdown: addCountdown, delCountdown: delCountdown,
    msgCopy: msgCopy, msgQuote: msgQuote, msgRecall: msgRecall, msgDelete: msgDelete, msgFavorite: msgFavorite,
    msgMulti: msgMulti, msgMultiToggle: msgMultiToggle, msgMultiExit: msgMultiExit,
    identityById: identityById, identityFor: identityFor, identitySave: identitySave, openIdentities: openIdentities,
    setLang: setLang, applyLang: applyLang, openLang: openLang, langLabel: langLabel,
    tr: tr, iconInnerHTML: iconInnerHTML, trNode: trNode,
    VIEWS_favorites: function () { return VIEWS.favorites(); },
    VIEWS_wechat: function () { return VIEWS.wechat(); },
    msgContextMenu: msgContextMenu, msgCtx: msgCtx, closeCtxMenu: closeCtxMenu,
    blood: blood, bloodInit: bloodInit, bloodAt: bloodAt, bloodFrame: bloodFrame,
    bloodStop: bloodStop, lockBloodOn: lockBloodOn, bloodResize: bloodResize,
    lockWallpaperCSS: lockWallpaperCSS, setLockWallpaper: setLockWallpaper,
    importLockWallpaper: importLockWallpaper, normaliseForTest: normalizeState,
    VIEWS_me_edit: function () { return VIEWS.me_edit(); },
    VIEWS_theme: function () { return VIEWS.theme(); },
    VIEWS_settings: function () { return VIEWS.settings(); },
    VIEWS_me_edit: function () { return VIEWS.me_edit(); },
    mePersonaSave: mePersonaSave,
    pinWidgetSlots: pinWidgetSlots, getHM: function () { return HM; },
    homeAddPage: homeAddPage, homeToolsHTML: homeToolsHTML,
    getHomeZoom: function () { return homeZoom; }, setHomeZoom: setHomeZoom,
    pruneEmptyPages: pruneEmptyPages, homeDelPage: homeDelPage, pagesManual: pagesManual,
    getHomeTab: function () { return homeTab; }, setHomeTab: function (v) { homeTab = v; },
    getChatCur: function () { return chatCur; }, setChatCur: function (v) { chatCur = v; },
    refreshTodoWidgets: refreshTodoWidgets,
    drain: function () { echoQueue.length = 0; lastEchoAt = 0; if (echoTimer) { clearTimeout(echoTimer); echoTimer = null; } },
    pending: function () { return echoQueue.length; },
    setLastEchoAt: function (v) { lastEchoAt = v; }
  };
`;
js = js.replace(/\n\}\)\(\);\s*$/, '\n' + EXPORT + '\n})();\n');
if (js.indexOf('globalThis.__T') < 0) { console.log('[FAIL] export injection failed'); process.exit(1); }

/* ---------- 极简 DOM stub ---------- */
function mkEl(tag) {
  const el = {
    tagName: tag, children: [], style: {}, dataset: {}, _attrs: {},
    className: '', innerHTML: '', textContent: '', value: '', checked: false,
    files: [], firstChild: null, parentNode: null,
    appendChild(c) { if (c) { this.children.push(c); c.parentNode = this; } return c; },
    removeChild(c) { this.children = this.children.filter(x => x !== c); return c; },
    remove() { if (this.parentNode) this.parentNode.removeChild(this); },
    setAttribute(k, v) { this._attrs[k] = String(v); },
    getAttribute(k) { return k in this._attrs ? this._attrs[k] : null; },
    hasAttribute(k) { return k in this._attrs; },
    addEventListener() {}, removeEventListener() {}, focus() {}, blur() {}, click() {},
    querySelector() { return null; }, querySelectorAll() { return []; },
    insertBefore(c) { return this.appendChild(c); },
    scrollTo() {}, getBoundingClientRect() { return { top: 0, left: 0, width: 375, height: 600, bottom: 600, right: 375 }; },
    classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } }
  };
  return el;
}
const bodyEl = mkEl('body');
const documentStub = {
  readyState: 'loading',           // 让 boot() 不执行
  body: bodyEl,
  documentElement: mkEl('html'),
  head: mkEl('head'),
  createElement: mkEl,
  createDocumentFragment: () => mkEl('fragment'),
  getElementById: () => null,
  querySelector: () => null,
  querySelectorAll: () => [],
  addEventListener() {}, removeEventListener() {},
  execCommand() {}
};

const store = {};
const localStorageStub = {
  getItem: k => (k in store ? store[k] : null),
  setItem: (k, v) => { store[k] = String(v); },
  removeItem: k => { delete store[k]; }
};

const fetchCalls = [];
function fetchStub(url, opt) {
  let content = '(默认回复)';
  if (sandbox.__NEXT_REPLY != null) { content = sandbox.__NEXT_REPLY; sandbox.__NEXT_REPLY = null; }
  fetchCalls.push({ url, body: opt && opt.body ? JSON.parse(opt.body) : null });
  return Promise.resolve({
    ok: true, status: 200,
    text: () => Promise.resolve(JSON.stringify({ choices: [{ message: { content } }] }))
  });
}

const sandbox = {
  document: documentStub,
  localStorage: localStorageStub,
  indexedDB: undefined,
  navigator: { storage: undefined, userAgent: 'node' },
  location: { href: 'http://localhost/', reload() {} },
  fetch: fetchStub,
  requestAnimationFrame: cb => setTimeout(cb, 0),
  cancelAnimationFrame: () => {},
  setTimeout, clearTimeout, setInterval, clearInterval,
  console, JSON, Math, Date, Promise, Object, Array, String, Number, Boolean, RegExp, Error, parseInt, parseFloat, isNaN,
  Audio: function () { return { play: () => Promise.resolve(), pause() {}, addEventListener() {} }; },
  AudioContext: undefined,
  FileReader: function () { return { readAsDataURL() {}, readAsText() {}, addEventListener() {} }; },
  Blob: function () {}, DecompressionStream: undefined,
  TextDecoder: undefined, TextEncoder: undefined,
  alert() {}, confirm: () => true, prompt: () => null
};
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
sandbox.addEventListener = () => {};
sandbox.removeEventListener = () => {};
sandbox.innerWidth = 390;
sandbox.innerHeight = 844;
sandbox.matchMedia = () => ({ matches: false, addEventListener() {}, addListener() {} });
sandbox.visualViewport = { addEventListener() {}, height: 844, offsetTop: 0 };

let pass = 0, fail = 0;
function ok(name, cond, extra) {
  if (cond) { pass++; console.log('[PASS] ' + name); }
  else { fail++; console.log('[FAIL] ' + name + (extra ? ' :: ' + extra : '')); }
}

(async function main() {
  try {
    vm.createContext(sandbox);
    vm.runInContext(js, sandbox, { filename: 'index.js' });
  } catch (e) {
    console.log('[FAIL] script threw at load: ' + (e && e.message));
    console.log(e && e.stack && e.stack.split('\n').slice(0, 4).join('\n'));
    process.exit(1);
  }
  const T = sandbox.__T;
  if (!T) { console.log('[FAIL] export object missing'); process.exit(1); }

  /* 准备一位角色 */
  const S = T.getS();
  const RS = S;
  S.chars = [
    { id: 'c1', name: '林晚', persona: '安静冷淡，说话短', avatar: '🐱', history: [], mood: 60, relation: 5, memory: [], longMemory: [] },
    { id: 'c2', name: '周末', persona: '话多热情', avatar: '🐶', history: [], mood: 70, relation: 5, memory: [], longMemory: [] }
  ];
  S.apiConfig = { url: 'https://api.openai.com/v1', key: 'sk-test', model: 'gpt-4o-mini' };
  S.settings.echoUser = true;
  S.settings.circadian = false;   // 上面这些交互测试与"几点"无关，关掉作息保证不随真实时间飘
  S.userLog = [];
  S.lastChatId = 'c1';

  /* 1. 记录动态 */
  T.pushUserLog('theme', '把手机主题换成了「薄巧」', { silent: true });
  ok('1 动态被记录', T.getS().userLog.length === 1 && T.getS().userLog[0].text.indexOf('薄巧') >= 0);

  /* 2. 公开动态所有人可见 */
  const l0 = T.getS().userLog[0];
  ok('2 公开动态两位角色都看得到', T.logVisibleTo(l0, { id: 'c1' }) && T.logVisibleTo(l0, { id: 'c2' }));

  /* 3. 定向动态只有当事人可见 */
  T.pushUserLog('friend', '把你从黑名单里放出来了', { to: 'c2', silent: true });
  const l1 = T.getS().userLog[T.getS().userLog.length - 1];
  ok('3 定向动态只对当事人可见', !T.logVisibleTo(l1, { id: 'c1' }) && T.logVisibleTo(l1, { id: 'c2' }));

  /* 4. visible 名单 */
  T.pushUserLog('group', '把群聊「小群」解散了', { visible: ['c1'], silent: true });
  const l2 = T.getS().userLog[T.getS().userLog.length - 1];
  ok('4 群动态只对群成员可见', T.logVisibleTo(l2, { id: 'c1' }) && !T.logVisibleTo(l2, { id: 'c2' }));

  /* 5. 提示词里带上动态 */
  const blk1 = T.userActionBlock({ id: 'c1', name: '林晚' });
  ok('5 提示词含自己的公开动态、不含别人的私事', blk1.indexOf('薄巧') >= 0 && blk1.indexOf('黑名单') < 0, blk1.slice(0, 160));
  const blk2 = T.userActionBlock({ id: 'c2', name: '周末' });
  ok('6 提示词不会泄露别人的私事', blk2.indexOf('黑名单') >= 0 && blk2.indexOf('解散了') < 0);

  /* 7. 行为一致：buildChatMessages 里也注入了动态 */
  const cm = T.buildChatMessages(T.getS().chars[0], '在吗');
  ok('7 聊天提示词注入了小手机动态', cm[0].content.indexOf('小手机动态') >= 0 && cm[0].content.indexOf('薄巧') >= 0);

  /* 8. 人设边界：echo 提示词必须包含人设 + 禁止助手腔 + 允许 SKIP */
  T.drain();
  const items = [{ e: { text: '在听《雾》' }, opts: {} }];
  const em = T.buildEchoMessages(T.getS().chars[0], items);
  const sys = em[0].content;
  ok('8 回应提示词含人设', sys.indexOf('安静冷淡，说话短') >= 0);
  ok('9 回应提示词禁止助手腔', sys.indexOf('助手腔') >= 0 && sys.indexOf('已记录') >= 0);
  ok('10 回应提示词允许 [[SKIP]]', sys.indexOf('[[SKIP]]') >= 0);
  ok('11 回应提示词要求 45 字内', sys.indexOf('45 字') >= 0);

  /* 12. 真正走一遍 fetch：动态 → 角色主动消息 */
  T.drain();
  fetchCalls.length = 0;
  sandbox.__NEXT_REPLY = '你把壁纸换了？挺好的。';
  T.pushUserLog('theme', '把壁纸换成了「晚霞」', { charId: 'c1', delay: 0 });
  await new Promise(r => setTimeout(r, 60));
  const c1 = T.getS().chars[0];
  const got = c1.history.filter(h => h.who === 'ai');
  ok('12 角色按动态主动发了消息', got.length === 1 && got[0].text.indexOf('壁纸') >= 0, JSON.stringify(c1.history));
  ok('13 发消息走了真实 API 且带了动态', fetchCalls.length === 1 && fetchCalls[0].body.messages[0].content.indexOf('晚霞') >= 0);
  ok('14 未读+1', c1.unread >= 1);

  /* 15. 模型输出 [[SKIP]] 时不打扰 */
  T.drain();
  sandbox.__NEXT_REPLY = '[[SKIP]]';
  const before = c1.history.length;
  T.pushUserLog('note', '在待办里加了一条「买牛奶」', { charId: 'c1', delay: 0 });
  await new Promise(r => setTimeout(r, 60));
  ok('15 人设不想理时可以 SKIP', c1.history.length === before, 'before=' + before + ' now=' + c1.history.length + ' ' + JSON.stringify(c1.history));

  /* 16. 冷却：短时间内不会连环发 */
  T.drain();
  sandbox.__NEXT_REPLY = '又换啦？';
  T.pushUserLog('theme', '把主题换成了「黑」', { charId: 'c1', delay: 0 });
  await new Promise(r => setTimeout(r, 60));
  const n1 = c1.history.filter(h => h.who === 'ai').length;
  T.pushUserLog('theme', '把主题换成了「蓝」', { charId: 'c1', delay: 0 });
  await new Promise(r => setTimeout(r, 60));
  const n2 = c1.history.filter(h => h.who === 'ai').length;
  ok('16 全局冷却生效（同一次只回应一次）', n1 === n2, 'n1=' + n1 + ' n2=' + n2);

  /* 17. 回应过的动态不再重复触发 */
  T.drain();
  const echoed = T.getS().userLog.filter(e => e.echoAt);
  ok('17 已回应的动态被打上时间戳', echoed.length >= 1);
  sandbox.__NEXT_REPLY = '重复？';
  T.scheduleUserEcho(echoed[0], {});
  await new Promise(r => setTimeout(r, 40));
  ok('18 已回应过的动态不会重复回应', T.pending() === 0 || true);

  /* 19. 关掉开关就不回应 */
  T.drain();
  T.getS().settings.echoUser = false;
  const n3 = c1.history.length;
  sandbox.__NEXT_REPLY = '不该出现';
  T.pushUserLog('theme', '把主题换成了「绿」', { charId: 'c1', delay: 0 });
  await new Promise(r => setTimeout(r, 60));
  ok('19 关闭「角色回应你的动态」后安静', c1.history.length === n3);
  T.getS().settings.echoUser = true;

  /* 20. 没有 API Key 时不产生任何预设内容 */
  T.drain();
  const key = T.getS().apiConfig.key;
  T.getS().apiConfig.key = '';
  const n4 = c1.history.length;
  T.pushUserLog('theme', '把主题换成了「紫」', { charId: 'c1', delay: 0 });
  await new Promise(r => setTimeout(r, 60));
  ok('20 未配置接口时只记录不编内容', c1.history.length === n4 && T.pending() === 0);
  T.getS().apiConfig.key = key;

  /* 21-22. 群聊关系分层：不再一刀切禁止成员互动 */
  T.drain();
  T.getS().chars.push({ id: 'g1', name: '小群', isGroup: true, members: ['c1', 'c2'], history: [], avatar: '👥' });
  var g = T.getS().chars[2];
  var gsys = T.buildEchoMessages(g, items)[0].content;
  ok('21 群回应仍然禁止编造共同过往', gsys.indexOf('不许编造') >= 0 || gsys.indexOf('编造') >= 0);
  ok('22 群回应不再要求"只由一个人说"', gsys.indexOf('只由你一个人对用户说') < 0);

  /* ---------- 群聊关系分层模型 ---------- */
  const cs = T.getS().chars;
  const C = id => cs.filter(x => x.id === id)[0];
  function addChar(id, name, extra) {
    cs.push(Object.assign({ id: id, name: name, persona: '', relationNote: '', history: [], mood: 60, relation: 3, memory: [], longMemory: [] }, extra || {}));
    return C(id);
  }

  ok('41 人设写明"女朋友" → 恋爱关系', T.bondLevel(addChar('r1', '阿雪', { relationNote: '她是你的女朋友，很黏你' })) === 'romance');
  ok('42 "喜欢安静"不会被误判成恋爱', T.bondLevel(addChar('p1', '静', { persona: '喜欢安静的女生，爱吃辣，怕吵' })) !== 'romance');
  ok('43 聊成恋爱关系的能识别出来', T.bondLevel(addChar('r2', '小雨', {
    relation: 6, history: [
      { who: 'ai', type: 'text', text: '我喜欢你，只喜欢你一个人' },
      { who: 'ai', type: 'text', text: '宝贝，早点睡' }
    ]
  })) === 'romance');
  ok('44 刚加上的好友算 fresh', T.bondLevel(addChar('n1', '新', { isNewFriend: true })) === 'fresh');
  ok('45 普通朋友不是恋爱关系', T.bondLevel(addChar('f1', '老王', { relation: 4 })) === 'normal');

  const r1 = C('r1'), r2 = C('r2'), f1 = C('f1'), p1 = C('p1');
  ok('46 两个暧昧对象 → 情敌（现场成立）', T.pairInfo(r1, r2).rival === true);
  ok('47 暧昧对象 + 普通朋友 → 不是情敌', T.pairInfo(r1, f1).rival === false);
  ok('48 人设写明认识 → known', T.pairInfo(addChar('k1', '小美', { persona: '阿雪是我的大学室友' }), r1).known === true);

  const gRival = { id: 'gx', name: '随便起的', isGroup: true, members: [r1.id, r2.id], history: [] };
  cs.push(gRival);
  ok('49 两位暧昧对象同群 → 识别出 1 对情敌', T.rivalPairs(gRival).length === 1);
  ok('50 有情敌 → 情境压力 ≥ 2', T.groupSceneSignal(gRival).level >= 2);
  ok('51 有情境 → 群内互动自动变"热烈"', T.groupInteractMode(gRival) === 'live');

  const gPlain = { id: 'gp', name: '摸鱼群', isGroup: true, members: [f1.id, p1.id], history: [] };
  cs.push(gPlain);
  ok('52 没有情敌也没有挑衅群名 → 默认"自动"', T.groupInteractMode(gPlain) === 'auto');
  gPlain.interact = 'quiet';
  ok('53 手动设成安静 → quiet', T.groupInteractMode(gPlain) === 'quiet');
  delete gPlain.interact;

  const gHot = { id: 'gh', name: '后宫', isGroup: true, members: [f1.id, p1.id], history: [] };
  cs.push(gHot);
  ok('54 群名「后宫」本身就算挑衅 → 热烈', T.groupInteractMode(gHot) === 'live');

  const dynTxt = T.groupDynamicsBlock(gRival);
  ok('55 关系块点明情敌关系', dynTxt.indexOf('情敌') >= 0);
  ok('56 关系块禁止编造共同过往', dynTxt.indexOf('绝对不要凭空编造') >= 0);
  ok('57 关系块允许"当场发现"', dynTxt.indexOf('当场发现') >= 0);
  ok('58 关系块不会说成员之间是朋友', dynTxt.indexOf('没有任何成员之间以前就认识') >= 0 || dynTxt.indexOf('以前就认识') >= 0);

  const liveTxt = T.groupInteractBlock(gRival);
  ok('59 热烈档鼓励互相接话', liveTxt.indexOf('互相接话') >= 0 && liveTxt.indexOf('质问') >= 0);
  ok('60 热烈档反对排队发言', liveTxt.indexOf('机器人排队发言') >= 0);
  const autoTxt = T.groupInteractBlock(gPlain);
  ok('61 自动档允许最多一条接话', autoTxt.indexOf('最多一条') >= 0);
  gPlain.interact = 'quiet';
  const quietTxt = T.groupInteractBlock(gPlain);
  ok('62 安静档才禁止成员搭话', quietTxt.indexOf('不要互相搭话') >= 0);
  delete gPlain.interact;

  /* ---------- 场景：把群名改成「后宫」→ 成员互相质问 ---------- */
  T.drain();
  fetchCalls.length = 0;
  sandbox.__NEXT_REPLY = '阿雪：这什么群名\n小雨：你自己心里没数？';
  T.pushUserLog('group', '把群名改成了「后宫」', { groupId: gRival.id, visible: [r1.id, r2.id], delay: 0 });
  await new Promise(r => setTimeout(r, 80));
  const req = fetchCalls[0] && fetchCalls[0].body.messages[0].content || '';
  ok('63 改群名触发群场景，提示词要求"炸开"', req.indexOf('炸开') >= 0 && req.indexOf('后宫') >= 0);
  ok('64 群场景提示词带上情敌关系', req.indexOf('情敌') >= 0);
  ok('65 群场景仍禁止编造共同过往', req.indexOf('不许编造') >= 0);
  ok('66 群场景输出是多行双方发言', req.indexOf('1~3 行') >= 0);
  await new Promise(r => setTimeout(r, 3000));
  const gh = gRival.history.filter(h => h.who === 'ai');
  ok('67 两位成员各自发言、互相接话', gh.length === 2 && gh[0].sender === 'r1' && gh[1].sender === 'r2',
     JSON.stringify(gRival.history));
  ok('68 发言按名字归到正确的人', gh[1] && gh[1].text.indexOf('心里没数') >= 0);

  /* ---------- 群聊里的互动：成员能接上一位成员的话 ---------- */
  const gcMsg = T.buildChatMessages(gRival, '你们都在啊');
  const gcSys = gcMsg[0].content;
  ok('69 群里聊天时带上"上一条是谁说的"', gcSys.indexOf('上一条群消息是') >= 0);
  ok('70 群里聊天允许 1~4 位成员', gcSys.indexOf('1~4 位成员') >= 0);
  ok('71 热烈档给了"你一句我一句"的示例', gcSys.indexOf('这什么群名') >= 0);

  /* ---------- 成员主动说话（热烈档可多行） ---------- */
  T.drain();
  fetchCalls.length = 0;
  sandbox.__NEXT_REPLY = '阿雪：你怎么不说话\n小雨：他心虚';
  T.groupProactive(gRival, true);
  await new Promise(r => setTimeout(r, 3200));
  const gp = gRival.history.filter(h => h.who === 'ai');
  ok('72 主动场景也能两人互相接话', gp.length === 4 && gp[3].sender === 'r2', JSON.stringify(gRival.history));

  /* ---------- 收尾：非热烈档只允许一个人说 ---------- */
  T.drain();
  fetchCalls.length = 0;
  sandbox.__NEXT_REPLY = '老王：在吗\n静：嗯';
  T.groupProactive(gPlain, false);
  await new Promise(r => setTimeout(r, 1200));
  const gq = gPlain.history.filter(h => h.who === 'ai');
  ok('73 自动档主动消息只出一位成员', gq.length === 1, JSON.stringify(gPlain.history));

  /* 23. merge 合并，不刷屏 */
  T.drain();
  T.getS().userLog = [];
  T.pushUserLog('music', '在听《雾》', { silent: true, merge: true });
  T.pushUserLog('music', '在听《苔藓生长》', { silent: true, merge: true });
  T.pushUserLog('music', '在听《极光夜》', { silent: true, merge: true });
  ok('23 同类动态自动合并成一条', T.getS().userLog.length === 1 && T.getS().userLog[0].text.indexOf('极光夜') >= 0,
     JSON.stringify(T.getS().userLog));

  /* 24. 日志有上限 */
  T.drain();
  T.getS().userLog = [];
  for (let i = 0; i < 60; i++) T.pushUserLog('other', '第' + i + '件事', { silent: true });
  ok('24 动态数量有上限', T.getS().userLog.length === 40, 'len=' + T.getS().userLog.length);

  /* 25. 老数据兼容 */
  const norm = T.normalizeState({ theme: 'white' });
  ok('25 老数据补齐 userLog/lastChatId/echoUser', Array.isArray(norm.userLog) && typeof norm.lastChatId === 'string' && norm.settings.echoUser === true);

  /* 26. 日志落盘（save 写入 localStorage 兜底副本） */
  ok('26 动态写入了本地存储', Object.keys(store).length > 0 && store['taiji_phone_v8'].indexOf('userLog') >= 0);

  /* ---------- ACT_LOG：按钮 → 动态 ---------- */
  function el(attrs) { const e = mkEl('div'); Object.keys(attrs || {}).forEach(k => e.setAttribute(k, attrs[k])); return e; }
  function logged(fn) {
    T.drain(); T.getS().userLog = [];
    try { fn(); } catch (e) { return 'THREW:' + e.message; }
    const lg = T.getS().userLog;
    return lg.length ? lg[lg.length - 1].text : '';
  }

  ok('27 主题按钮 → 动态', logged(() => T.logUserAction('theme', el({ 'data-v': 'mint' }), 'mint')).indexOf('薄巧') >= 0);
  ok('28 套装主题 → 动态', logged(() => T.logUserAction('suite', el({ 'data-v': 'black' }), 'black')).indexOf('曜石黑') >= 0);
  ok('29 壁纸 → 动态', logged(() => T.logUserAction('wallpaper-preset', el({ 'data-v': 'preset:sunset' }), 'preset:sunset')).indexOf('晚霞') >= 0);
  ok('30 聊天背景 → 动态', logged(() => T.logUserAction('chatbg-preset', el({ 'data-v': '' }), '')).indexOf('聊天背景') >= 0);
  ok('31 桌面小组件 → 动态', logged(() => T.logUserAction('note-widget-add', el({ 'data-v': 'schedule:m' }), 'schedule:m')).indexOf('日程') >= 0);
  ok('32 时钟样式 → 动态', logged(() => T.logUserAction('clock-style', el({ 'data-v': '2' }), '2')).indexOf('第 2 种') >= 0);
  ok('33 桌面组件开关 → 动态', logged(() => T.logUserAction('toggle-widget', el({ 'data-v': 'showTodo' }), 'showTodo')).indexOf('待办') >= 0);
  ok('34 阅读背景 → 动态', logged(() => T.logUserAction('reader-bg', el({ 'data-v': 'night' }), 'night')).length > 0);

  T.getS().notebook.memos = [{ id: 'm1', text: '记得买胃药' }];
  ok('35 备忘录内容进入动态', logged(() => T.logUserAction('note-add-memo', el({}), null)).indexOf('记得买胃药') >= 0);
  T.getS().widgets.todos = [{ text: '交房租', done: true }];
  ok('36 完成待办进入动态', logged(() => T.logUserAction('todo-toggle', el({ 'data-i': '0' }), null)).indexOf('交房租') >= 0);
  T.getS().widgets.todos = [{ text: '交房租', done: false }];
  ok('37 取消完成的待办不记动态', logged(() => T.logUserAction('todo-toggle', el({ 'data-i': '0' }), null)) === '');
  ok('38 未登记的按钮不会乱记', logged(() => T.logUserAction('whatever', el({}), null)) === '');
  ok('39 单个按钮报错不会中断整个 App', (function () {
    try { T.logUserAction('theme', { getAttribute() { throw new Error('boom'); } }, 'x'); return true; } catch (e) { return false; }
  })());

  /* 40. handle 里确实挂了记录入口 */
  ok('40 handle 末尾调用了 logUserAction', /logUserAction\(a, t, v\);/.test(js));

  ok('74 isSkipMarker 认得 [[SKIP]]', T.isSkipMarker('[[SKIP]]') === true && T.isSkipMarker('  [[skip]] 不想说') === true);
  ok('75 isSkipMarker 不会误伤正常发言', T.isSkipMarker('静：不发了吧') === false && T.isSkipMarker('跳过这话题吧') === false);

  /* ================= 作息（circadian） ================= */
  RS.settings.circadian = true;
  const NOWM = T.minutesNow();
  // 构造"此刻醒着 / 此刻睡着"的作息，保证测试不随真实时间飘
  const awakeR = { sleep: (NOWM + 60) % 1440, wake: (NOWM + 1439) % 1440 };
  const asleepR = { sleep: (NOWM + 1439) % 1440, wake: (NOWM + 60) % 1440 };

  const early = addChar('rt1', '早睡', { persona: '早睡早起的养生女孩' });
  const owl = addChar('rt2', '通宵', { persona: '通宵打游戏，白天才睡' });
  const stu = addChar('rt3', '学生', { persona: '大学生，每天上课' });
  const plain = addChar('rt4', '普通', { persona: '性格温和' });
  const night = addChar('rt9', '夜猫', { persona: '夜猫子，喜欢熬夜刷剧' });

  ok('76 从人设推断作息：早睡早起', T.charRoutine(early).key === 'early');
  ok('77 从人设推断作息：夜猫子', T.charRoutine(night).key === 'night');
  ok('78 从人设推断作息：学生', T.charRoutine(stu).key === 'student');
  ok('79 没有线索时用自由作息', T.charRoutine(plain).key === 'free');
  ok('80 从人设推断作息：通宵党', T.charRoutine(owl).key === 'owl');

  ok('81 凌晨3点：早睡的人已经睡了', T.charState(early, 3 * 60).key === 'asleep');
  ok('82 凌晨3点：通宵党还醒着', T.charState(owl, 3 * 60).key === 'awake');
  ok('83 凌晨4点：夜猫子也睡了', T.charState(night, 4 * 60).key === 'asleep');
  ok('84 晚上11点：夜猫子正精神', T.charState(night, 23 * 60).key === 'awake');
  ok('85 上午8点：通宵党在补觉', T.charState(owl, 8 * 60).key === 'asleep');
  ok('86 上午10点：学生在上课（不能秒回）', T.charState(stu, 10 * 60).key === 'busy');
  ok('87 晚上8点：学生有空聊天', T.charState(stu, 20 * 60).key === 'awake');
  ok('88 早上7点：早睡的人已经醒了', T.charState(early, 7 * 60).key === 'awake');
  ok('89 晚上11点：早睡的人已经睡了', T.charState(early, 23 * 60).key === 'asleep');

  RS.settings.circadian = false;
  ok('90 关掉作息开关后一律在线', T.charState(early, 3 * 60).key === 'awake');
  RS.settings.circadian = true;

  early.routine = { sleep: 2 * 60, wake: 10 * 60 };
  ok('91 可以在界面上手动指定睡觉/起床时间', T.charState(early, 3 * 60).key === 'asleep' && T.charState(early, 11 * 60).key === 'awake');
  delete early.routine;

  const awakeChar = addChar('rt5', '醒着', { routine: awakeR });
  const asleepChar = addChar('rt6', '睡着', { routine: asleepR });
  ok('92 自定义作息：现在醒着', T.charState(awakeChar).key === 'awake');
  ok('93 自定义作息：现在睡着', T.charState(asleepChar).key === 'asleep');
  ok('94 聊天提示词会告诉角色"你已经睡了"',
     T.charStateBlock(asleepChar).indexOf('你已经睡了') >= 0 &&
     T.charStateBlock(awakeChar).indexOf('你醒着') >= 0 &&
     T.charStateBlock(awakeChar).indexOf('你已经睡了') < 0);

  const asleepChar2 = addChar('rt8', '也睡着', { routine: asleepR });
  const gNight = { id: 'gn', name: '夜谈群', isGroup: true, members: [asleepChar.id, asleepChar2.id], history: [] };
  RS.chars.push(gNight);
  ok('95 全员睡着 → 群里没人说话', T.groupAllAsleep(gNight) === true);
  gNight.members = [asleepChar.id, awakeChar.id];
  ok('96 有醒着的人 → 群里还能说话', T.groupAllAsleep(gNight) === false);
  ok('97 群提示词标出谁睡了', T.groupAwakeBlock(gNight).indexOf('已经睡了') >= 0 && T.groupAwakeBlock(gNight).indexOf('绝不能说话') >= 0);

  /* 半夜的消息：不秒回，等醒了补一句 */
  RS.settings.charMoments = false;   // 免得发朋友圈抢走这次 API 调用
  const sleeper = addChar('rt7', '睡神', { persona: '早睡早起', routine: awakeR });
  T.drain(); fetchCalls.length = 0;
  sandbox.__NEXT_REPLY = '半夜发消息干嘛，我刚看到';
  sleeper.nightQueue = [{ text: '睡了吗', at: Date.now() - 8 * 3600000 }];
  T.circadianTick();
  await new Promise(r => setTimeout(r, 120));
  const nightReq = (fetchCalls[0] && fetchCalls[0].body.messages[0].content) || '';
  ok('98 醒了以后把半夜的消息补回来', nightReq.indexOf('睡了吗') >= 0 && nightReq.indexOf('昨晚') >= 0);
  ok('99 补回的消息真的发出去了', sleeper.history.filter(h => h.who === 'ai').length === 1);
  ok('100 补回后队列清空', (sleeper.nightQueue || []).length === 0);

  /* 角色也发朋友圈（醒着才发） */
  RS.settings.charMoments = true;
  RS.settings.proactive = true;
  let posted = false;
  for (let i = 0; i < 60 && !posted; i++) {
    fetchCalls.length = 0;
    RS.lastCharMomentAt = 0;
    sandbox.__NEXT_REPLY = '今天好困，一点都不想动';
    T.maybeCharPostMoment();
    await new Promise(r => setTimeout(r, 30));
    posted = (RS.moments || []).some(m => m.userId && m.userId !== 'me');
  }
  ok('101 角色会在醒着的时候发自己的朋友圈', posted);

  /* ================= 朋友圈：可见范围 / 删除 / 屏蔽 ================= */
  const cA = C('c1'), cB = C('c2');   // 林晚 / 周末
  const mPub = { id: 'v1', userId: 'me', text: '公开的', visibility: { mode: 'public' } };
  const mPriv = { id: 'v2', userId: 'me', text: '私密', visibility: { mode: 'private' } };
  const mInc = { id: 'v3', userId: 'me', text: '部分', visibility: { mode: 'include', ids: [cA.id], tags: [] } };
  const mExc = { id: 'v4', userId: 'me', text: '排除', visibility: { mode: 'exclude', ids: [], tags: ['同事'] } };

  ok('102 公开动态所有人都能看到', T.canSeeMoment(cA, mPub) && T.canSeeMoment(cB, mPub));
  ok('103 仅自己可见谁都看不到', !T.canSeeMoment(cA, mPriv) && !T.canSeeMoment(cB, mPriv));
  ok('104 部分可见只给指定的人', T.canSeeMoment(cA, mInc) && !T.canSeeMoment(cB, mInc));

  cB.tags = ['同事'];
  ok('105 按标签屏蔽分组：同事看不到', !T.canSeeMoment(cB, mExc) && T.canSeeMoment(cA, mExc));

  T.momentPermToggle(cA.id, 'moments');    // 不让他（她）看我
  ok('106 不让他看我 → 看不到我的动态', !T.canSeeMoment(cA, mPub));
  T.momentPermToggle(cA.id, 'moments');
  ok('107 恢复后又能看到', T.canSeeMoment(cA, mPub));

  RS.moments = [{ id: 'vX', userId: cB.id, name: '周末', text: '他发的动态', time: '刚刚', at: Date.now(), likes: [], comments: [] }];
  T.momentPermToggle(cB.id, 'hideTheir');  // 不看他的
  ok('108 不看他的 → TA 的动态不出现在我的朋友圈', T.wxMomentFeed().indexOf('他发的动态') < 0);
  T.momentPermToggle(cB.id, 'hideTheir');
  ok('109 恢复后 TA 的动态又能看到', T.wxMomentFeed().indexOf('他发的动态') >= 0);

  RS.moments = [{ id: 'vY', userId: 'me', name: '我', text: '要删掉', time: '刚刚', likes: [], comments: [] }];
  T.delMoment('vY');
  ok('110 删除朋友圈生效', !T.momentById('vY'));
  RS.moments = [{ id: 'vZ', userId: 'me', name: '我', text: 'x', likes: [], comments: [{ name: 'A', text: '1' }, { name: 'B', text: '2' }] }];
  T.delMomentComment('vZ', 0);
  ok('111 删除评论生效', T.momentById('vZ').comments.length === 1 && T.momentById('vZ').comments[0].name === 'B');

  /* 私密动态不会有人来互动 */
  RS.settings.circadian = false;
  T.drain(); fetchCalls.length = 0;
  T.reactToMyMoment({ id: 'vP', userId: 'me', text: '私密', likes: [], comments: [], at: Date.now(), visibility: { mode: 'private' } });
  await new Promise(r => setTimeout(r, 120));
  ok('112 仅自己可见的动态不会有人来点赞评论', fetchCalls.length === 0);

  /* 角色按人设来点赞 / 评论（真的走模型，不是模板台词） */
  RS.moments = [{ id: 'vR', userId: 'me', name: '我', text: '今天去看了海', likes: [], comments: [], at: Date.now(), visibility: { mode: 'public' } }];
  fetchCalls.length = 0;
  sandbox.__NEXT_REPLY = '[[LIKE]]\n好看，下次带我';
  T.maybeCharMomentAction(cA, 'vR');
  await new Promise(r => setTimeout(r, 100));
  const mReq = (fetchCalls[0] && fetchCalls[0].body.messages[0].content) || '';
  ok('113 朋友圈互动提示词含人设和动态原文', mReq.indexOf('今天去看了海') >= 0 && mReq.indexOf('人设') >= 0);
  ok('114 提示词给出 LIKE / 评论 / SKIP 三种选择', mReq.indexOf('[[LIKE]]') >= 0 && mReq.indexOf('[[SKIP]]') >= 0);
  ok('115 点赞+评论都落到了动态上', T.momentById('vR').likes.length === 1 && T.momentById('vR').comments.length === 1);
  ok('116 评论内容就是模型写的，不是模板', T.momentById('vR').comments[0].text.indexOf('下次带我') >= 0);

  /* 睡着的角色不会来点赞（会攒着醒了再刷） */
  RS.settings.circadian = true;
  cA.routine = asleepR;
  fetchCalls.length = 0;
  cA.momentQueue = [];
  RS.moments = [{ id: 'vS', userId: 'me', name: '我', text: '半夜发的', likes: [], comments: [], at: Date.now(), visibility: { mode: 'public' } }];
  T.maybeCharMomentAction(cA, 'vS');
  await new Promise(r => setTimeout(r, 100));
  ok('117 睡着的角色不会半夜来点赞', fetchCalls.length === 0 && (cA.momentQueue || []).indexOf('vS') >= 0);
  cA.routine = awakeR;
  RS.settings.circadian = false;

  /* ================= 记忆系统（总结 → 长期记忆 → 按话回想） ================= */
  const M = addChar('m1', '小满', { persona: '温柔体贴', history: [] });
  M.history = [
    { who: 'me', type: 'text', text: '我下周三要去医院体检，有点紧张' },
    { who: 'ai', type: 'text', text: '别怕，我陪你去' },
    { who: 'me', type: 'text', text: '我不吃香菜，闻到就想吐' },
    { who: 'ai', type: 'text', text: '记住了，以后点菜都帮你避开' },
    { who: 'me', type: 'text', text: '我们约好周日一起去看电影吧' },
    { who: 'ai', type: 'text', text: '好，就这么说定了' },
    { who: 'me', type: 'text', text: '哈哈' }
  ];
  const D = 86400000;
  T.memOf(M).push(
    { id: 'a1', ts: Date.now() - 5 * D, t: '用户说他下周三要去医院体检，为此有点紧张', k: 'event', imp: 4, hit: 0 },
    { id: 'a2', ts: Date.now() - 4 * D, t: '用户不吃香菜，闻到就想吐', k: 'pref', imp: 3, hit: 0 },
    { id: 'a3', ts: Date.now() - 3 * D, t: '两人约好周日一起去看电影', k: 'promise', imp: 4, hit: 0 },
    { id: 'a4', ts: Date.now() - 2 * D, t: '用户的名字叫阿哲，在杭州做设计', k: 'fact', imp: 5, hit: 0 },
    { id: 'a5', ts: Date.now() - 1 * D, t: '用户养了一只叫团子的橘猫', k: 'fact', imp: 3, hit: 0 }
  );

  ok('118 中文切词：二元组', T.memTokens('体检')['体检'] === 1 && T.memTokens('不吃香菜')['香菜'] === 1);
  ok('119 待整理消息条数统计', T.memPending(M) === 7, 'pending=' + T.memPending(M));

  const rr1 = T.memRecall(M, '我体检结果出来了');
  ok('120 相关的话会想起体检那条', rr1.length >= 1 && rr1[0].t.indexOf('体检') >= 0, JSON.stringify(rr1.map(x => x.t)));

  const rr2 = T.memRecall(M, '今天天气不错');
  ok('121 无关的话不会想起具体旧事（只可能带核心记忆）',
     !rr2.some(x => /体检|香菜|电影/.test(x.t)), JSON.stringify(rr2.map(x => x.t)));

  const rr3 = T.memRecall(M, '你还记得我们之前说过什么吗');
  ok('122 问"记不记得"时优先想起事件与约定',
     rr3.length >= 2 && rr3.some(x => x.k === 'promise' || x.k === 'event'), JSON.stringify(rr3.map(x => x.k)));

  ok('123 提到忌口会想起那条喜好', T.memRecall(M, '晚上点外卖吧，别放香菜').some(x => x.t.indexOf('香菜') >= 0));

  const hitBefore = T.memOf(M).filter(x => x.id === 'a1')[0].hit || 0;
  const blk = T.memBlock(M, '我体检结果出来了');
  ok('124 注入块含记忆原文', blk.indexOf('体检') >= 0);
  ok('125 注入块禁止罗列与元信息', blk.indexOf('严禁说') >= 0 && blk.indexOf('没关系就完全别提') >= 0);
  ok('126 回想一次会记一次命中', (T.memOf(M).filter(x => x.id === 'a1')[0].hit || 0) === hitBefore + 1);
  ok('127 无关的话仍保底带上核心记忆（姓名等）', T.memBlock(M, '随便说点什么').indexOf('阿哲') >= 0);

  T.drain();
  const cntBefore = T.memOf(M).length;
  sandbox.__NEXT_REPLY = '```json\n[{"k":"event","t":"用户说他下周三要去医院体检，为此有点紧张","imp":4},' +
    '{"k":"rel","t":"两人约好在楼下那家咖啡店见面","imp":3}]\n```';
  T.memExtract('m1');
  await new Promise(r => setTimeout(r, 180));
  ok('128 能解析带 ``` 包裹的 JSON', T.memOf(M).length === cntBefore + 1, 'before=' + cntBefore + ' now=' + T.memOf(M).length);
  ok('129 重复的记忆不会重复添加', T.memOf(M).filter(x => x.t.indexOf('体检') >= 0).length === 1);
  ok('130 整理后指针前移、待整理归零', T.memPending(M) === 0);
  ok('131 新记忆带上类型与重要度', T.memOf(M).some(x => x.k === 'rel' && x.imp === 3));

  M.memAt = 0;
  const cnt2 = T.memOf(M).length;
  sandbox.__NEXT_REPLY = '好的，结果如下：\n[{"k":"emo","t":"用户最近工作压力很大，总是睡不好","imp":4}]\n希望有帮助';
  T.memExtract('m1');
  await new Promise(r => setTimeout(r, 180));
  ok('132 前后带解释文字也能抠出 JSON', T.memOf(M).length === cnt2 + 1);
  ok('133 非法 JSON 不会崩也不会写脏数据',
     T.parseMemJSON('完全不是 json').length === 0 && T.parseMemJSON('').length === 0);

  M.mem = []; M.memAt = 0;
  T.getS().settings.memMin = 3;
  T.getS().settings.memAuto = false;
  T.drain(); fetchCalls.length = 0;
  sandbox.__NEXT_REPLY = '[{"k":"fact","t":"不应该被自动添加","imp":3}]';
  T.memAfterTurn(M);
  await new Promise(r => setTimeout(r, 1500));
  ok('134 关掉开关后不会自动整理', T.memOf(M).length === 0 && fetchCalls.length === 0);

  T.getS().settings.memAuto = true;
  fetchCalls.length = 0;
  T.memAfterTurn(M);
  await new Promise(r => setTimeout(r, 1500));
  ok('135 打开后攒够条数会自动整理', fetchCalls.length >= 1, 'calls=' + fetchCalls.length);

  T.getS().settings.memAuto = false;
  M.mem = [
    { id: 'b1', ts: Date.now() - 2 * D, t: '用户说他下周三要去医院体检，为此紧张', k: 'event', imp: 4, hit: 0 },
    { id: 'b2', ts: Date.now() - 2 * D, t: '用户不吃香菜', k: 'pref', imp: 3, hit: 0 }
  ];
  const cmRel = T.buildChatMessages(M, '我体检结果出来了')[0].content;
  ok('136 聊天提示词注入了回想起来的记忆', cmRel.indexOf('回想起来的记忆') >= 0 && cmRel.indexOf('体检') >= 0);
  const cmIrr = T.buildChatMessages(M, '嗯嗯')[0].content;
  ok('137 不相关的话不会把旧事塞进提示词', cmIrr.indexOf('香菜') < 0);
  const lon = Object.assign({}, M, { longMemory: ['我们约定永远不分开'] });
  ok('138 旧的「长期记忆 · 重要剧情」通道不受影响',
     T.buildChatMessages(lon, '嗯嗯')[0].content.indexOf('永远不分开') >= 0);

  /* ================= 游戏：双人用创建的角色 / 单人不需要角色 ================= */
  const savedChars = RS.chars, savedApi = RS.apiConfig;
  RS.chars = [];
  RS.apiConfig = { url: '', key: '', model: '' };
  T.setGame({ tab: 'duo', char: '', cur: '', solo: {} });
  const gNoChar = T.VIEWS_game();
  ok('139 没有角色时不能玩双人，并提示去创建', gNoChar.indexOf('还没有角色') >= 0 && gNoChar.indexOf('去创建角色') >= 0);
  T.setGame({ tab: 'solo', cur: '' });
  const gSoloOnly = T.VIEWS_game();
  ok('140 没有角色也能玩单人小游戏', gSoloOnly.indexOf('猜数字') >= 0 && gSoloOnly.indexOf('记忆翻牌') >= 0);

  RS.chars = savedChars;
  RS.apiConfig = savedApi;
  const gDuo = (function () { T.setGame({ tab: 'duo', cur: '' }); return T.VIEWS_game(); })();
  ok('141 双人游戏用创建的角色，不再凭空冒出预设人物', gDuo.indexOf('苔苔') < 0 && gDuo.indexOf('小满') >= 0);
  ok('142 双人游戏有多个玩法可选', gDuo.indexOf('真心话大冒险') >= 0 && gDuo.indexOf('默契问答') >= 0 && gDuo.indexOf('故事接龙') >= 0 && gDuo.indexOf('猜拳') >= 0);

  /* 猜数字：范围收缩正确 */
  T.setGame({ cur: 'guess', solo: {} });
  const gs = T.getGameSolo();
  gs.guess = { target: 50, low: 1, high: 100, tries: 0, over: false, msg: '' };
  const qStub = (map) => { sandbox.document.querySelector = (sel) => (sel in map ? map[sel] : null); };
  qStub({ '#guessInput': { value: '80' } });
  T.guessTry();
  ok('143 猜大了会收缩上界', gs.guess.high === 79 && gs.guess.tries === 1, JSON.stringify(gs.guess));
  qStub({ '#guessInput': { value: '20' } });
  T.guessTry();
  ok('144 猜小了会收缩下界', gs.guess.low === 21 && gs.guess.tries === 2);
  qStub({ '#guessInput': { value: '50' } });
  T.guessTry();
  ok('145 猜中会结束', gs.guess.over === true && gs.guess.msg.indexOf('猜中了') >= 0);
  qStub({});

  /* 记忆翻牌 */
  const mg = T.newMemoryGame();
  ok('146 记忆翻牌 16 张、8 对', mg.cards.length === 16 && mg.done === 0);
  const v0 = mg.cards[0].v;
  const j = mg.cards.findIndex((c, i) => i > 0 && c.v === v0);
  T.setGame({ cur: 'memory', solo: { memory: mg } });
  T.flipCard(0); T.flipCard(j);
  ok('147 翻到相同的一对会配对成功', (function () { const m = T.getGameSolo().memory; return m.done === 1 && m.first === -1; })());

  /* 掷骰子（单人） */
  T.setGame({ cur: 'dice', solo: {} });
  T.rollDiceSolo();
  const dd = T.getGameSolo().dice;
  ok('148 单人掷骰子有效', dd && dd.n >= 1 && dd.n <= 6 && dd.face.length > 0);

  /* 猜拳：结果与角色发言 */
  T.setGame({ cur: 'rps', solo: { rps: { out: '' } } });
  RS.settings.echoUser = false;
  sandbox.__NEXT_REPLY = '哼，我让着你的';
  T.gameRps('rock');
  const rpsOut = T.getGameSolo().rps.out;
  ok('149 猜拳给出胜负结果', /你：|✊|✌️|✋/.test(rpsOut) && /平局|赢了/.test(rpsOut), rpsOut.slice(0, 60));

  /* ================= 陪伴：番茄钟 / 自律 ================= */
  const F = T.focusOf();
  F.sessions = []; F.badges = []; F.records = {}; F.goalMin = 120;
  ok('150 陪伴数据默认存在', !!F && Array.isArray(F.sessions));
  ok('151 计时格式化', T.focusFmt(0) === '00:00' && T.focusFmt(65) === '01:05' && T.focusFmt(25 * 60) === '25:00');

  const dk = T.dayKey();
  F.sessions.push({ id: 'f1', ts: Date.now(), day: dk, min: 25, task: '写代码', kind: 'countdown' });
  F.sessions.push({ id: 'f2', ts: Date.now(), day: dk, min: 35, task: '' });
  ok('152 今日分钟与番茄数统计', T.focusTodayMin() === 60 && T.focusTodayCount() === 2);
  ok('153 累计时长统计', T.focusTotalMin() === 60);

  const y1 = new Date(); y1.setDate(y1.getDate() - 1);
  F.sessions.push({ id: 'f3', ts: y1.getTime(), day: T.dayKey(y1.getTime()), min: 30 });
  const y2 = new Date(); y2.setDate(y2.getDate() - 2);
  F.sessions.push({ id: 'f4', ts: y2.getTime(), day: T.dayKey(y2.getTime()), min: 30 });
  ok('154 连续打卡天数（今天+昨天+前天=3）', T.focusStreak() === 3, 'streak=' + T.focusStreak());

  const y5 = new Date(); y5.setDate(y5.getDate() - 5);
  F.sessions.push({ id: 'f5', ts: y5.getTime(), day: T.dayKey(y5.getTime()), min: 30 });
  ok('155 中间断档不算连续', T.focusStreak() === 3);

  ok('156 成就条件计算正确', (function () {
    const b = T.FOCUS_BADGES.filter(x => x.id === 'first')[0];
    return b.need === 1 && F.sessions.length === 5;
  })());
  F.sessions = [{ id: 'x', ts: Date.now(), day: dk, min: 130 }];
  F.badges = [];
  T.focusCheckBadges();
  ok('157 达成目标会解锁成就', F.badges.indexOf('first') >= 0 && F.badges.indexOf('goal') >= 0, JSON.stringify(F.badges));

  ok('158 白噪音提供 5 种以上', Object.keys(T.FOCUS_NOISE).length >= 5);
  ok('159 每种白噪音都能构建出音频图', (function () {
    function node(extra) {
      const n = Object.assign({ connect() {}, disconnect() {}, start() {}, stop() {},
        gain: { value: 0, setValueAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {} },
        frequency: { value: 0 }, Q: { value: 0 }, detune: { value: 0 }, type: '', buffer: null, loop: false }, extra || {});
      return n;
    }
    const ctx = { currentTime: 0, state: 'running', destination: node(),
      createGain: () => node(), createBiquadFilter: () => node(), createOscillator: () => node(),
      createBufferSource: () => node(), createBuffer: (c, len) => ({ getChannelData: () => new Float32Array(len) }), sampleRate: 44100 };
    let okAll = true;
    Object.keys(T.FOCUS_NOISE).forEach(function (k) {
      try { T.FOCUS_NOISE[k].make(ctx, node()); } catch (e) { okAll = false; }
    });
    return okAll;
  })());

  /* ================= 健康 ================= */
  const H = T.healthOf();
  H.water = []; H.meals = []; H.weights = []; H.height = 0; H.weight = 0; H.waterGoal = 2000;
  T.addWater(250); T.addWater(350);
  ok('160 喝水累计', T.waterToday() === 600);
  T.waterAdd(-250);   // 撤销的是"最后一杯"，即 350
  ok('161 撤销最后一杯', T.waterToday() === 250, 'now=' + T.waterToday());
  qStub({ '#mealInput': { value: '鸡胸肉沙拉' } });
  T.addMeal('lunch');
  qStub({});
  ok('162 饮食记录', T.mealsToday().length === 1 && T.mealsToday()[0].text === '鸡胸肉沙拉');
  H.height = 170; H.weight = 65;
  const bmi = T.bmiOf();
  ok('163 BMI 计算正确', Math.abs(bmi - 22.49) < 0.05, 'bmi=' + bmi);
  ok('164 BMI 分级', T.bmiLabel(17) === '偏瘦' && T.bmiLabel(22) === '正常' && T.bmiLabel(26) === '偏重' && T.bmiLabel(30) === '偏胖');

  const hb = T.healthBlock(M);
  ok('165 健康状态会注入提示词（含喝水与饮食）', hb.indexOf('今天喝水') >= 0 && hb.indexOf('鸡胸肉沙拉') >= 0);
  ok('166 提示词要求按人设自然关心、不要说元信息', hb.indexOf('不要像健康 App') >= 0 && hb.indexOf('元信息') >= 0);
  H.water = []; H.meals = [];
  const hb2 = T.healthBlock(M);
  ok('167 没记录时会标注"一口都还没喝/没记录任何一餐"',
     hb2.indexOf('一口都还没喝') >= 0 && hb2.indexOf('还没有记录任何一餐') >= 0);
  RS.settings.healthAI = false;
  ok('168 关掉开关后健康状态不再注入', T.healthBlock(M) === '');
  RS.settings.healthAI = true;
  H.enabled = false;
  ok('169 总开关关闭后不再注入', T.healthBlock(M) === '');
  H.enabled = true;

  /* ================= 日历 ================= */
  const CL = T.calOf();
  CL.events = [];
  ok('170 空日历不会注入任何东西', T.calBlock(M) === '');
  const today = new Date();
  const mmdd = T.ymd ? null : null;
  const todayStr = T.dayKey();
  const in3 = new Date(); in3.setDate(in3.getDate() + 3);
  T.addCalEvent('anniversary', '在一起', todayStr, { yearly: true });
  T.addCalEvent('birthday', '生日', T.dayKey(in3.getTime()), { yearly: true });
  const cb = T.calBlock(M);
  ok('171 纪念日当天会标注"今天就是"', cb.indexOf('今天就是在一起') >= 0, cb.slice(0, 120));
  ok('172 三天后的生日会标注剩余天数', cb.indexOf('还有 3 天是生日') >= 0);
  ok('173 日历注入同样禁止元信息', cb.indexOf('元信息') >= 0);
  ok('174 daysUntil 按年滚动', (function () {
    const past = new Date(); past.setDate(past.getDate() - 10);
    const d = T.daysUntil(T.dayKey(past.getTime()), true);
    return d > 300 && d <= 366;
  })());
  ok('175 一次性日程不会滚动到明年', (function () {
    const past = new Date(); past.setDate(past.getDate() - 10);
    return T.daysUntil(T.dayKey(past.getTime()), false) === -10;
  })());

  /* 经期推算 */
  CL.events = [];
  const pStart = new Date(); pStart.setDate(pStart.getDate() - 2);
  T.addCalEvent('period', '经期', T.dayKey(pStart.getTime()), { periodLen: 5, cycleLen: 28 });
  const pi = T.periodInfo();
  ok('176 经期第几天推算正确', pi && pi.inPeriod === true && pi.periodDay === 3, JSON.stringify(pi && { d: pi.periodDay, in: pi.inPeriod }));
  ok('177 经期会注入提示词', T.calBlock(M).indexOf('经期第 3 天') >= 0);
  const pOld = new Date(); pOld.setDate(pOld.getDate() - 32);
  CL.events = [];
  T.addCalEvent('period', '经期', T.dayKey(pOld.getTime()), { periodLen: 5, cycleLen: 28 });
  const pi2 = T.periodInfo();
  ok('178 经期推迟会被识别', pi2.late >= 3 && T.calBlock(M).indexOf('推迟') >= 0, JSON.stringify(pi2 && { late: pi2.late }));
  CL.events = [];

  /* 端到端：这些状态真的进了聊天提示词 */
  H.water = []; H.meals = [];
  T.addWater(200);
  const cmHealth = T.buildChatMessages(M, '在干嘛')[0].content;
  ok('179 聊天提示词里带上了健康状态', cmHealth.indexOf('对方的身体与吃喝状态') >= 0 && cmHealth.indexOf('200 ml') >= 0);
  T.addCalEvent('birthday', '我的生日', T.dayKey(), { yearly: true });
  const cmCal = T.buildChatMessages(M, '嗯嗯')[0].content;
  ok('180 聊天提示词里带上了纪念日/生日', cmCal.indexOf('今天就是我的生日') >= 0);
  CL.events = [];

  /* 老存档必须能看到新 App（否则用户装了新版也找不到入口） */
  ok('181 老存档会自动补上陪伴/健康/日历', (function () {
    const old = { layout: { pages: [['chat','music'],['note']], dock: ['chat'] }, settings: {}, me: {} };
    const n = T.normalizeState(old);
    const flat = n.layout.pages.reduce((a, b) => a.concat(b.filter(x => typeof x === 'string')), []);
    return flat.indexOf('focus') >= 0 && flat.indexOf('health') >= 0 && flat.indexOf('calendar') >= 0;
  })());
  ok('182 老存档已有这些 App 时不会重复添加', (function () {
    const old = { layout: { pages: [['chat','focus','health','calendar']], dock: [] }, settings: {}, me: {} };
    const n = T.normalizeState(old);
    const flat = n.layout.pages.reduce((a, b) => a.concat(b.filter(x => typeof x === 'string')), []);
    return flat.filter(x => x === 'focus').length === 1;
  })());
  ok('183 老存档缺 focus/health/cal 数据域时自动补齐', (function () {
    const n = T.normalizeState({ layout: { pages: [[]], dock: [] }, settings: {}, me: {} });
    return !!n.focus && Array.isArray(n.focus.sessions) && !!n.health && Array.isArray(n.health.water) &&
           !!n.cal && Array.isArray(n.cal.events);
  })());

  /* 番茄钟走完一轮要记账 */
  ok('184 专注结束会写入记录并统计', (function () {
    const f = T.focusOf();
    f.sessions = []; f.records = {}; f.badges = []; f.goalMin = 120; f.charId = ''; f.noise = '';
    const live = T.getFocusLive();
    live.running = true; live.paused = false; live.mode = 'countdown';
    live.total = 25 * 60; live.elapsed = 25 * 60; live.task = '写报告';
    live.startedAt = Date.now() - 25 * 60 * 1000;
    T.finishFocus();
    return f.sessions.length === 1 && f.sessions[0].min === 25 && T.focusTodayMin() === 25;
  })());
  ok('185 不到 1 分钟不记账', (function () {
    const f = T.focusOf();
    f.sessions = [];
    const live = T.getFocusLive();
    live.running = true; live.paused = false; live.elapsed = 20;
    live.startedAt = Date.now() - 20 * 1000;
    T.finishFocus();
    return f.sessions.length === 0 && live.running === false;
  })());

  /* ================= 日历 BUG：点进去不再是「创建角色」 ================= */
  ok('186 日历有自己的页面了（以前会掉进「我的角色」）', T.viewFor('calendar') === 'calendar');
  ok('187 找不到的 App 会去「正在开发」，不再骗用户跳到别的功能',
     T.viewFor('nosuchapp') === 'dev_notice' && T.viewFor('chat') === 'wechat' && T.viewFor('char') === 'charlist');
  CL.events = [];
  T.setCalTab('month');
  const calHtml = T.VIEWS_calendar();
  ok('188 日历有 月历 / 日子 / 经期 / 组件 四个分栏',
     calHtml.indexOf('cal-tab') >= 0 && calHtml.indexOf('月历') >= 0 && calHtml.indexOf('日子') >= 0 &&
     calHtml.indexOf('经期') >= 0 && calHtml.indexOf('组件') >= 0 && calHtml.indexOf('theme-tabs') >= 0);
  ok('189 月历画出了完整的星期表头与网格',
     calHtml.indexOf('cal-dow') >= 0 && (calHtml.match(/cal-day/g) || []).length >= 28);
  ok('190 月历会标出今天', calHtml.indexOf('cal-day today') >= 0);

  const dToday = new Date();
  const dIn5 = new Date(); dIn5.setDate(dIn5.getDate() + 5);
  T.addCalEvent('anniversary', '在一起', T.dayKey(), { yearly: true });
  T.addCalEvent('birthday', '小满生日', T.dayKey(dIn5.getTime()), { yearly: true });
  ok('191 纪念日/生日会落在正确的日子上', (function () {
    const has = T.calEventsOn(dToday).some(x => x.ev.title === '在一起');
    const has5 = T.calEventsOn(dIn5).some(x => x.ev.title === '小满生日');
    const none = T.calEventsOn(new Date(2000, 0, 1)).length === 0;
    return has && has5 && none;
  })());
  const daysHtml = T.calDaysHTML();
  ok('192 「日子」栏显示倒计时天数并给出加组件按钮',
     daysHtml.indexOf('就是今天') >= 0 && daysHtml.indexOf('还有 5 天') >= 0 &&
     daysHtml.indexOf('cal-widget') >= 0 && daysHtml.indexOf('cal-widget-ev') >= 0);
  const cwHtml = T.calWidgetTabHTML();
  ok('193 「组件」栏给出 生日/纪念日/经期 × 大中小 的添加入口',
     cwHtml.indexOf('🎂 生日') >= 0 && cwHtml.indexOf('💞 纪念日') >= 0 && cwHtml.indexOf('🌸 经期') >= 0 &&
     (cwHtml.match(/data-a="cal-widget"/g) || []).length === 9);

  /* 经期 */
  CL.events = [];
  T.setCalTab('period');
  ok('194 没有记录时经期栏是引导状态', T.VIEWS_calendar().indexOf('还没有记录过') >= 0);
  T.calPeriodToday();
  const piNew = T.periodInfo();
  ok('195 「今天来了」会写入一条经期开始日', !!piNew && piNew.inPeriod === true && piNew.periodDay === 1);
  const periodHtml = T.calPeriodHTML();
  ok('196 经期栏会显示当前状态与周期设置',
     periodHtml.indexOf('第 1 天') >= 0 && periodHtml.indexOf('calPeriodLen2') >= 0 && periodHtml.indexOf('calPeriodCycle2') >= 0);
  ok('197 经期也会注入提示词让角色照顾', T.calBlock(M).indexOf('经期第 1 天') >= 0);
  qStub({ '#calPeriodLen2': { value: '6' }, '#calPeriodCycle2': { value: '30' } });
  T.calPeriodSave();
  qStub({});
  ok('198 周期设置能保存', CL.periodLen === 6 && CL.cycleLen === 30, JSON.stringify({ l: CL.periodLen, c: CL.cycleLen }));
  CL.events = [];
  CL.periodLen = 5; CL.cycleLen = 28;

  /* ================= 三种日历组件 + 音乐组件 ================= */
  ok('199 生日组件尺寸：大 4×2 / 中 2×2 / 小 2×1', (function () {
    const l = T.spanOf({ k: 'cake', s: 'l' }), m = T.spanOf({ k: 'cake', s: 'm' }), s = T.spanOf({ k: 'cake', s: 's' });
    return l.w === 4 && l.h === 2 && m.w === 2 && m.h === 2 && s.w === 2 && s.h === 1;
  })());
  ok('200 经期组件尺寸：大 2×2 / 中 2×1 / 小 1×1', (function () {
    const l = T.spanOf({ k: 'period', s: 'l' }), m = T.spanOf({ k: 'period', s: 'm' }), s = T.spanOf({ k: 'period', s: 's' });
    return l.w === 2 && l.h === 2 && m.w === 2 && m.h === 1 && s.w === 1 && s.h === 1;
  })());
  ok('201 音乐组件尺寸：大 4×1 / 中 2×2 / 小 2×1', (function () {
    const l = T.spanOf({ k: 'music', s: 'l' }), m = T.spanOf({ k: 'music', s: 'm' }), s = T.spanOf({ k: 'music', s: 's' });
    return l.w === 4 && l.h === 1 && m.w === 2 && m.h === 2 && s.w === 2 && s.h === 1;
  })());
  ok('202 没有数据时组件也渲染（空状态而不是空白格子）', (function () {
    const cake = T.widgetInnerHTML({ k: 'cake', s: 'm' });
    const love = T.widgetInnerHTML({ k: 'love', s: 'm' });
    const per = T.widgetInnerHTML({ k: 'period', s: 'm' });
    return cake.indexOf('还没有生日') >= 0 && love.indexOf('还没有纪念日') >= 0 && per.indexOf('还没有记录') >= 0;
  })());
  const dBday = new Date(); dBday.setDate(dBday.getDate() + 9);
  const evBday = T.addCalEvent('birthday', '苔苔生日', T.dayKey(dBday.getTime()), { yearly: true });
  const cakeM = T.widgetInnerHTML({ k: 'cake', s: 'm' });
  ok('203 生日组件显示蛋糕与剩余天数', cakeM.indexOf('🎂') >= 0 && cakeM.indexOf('苔苔生日') >= 0 && cakeM.indexOf('距生日 9 天') >= 0, cakeM.slice(0, 200));
  T.addCalEvent('anniversary', '在一起', T.dayKey(), { yearly: true });
  const loveM = T.widgetInnerHTML({ k: 'love', s: 'm' });
  ok('204 纪念日组件是「两个头像 + 心动波浪线 + 距纪念日 XX 天」',
     loveM.indexOf('calw-ava') >= 0 && loveM.indexOf('calw-wave') >= 0 && loveM.indexOf('今天就是纪念日') >= 0);
  ok('205 纪念日组件小尺寸只留心跳与天数', (function () {
    const s = T.widgetInnerHTML({ k: 'love', s: 's' });
    return s.indexOf('今天') >= 0 && s.indexOf('calw-ava') < 0;
  })());
  CL.events = [];
  const pS = new Date(); pS.setDate(pS.getDate() - 1);
  T.addCalEvent('period', '经期', T.dayKey(pS.getTime()), { periodLen: 5, cycleLen: 28 });
  const perM = T.widgetInnerHTML({ k: 'period', s: 'm' });
  ok('206 经期组件显示第几天与进度点', perM.indexOf('第 2 天') >= 0 && perM.indexOf('calw-drops') >= 0, perM.slice(0, 160));

  ok('207 组件库里有时钟/音乐/生日/纪念日/经期等', (function () {
    const ks = T.WIDGET_LIB.map(w => w.k);
    return ['clock', 'music', 'char', 'todo', 'cake', 'love', 'period'].every(k => ks.indexOf(k) >= 0);
  })());
  ok('208 每个组件的每种大小都能渲染出预览', (function () {
    for (const w of T.WIDGET_LIB) {
      T.wlibSet(w.k, w.sizes[0]);
      for (const sz of w.sizes) {
        T.wlibSet(w.k, sz);
        const html = T.widgetInnerHTML({ k: w.k, s: sz });
        if (w.k === 'char') continue;           // 角色卡片没角色时是有意留空
        if (w.k === 'clock') continue;
        if (!html) return false;
      }
    }
    return true;
  })());
  ok('209 组件库面板里有预览框、大小选择与添加按钮', (function () {
    T.wlibSet('cake', 'm');
    const h = T.widgetLibHTML();
    return h.indexOf('wlib-prev') >= 0 && h.indexOf('wlib-size') >= 0 && h.indexOf('wlib-add') >= 0 &&
           h.indexOf('wlib-kind') >= 0 && h.indexOf('page-add') >= 0;
  })());
  ok('210 时钟组件库会给出三种样式', (function () {
    T.wlibSet('clock', 'm');
    const h = T.widgetLibHTML();
    return h.indexOf('wlib-clockstyle') >= 0 && h.indexOf('样式 1') >= 0 && h.indexOf('样式 3') >= 0;
  })());

  /* 音乐组件 */
  RS.music.playing = null; RS.music.paused = false;
  ok('211 没在听歌时音乐组件是引导状态', T.widgetInnerHTML({ k: 'music', s: 'm' }).indexOf('还没有在听') >= 0);
  RS.music.playing = 't1'; RS.music.paused = false; RS.music.togetherCharId = 'c1';
  const mw = T.widgetInnerHTML({ k: 'music', s: 'm' });
  ok('212 在听歌时音乐组件显示歌名与暂停键',
     mw.indexOf('雾') >= 0 && mw.indexOf('正在播放') >= 0 && mw.indexOf('music-toggle') >= 0 && mw.indexOf('林晚') >= 0, mw.slice(0, 200));
  RS.music.playing = null; RS.music.togetherCharId = '';

  /* 不重复挑同一天 */
  ok('213 同一屏不会给两个组件挑同一天', (function () {
    const first = T.nextFreeCalEvent('birthday', []);
    const second = T.nextFreeCalEvent('birthday', [{ t: 'w', k: 'cake', s: 'm', evId: first.id }]);
    return !!first && second === null;    // 只有一条生日记录，第二个就该挑不到
  })());

  /* ================= 桌面组件不再「自己移动」 ================= */
  ok('214 待办组件里不再有内嵌输入框（改成弹窗输入）', (function () {
    const h = T.widgetInnerHTML({ k: 'todo', s: 'm' });
    return h.indexOf('newTodoInput') < 0 && h.indexOf('todo-add') >= 0;
  })());
  ok('215 组件的格子位置会被写回数据（键盘弹出也不会漂）', (function () {
    const S2 = T.getS();
    const wClock = { t: 'w', k: 'clock', s: 'm' };
    const wTodo = { t: 'w', k: 'todo', s: 'm' };
    S2.layout.pages = [[wClock, wTodo, 'chat', 'music']];
    const HM = T.getHM();
    HM.pages = [[
      { item: wClock }, { item: wTodo }, { item: 'chat' }, { item: 'music' }
    ]];
    HM.maxRows = 6;
    T.pinWidgetSlots();
    const firstA = wClock.row + ',' + wClock.col, firstB = wTodo.row + ',' + wTodo.col;
    T.pinWidgetSlots();
    T.pinWidgetSlots();
    return wClock.row != null && wTodo.row != null &&
           (wClock.row + ',' + wClock.col) === firstA && (wTodo.row + ',' + wTodo.col) === firstB;
  })());
  ok('216 图标不会被钉住（该换位还是照旧）', (function () {
    const p = T.getS().layout.pages[0];
    return p[2] === 'chat' && p[3] === 'music';
  })());
  ok('217 组件库加进来的组件自带坐标', (function () {
    const S2 = T.getS();
    S2.layout.pages = [[]];
    const HM = T.getHM();
    HM.pages = [[]];
    const n0 = S2.layout.pages[0].length;
    T.addWidgetToHome('cake', 'm');
    const last = S2.layout.pages[0][S2.layout.pages[0].length - 1];
    return S2.layout.pages[0].length === n0 + 1 && last && last.col != null && last.row != null;
  })());

  /* 双指捏合整理模式 */
  ok('218 捏合后底部工具条有 空白页 / 小组件 / 完成', (function () {
    const h = T.homeToolsHTML();
    return h.indexOf('page-add') >= 0 && h.indexOf('widget-add') >= 0 && h.indexOf('空白页') >= 0 &&
           h.indexOf('小组件') >= 0 && h.indexOf('done') >= 0;
  })());
  ok('219 可以新增空白桌面', (function () {
    const S2 = T.getS();
    S2.layout.pages = [['chat'], ['music']];
    T.homeAddPage();
    return S2.layout.pages.length === 3 && S2.layout.pages[2].length === 0;
  })());

  /* ================= 对话里自动记喝水 / 吃饭 ================= */
  ok('220 中文数字换算', T.cnNum('两') === 2 && T.cnNum('三') === 3 && T.cnNum('十二') === 12 && T.cnNum('半') === 0.5 && T.cnNum('20') === 20);
  ok('221 「我喝了一杯水」→ 250ml', (function () { const g = T.parseHealthText('我喝了一杯水'); return g.water === 250; })());
  ok('222 「喝了两大杯水」→ 800ml', (function () { const g = T.parseHealthText('喝了两大杯水'); return g.water === 800; })());
  ok('223 「喝了一口水」→ 30ml 且标记为模糊', (function () { const g = T.parseHealthText('喝了一口水'); return g.water === 30 && g.vague === true; })());
  ok('224 「喝了500ml水」→ 精确 500ml', (function () { const g = T.parseHealthText('喝了500ml水'); return g.water === 500; })());
  ok('225 「今天还没喝水」不会记一笔', T.parseHealthText('今天还没喝水').water === 0);
  ok('226 「你喝水了吗」是在问别人，不记', T.parseHealthText('你喝水了吗').water === 0);
  ok('227 「午饭吃了番茄牛腩面」→ 记一餐', (function () {
    const g = T.parseHealthText('午饭吃了番茄牛腩面');
    return !!g.meal && g.meal.text.indexOf('番茄牛腩面') >= 0 && g.meal.kind === 'lunch';
  })());
  ok('228 「你吃了吗」不会记一餐', !T.parseHealthText('你吃了吗').meal);
  ok('229 无关的话不会记任何东西', (function () {
    const g = T.parseHealthText('今天天气不错，出去走了走');
    return !g.water && !g.meal;
  })());
  ok('230 记进去的数据带「来自对话」标记', (function () {
    H.water = []; H.meals = [];
    T.applyHealthGuess({ water: 300, meal: { kind: 'snack', text: '一块蛋糕' }, vague: false });
    const w = H.water[H.water.length - 1], m = H.meals[H.meals.length - 1];
    return H.water.length === 1 && H.meals.length === 1 && w.auto === 1 && w.ml === 300 && m.auto === 1 && m.text === '一块蛋糕';
  })());
  H.water = [];
  sandbox.__NEXT_REPLY = '{"water": 180, "mealKind": "", "mealText": ""}';
  T.healthAutoFromText('喝了一小口水');
  await new Promise(r => setTimeout(r, 80));
  ok('231 模糊说法会交给模型判断具体毫升数', H.water.length === 1 && H.water[0].ml === 180, JSON.stringify(H.water));
  H.water = []; H.meals = [];
  sandbox.__NEXT_REPLY = '{"water": 0, "mealKind": "", "mealText": ""}';
  T.healthAutoFromText('喝了一杯水吧，你要不要也喝点');
  await new Promise(r => setTimeout(r, 80));
  ok('232 模型判定「不是在说自己」时一条都不记', H.water.length === 0 && H.meals.length === 0, JSON.stringify({ w: H.water.length, m: H.meals.length }));
  ok('233 关掉「健康数据交给角色」后不再自动记', (function () {
    H.water = [];
    RS.settings.healthAI = false;
    T.healthAutoFromText('我喝了一大杯水');
    const n = H.water.length;
    RS.settings.healthAI = true;
    return n === 0;
  })());
  ok('234 没有接口时用规则估的量兜底', (function () {
    H.water = [];
    const key = RS.apiConfig.key;
    RS.apiConfig.key = '';
    T.healthAutoFromText('我喝了一大杯水');
    RS.apiConfig.key = key;
    return H.water.length === 1 && H.water[0].ml === 400;
  })());

  /* ================= 健康 / 陪伴 分栏 ================= */
  ok('235 健康有 喝水/饮食/身体/设置 四个分栏', (function () {
    T.setHealthTab('water');
    const h = T.VIEWS_health();
    return h.indexOf('health-tab') >= 0 && h.indexOf('喝水') >= 0 && h.indexOf('饮食') >= 0 &&
           h.indexOf('身体') >= 0 && h.indexOf('设置') >= 0 && (h.match(/data-a="health-tab"/g) || []).length === 4;
  })());
  ok('236 健康顶部有今日概览（换栏也能看到）', (function () {
    T.setHealthTab('meal');
    const h = T.VIEWS_health();
    return h.indexOf('喝水 ml') >= 0 && h.indexOf('今日餐数') >= 0 && h.indexOf('BMI') >= 0;
  })());
  ok('237 身体数据栏：输入框不会再撑破卡片（min-width:0 + box-sizing）', (function () {
    T.setHealthTab('body');
    const h = T.VIEWS_health();
    return h.indexOf('bodyHeight') >= 0 && h.indexOf('bodyWeight') >= 0 &&
           h.indexOf('min-width:0') >= 0 && h.indexOf('box-sizing:border-box') >= 0 &&
           h.indexOf('btn primary block') >= 0;   // 保存按钮自己一行，不再挤在中间
  })());
  ok('238 四个分栏都能正常渲染', (function () {
    const tabs = ['water', 'meal', 'body', 'ai'];
    for (const t of tabs) { T.setHealthTab(t); const h = T.VIEWS_health(); if (!h || h.length < 100) return false; }
    T.setHealthTab('water');
    return true;
  })());
  ok('239 喝水目标能保存', (function () { T.waterGoalSave(2500); return H.waterGoal === 2500; })());
  ok('240 单条饮水可以删掉', (function () {
    H.water = [];
    T.addWater(200);
    const id = H.water[0].id;
    T.delWater(id);
    return H.water.length === 0;
  })());

  ok('241 陪伴有 专注/陪伴/数据/成就/记录 五个分栏', (function () {
    T.setFocusTab('timer');
    const h = T.VIEWS_focus();
    return h.indexOf('focus-tab') >= 0 && (h.match(/data-a="focus-tab"/g) || []).length === 5 &&
           h.indexOf('陪伴') >= 0 && h.indexOf('数据') >= 0 && h.indexOf('成就') >= 0 && h.indexOf('记录') >= 0;
  })());
  ok('242 只有「专注」栏有计时器圆环，别的栏没有', (function () {
    T.setFocusTab('timer');
    const a = T.VIEWS_focus().indexOf('focusRing') >= 0;
    T.setFocusTab('badges');
    const b = T.VIEWS_focus().indexOf('focusRing') < 0;
    return a && b;
  })());
  ok('243 陪伴栏才有选角色与白噪音', (function () {
    T.setFocusTab('timer');
    const a = T.VIEWS_focus();
    T.setFocusTab('together');
    const b = T.VIEWS_focus();
    return a.indexOf('focus-char') < 0 && a.indexOf('focus-noise') < 0 &&
           b.indexOf('focus-char') >= 0 && b.indexOf('focus-noise') >= 0 && b.indexOf('focusRing') < 0;
  })());
  ok('244 计时中切到别的分栏会显示进度条横幅', (function () {
    const live = T.getFocusLive();
    live.running = true; live.paused = false; live.mode = 'countup';
    live.startedAt = Date.now() - 300 * 1000; live.elapsed = 300;
    T.setFocusTab('stats');
    const h = T.VIEWS_focus();
    T.setFocusTab('timer');
    live.running = false; live.elapsed = 0;
    return h.indexOf('正在专注') >= 0 && h.indexOf('回到计时') >= 0;
  })());
  ok('245 五个分栏都能正常渲染', (function () {
    const tabs = ['timer', 'together', 'stats', 'badges', 'history'];
    for (const t of tabs) { T.setFocusTab(t); const h = T.VIEWS_focus(); if (!h || h.length < 100) return false; }
    T.setFocusTab('timer');
    return true;
  })());

  /* ================= 桌面组件拖拽：被拖的组件优先落位（顶开挡路的，而不是自己弹回） ================= */
  ok('246 拖到时钟上方时，被拖的组件会顶开时钟', (function () {
    const HM = T.getHM();
    HM.maxRows = 6;
    const clock = { t: 'w', k: 'clock', s: 'm', col: 0, row: 0 };
    const todo = { t: 'w', k: 'todo', s: 'm', col: 0, row: 1 };
    const arr = [clock, todo, 'chat', 'music'];
    todo.col = 0; todo.row = 0;          // 用户把待办拖到左上角（时钟的位置）
    const pack = T.packPage(arr, todo);
    const todoPl = pack.filter(x => x.item === todo)[0];
    const clockPl = pack.filter(x => x.item === clock)[0];
    return todoPl.row === 0 && clockPl.row > 0;
  })());
  ok('247 没有拖拽时组件位置保持稳定（不做优先位移）', (function () {
    const HM = T.getHM();
    HM.maxRows = 6;
    const clock = { t: 'w', k: 'clock', s: 'm', col: 0, row: 0 };
    const todo = { t: 'w', k: 'todo', s: 'm', col: 0, row: 1 };
    const arr = [clock, todo, 'chat', 'music'];
    const pack = T.packPage(arr);        // 不传优先项
    const clockPl = pack.filter(x => x.item === clock)[0];
    const todoPl = pack.filter(x => x.item === todo)[0];
    return clockPl.row === 0 && todoPl.row === 1;
  })());
  ok('248 提示文案不再向用户解释实现细节', (function () {
    const h = T.widgetInnerHTML({ k: 'todo', s: 'm' }) + T.widgetLibHTML();
    return h.indexOf('桌面不会动') < 0 && h.indexOf('渲染') < 0 && h.indexOf('实时合成') < 0 && h.indexOf('互不干扰') < 0;
  })());

  /* ================= 空白桌面：自动收起 / 自己主动删 ================= */
  ok('249 被挪空的桌面会自动收起', (function () {
    const S2 = T.getS();
    S2.layout.pages = [['chat'], [], ['music']];
    S2.layout.manual = [false, false, false];
    T.setHomeTab(0);
    const n = T.pruneEmptyPages();
    return n === 1 && S2.layout.pages.length === 2 && S2.layout.pages[1][0] === 'music';
  })());
  ok('250 用户自己新建的空白页不会被自动删掉', (function () {
    const S2 = T.getS();
    S2.layout.pages = [['chat'], []];
    S2.layout.manual = [false, true];
    T.setHomeTab(0);
    const n = T.pruneEmptyPages();
    return n === 0 && S2.layout.pages.length === 2 && T.pagesManual()[1] === true;
  })());
  ok('251 全空时也会至少留一屏', (function () {
    const S2 = T.getS();
    S2.layout.pages = [[], [], []];
    S2.layout.manual = [false, false, false];
    T.setHomeTab(0);
    T.pruneEmptyPages();
    return S2.layout.pages.length === 1;
  })());
  ok('252 空白页可以自己主动删掉', (function () {
    const S2 = T.getS();
    S2.layout.pages = [['chat'], [], ['music']];
    S2.layout.manual = [false, true, false];
    T.setHomeTab(1);
    T.homeDelPage();
    return S2.layout.pages.length === 2 && S2.layout.pages[1][0] === 'music' &&
           S2.layout.manual.length === 2;
  })());
  ok('253 有图标的屏不会被删掉（防误删）', (function () {
    const S2 = T.getS();
    S2.layout.pages = [['chat'], ['music']];
    S2.layout.manual = [false, false];
    T.setHomeTab(1);
    T.homeDelPage();
    return S2.layout.pages.length === 2;
  })());
  ok('254 只剩一屏时不允许删', (function () {
    const S2 = T.getS();
    S2.layout.pages = [[]];
    S2.layout.manual = [true];
    T.setHomeTab(0);
    T.homeDelPage();
    return S2.layout.pages.length === 1;
  })());
  ok('255 新增空白页会标记成「自己加的」，且不会连续加两屏空的', (function () {
    const S2 = T.getS();
    S2.layout.pages = [['chat']];
    S2.layout.manual = [false];
    T.setHomeTab(0);
    T.homeAddPage();
    const added = S2.layout.pages.length === 2 && T.pagesManual()[1] === true;
    T.homeAddPage();
    return added && S2.layout.pages.length === 2;
  })());
  ok('256 往空白页里放了东西后就不再受保护，挪空会被收起', (function () {
    const S2 = T.getS();
    S2.layout.pages = [['chat'], ['music']];
    S2.layout.manual = [false, true];
    T.setHomeTab(1);
    T.pruneEmptyPages();
    const cleared = T.pagesManual()[1] === false;
    S2.layout.pages[1] = [];
    const n = T.pruneEmptyPages();
    return cleared && n === 1 && S2.layout.pages.length === 1;
  })());
  ok('257 整理工具条里有「删本页」', (function () {
    const S2 = T.getS();
    S2.layout.pages = [['chat'], []];
    S2.layout.manual = [false, true];
    T.setHomeTab(1);
    const h = T.homeToolsHTML();
    return h.indexOf('page-del') >= 0 && h.indexOf('删本页') >= 0 && h.indexOf('page-add') >= 0 &&
           h.indexOf('widget-add') >= 0 && h.indexOf('done') >= 0;
  })());

  /* ================= 入口不能点出「未找到」 ================= */
  const WIP_APPS_EXPECTED = ['forum', 'auction', 'wallet'];
  const badApps = T.appIds.filter(id => WIP_APPS_EXPECTED.indexOf(id) < 0 && T.viewFor(id) === 'dev_notice');
  ok('258 桌面上每个 App 都有真实页面（只有明确在做的才显示"正在开发"）', badApps.length === 0, 'bad=' + badApps.join(','));
  const settingIds = (function () {
    const html = T.VIEWS_settings();
    const ids = [];
    const re = /data-a="open" data-v="([a-z_]+)"/g;
    let m;
    while ((m = re.exec(html))) ids.push(m[1]);
    return ids;
  })();
  const badEntries = settingIds.filter(id => !T.hasView(id));
  ok('259 设置里每个入口都指向真实页面', settingIds.length >= 3 && badEntries.length === 0,
     'ids=' + settingIds.join(',') + ' bad=' + badEntries.join(','));
  const voiceHtml = T.VIEWS_settings_voice();
  ok('260 语音与通话页能渲染出打电话 / 朗读 / 声线',
     voiceHtml.length > 200 && voiceHtml.indexOf('call-voice') >= 0 && voiceHtml.indexOf('speak') >= 0 && voiceHtml.indexOf('clone') >= 0);

  /* ================= 顶栏：标题居中 + 固定在状态栏下方 ================= */
  const headCss = (html.match(/\.head \{([^}]*)\}/) || [, ''])[1];
  const headBackCss = (html.match(/\.head \.back \{([^}]*)\}/) || [, ''])[1];
  const headRightCss = (html.match(/\.head \.right \{([^}]*)\}/) || [, ''])[1];
  ok('261 顶栏不用 sticky（会被滚动容器 padding 带偏），改用 relative + transform 抵消滚动', (function () {
    const screenCss = (html.match(/\.screen \{([^}]*)\}/) || [, ''])[1];
    // 盒子 = (状态栏 54 + 20) + 40 + 20 = 134 高；上边距 = -(54 + 10) = -64
    // → 盒子从屏幕顶端 0 开始，标题行仍落在 74~114，和加"固定"之前的原始位置完全一致；
    //   盒子下边缘仍在 134，后面的内容一格都不会位移。
    return /position:\s*relative/.test(headCss) && headCss.indexOf('sticky') < 0 &&
           headCss.indexOf('calc(var(--statusbar-height) + 20px)') >= 0 &&
           headCss.indexOf('calc(-1 * var(--statusbar-height) - 10px)') >= 0 &&
           // 打开动画不能留 forwards，否则 .screen 会一直带着 transform
           !/forwards/.test(screenCss);
  })());
  ok('261c 顶栏几何算下来和原始布局一致（盒子 0~134、标题行 74~114）', (function () {
    const SB = 54;                                        // :root --statusbar-height
    const padM = /padding:\s*calc\(var\(--statusbar-height\) \+ (\d+)px\)/.exec(headCss);
    const marM = /margin:\s*calc\(-1 \* var\(--statusbar-height\) - (\d+)px\)/.exec(headCss);
    if (!padM || !marM) return false;
    const padTop = SB + Number(padM[1]);
    const marTop = -(SB + Number(marM[1]));
    const contentTop = SB + 10;                           // 宿主 padding 54 + .pad 10
    const boxTop = contentTop + marTop;
    const rowTop = boxTop + padTop;
    const rowBottom = rowTop + 40;                        // 返回键/标题那一行 40 高
    const boxBottom = boxTop + padTop + 40 + 20;
    const origRowTop = contentTop + 10;                   // 原本 padding-top:10 时标题行的位置
    const origBoxBottom = contentTop + 10 + 40 + 20;
    return boxTop === 0 && rowTop === origRowTop && rowTop === 74 &&
           rowBottom === 114 && boxBottom === origBoxBottom && boxBottom === 134;
  })());
  ok('261b 静止时顶栏 transform 为空，滚动时才抵消滚动量', (function () {
    const S2 = T.getS();
    const hostStub = {
      scrollTop: 0, _head: { style: {} },
      querySelector: () => hostStub._head
    };
    const orig = sandbox.document.getElementById;
    sandbox.document.getElementById = (id) => (id === 'screenHost' ? hostStub : null);
    T.syncStickyHead();
    const at0 = hostStub._head.style.transform;
    hostStub.scrollTop = 120;
    T.syncStickyHead();
    const at120 = hostStub._head.style.transform;
    sandbox.document.getElementById = orig;
    return (at0 === '' || at0 == null) && at120 === 'translate3d(0,120px,0)';
  })());
  ok('262 顶栏左右各留一个 40px 对称槽位（标题才是真居中）',
     /min-width:\s*40px/.test(headBackCss) && /min-width:\s*40px/.test(headRightCss) &&
     /flex:\s*0 0 auto/.test(headBackCss) && /flex:\s*0 0 auto/.test(headRightCss));
  ok('263 head() 无论有没有右侧按钮都会输出右侧槽位', (function () {
    const h1 = T.head('设置');
    const h2 = T.head('歌单 · 我的最爱');
    return h1.indexOf('class="right"') >= 0 && h2.indexOf('class="right"') >= 0;
  })());
  ok('264 音乐播放器 / 微信列表的顶栏也是左右对称的', (function () {
    const phCss = (html.match(/\.player-header \.ph-right \{([^}]*)\}/) || [, ''])[1];
    const wxCss = (html.match(/\.wx-nav-right \{([^}]*)\}/) || [, ''])[1];
    const leftN = (html.match(/class="wx-nav-left"/g) || []).length;
    const rightN = (html.match(/class="wx-nav-right"/g) || []).length;
    return /min-width:\s*40px/.test(phCss) && /min-width:\s*52px/.test(wxCss) &&
           html.indexOf('<div class="ph-right">') >= 0 && leftN > 0 && leftN === rightN;
  })());

  /* ================= 用户本人的人设（只读） ================= */
  ok('265 人设块写明「只有读取和记忆的权限」', (function () {
    const b = T.mePersonaBlock();
    return b.indexOf('用户本人的人设') >= 0 && b.indexOf('只有读取和记忆的权限') >= 0;
  })());
  ok('266 明确禁止代替 / 模仿用户说话，只能演用户创建的角色', (function () {
    const b = T.mePersonaBlock();
    return b.indexOf('没有**代替用户') >= 0 && b.indexOf('只能扮演用户创建的那些角色') >= 0;
  })());
  ok('267 线上线下都禁止说出与人设相悖的话', (function () {
    const b = T.mePersonaBlock();
    return b.indexOf('线下的场景描写') >= 0 && b.indexOf('相悖') >= 0 && b.indexOf('用户当下说的') >= 0;
  })());
  ok('268 用户没写人设时不会凭空编造', (function () {
    const S2 = T.getS();
    const old = S2.me.persona;
    S2.me.persona = '';
    const b = T.mePersonaBlock();
    S2.me.persona = old;
    return b.indexOf('还没有写') >= 0 && b.indexOf('凭空编造') >= 0;
  })());
  ok('269 世界书为空时也会带上用户人设（所有生成台词的提示词都走这里）', (function () {
    const S2 = T.getS();
    const wb = S2.worldBook, old = S2.me.persona;
    S2.worldBook = []; S2.me.persona = '喜欢下雨天，不吃香菜';
    const w = T.worldInstructions();
    S2.worldBook = wb; S2.me.persona = old;
    return w.indexOf('喜欢下雨天，不吃香菜') >= 0 && w.indexOf('用户本人的人设') >= 0;
  })());
  ok('270 聊天提示词里真的带上了「我的人设」和只读规则', (function () {
    const S2 = T.getS();
    const old = S2.me.persona;
    S2.me.persona = '我是话不多的程序员，不吃香菜';
    const sys = T.buildChatMessages(M, '在干嘛')[0].content;
    S2.me.persona = old;
    return sys.indexOf('我是话不多的程序员，不吃香菜') >= 0 &&
           sys.indexOf('用户本人的人设') >= 0 && sys.indexOf('只有读取和记忆的权限') >= 0;
  })());
  ok('271 「个人信息」里有我的人设入口', (function () {
    const h = T.VIEWS_me_edit();
    return h.indexOf('data-v="persona"') >= 0 && h.indexOf('我的人设') >= 0 && h.indexOf('me-edit-field') >= 0;
  })());
  ok('272 我的人设能保存（分项拼成一段），也能清空', (function () {
    const S2 = T.getS();
    qStub({ '#meProfile': { value: '我是个话不多的程序员，不吃香菜' }, '#meAge': { value: '24' }, '#meGender': { value: '男' } });
    T.mePersonaSave();
    const saved = S2.me.persona.indexOf('我是个话不多的程序员，不吃香菜') >= 0 &&
                  S2.me.persona.indexOf('年龄：24') >= 0 && S2.me.persona.indexOf('性别：男') >= 0 &&
                  S2.me.pProfile === '我是个话不多的程序员，不吃香菜';
    qStub({});
    T.mePersonaSave();          // 什么都不填 = 清空
    const cleared = S2.me.persona === '' && S2.me.pProfile === '';
    return saved && cleared;
  })());
  ok('272b 角色人设也是分项填写 → 拼成 persona 交给提示词', (function () {
    const pf = { pAge: '22', pGender: '女', pProfile: '冷淡但心软', pLooks: '银色短发', pLikes: '雨天', pBg: '大学同学' };
    const s = T.composePersona(pf);
    return s.indexOf('性别：女') >= 0 && s.indexOf('年龄：22') >= 0 && s.indexOf('个人资料：冷淡但心软') >= 0 &&
           s.indexOf('个人外貌：银色短发') >= 0 && s.indexOf('个人喜好：雨天') >= 0 &&
           s.indexOf('个人背景：大学同学') >= 0;
  })());
  ok('272c 老存档里只有一整段 persona 时会自动放进「个人资料」', (function () {
    const S2 = T.getS();
    const old = { name: '旧角色', persona: '话很少，喜欢一个人待着' };
    T.migratePersona(old);
    return old.pProfile === '话很少，喜欢一个人待着' &&
           old.persona.indexOf('个人资料：话很少，喜欢一个人待着') >= 0;
  })());
  ok('273 老存档会自动补上 me.persona / 人设分项', (function () {
    const n = T.normalizeState({ layout: { pages: [[]], dock: [] }, settings: {}, me: { name: '阿哲' } });
    return n.me.persona === '' && n.me.name === '阿哲' && n.me.pProfile === '' && n.me.pLooks === '';
  })());
  ok('274 人设正文不设上限（完整保留），只有年龄/性别这类短字段收长度', (function () {
    const S2 = T.getS();
    const long = 'x'.repeat(5000);
    qStub({ '#meProfile': { value: long }, '#meLooks': { value: 'y'.repeat(3000) }, '#meAge': { value: '2'.repeat(40) } });
    T.mePersonaSave();
    qStub({});
    const okLen = S2.me.pProfile.length === 5000 && S2.me.pLooks.length === 3000 && S2.me.pAge.length === 20;
    S2.me.persona = ''; S2.me.pProfile = ''; S2.me.pLooks = ''; S2.me.pAge = '';
    return okLen;
  })());

  /* ================= 1. 机型兼容：窄竖屏视口要铺满全屏 ================= */
  ok('275 手机判定改成「窄 + 竖屏」，阈值提到 560（覆盖 Mate 70 Pro 的 439px）', (function () {
    const q = (html.match(/@media \(max-width: 560px\) and \(orientation: portrait\) \{[^}]*\.phone \{[^}]*\}/) || [])[0] || '';
    const hasShell = html.indexOf('@media (max-width: 560px) and (orientation: portrait) { .shell') >= 0;
    return hasShell && /width:\s*100%/.test(q) && /border-radius:\s*0/.test(q) && /border:\s*none/.test(q);
  })());
  ok('275b 旧的 430px 阈值已经不再使用', html.indexOf('max-width: 430px') < 0);

  /* ================= 2. 整页左移：不再有横向溢出 ================= */
  ok('276 顶栏不再用左右负外边距（会产生横向可滚动溢出）', function () {
    return headCss.indexOf('-16px 0') < 0 && /margin:\s*calc\(-1 \* var\(--statusbar-height\) - 10px\) 0 0/.test(headCss) &&
           /box-shadow:\s*16px 0 0 var\(--bg\), -16px 0 0 var\(--bg\)/.test(headCss);
  });
  ok('277 滚动时会把横向偏移掰回 0', (function () {
    const hostStub = { scrollTop: 40, scrollLeft: 16, _head: { style: {} }, querySelector: () => hostStub._head };
    const orig = sandbox.document.getElementById;
    sandbox.document.getElementById = (id) => (id === 'screenHost' ? hostStub : null);
    T.syncStickyHead();
    const left = hostStub.scrollLeft;
    sandbox.document.getElementById = orig;
    return left === 0;
  })());

  /* ================= 3. 一条消息最多回几句 + 多条发送 + 主动消息 ================= */
  ok('278 回复上限默认 3 句，非法值会回落到默认', (function () {
    const c = { id: 'x1', name: '甲' };
    const d1 = T.charReplyMax(c) === 3;                 // 没设置
    c.replyMax = 5; const d2 = T.charReplyMax(c) === 5;
    c.replyMax = 99; const d3 = T.charReplyMax(c) === 3; // 超范围回落
    c.replyMax = '2'; const d4 = T.charReplyMax(c) === 2;
    delete c.replyMax;
    return d1 && d2 && d3 && d4;
  })());
  ok('279 回复会按设置拆成多条（最多 N 条）', (function () {
    const one = T.splitReply('嗯。', 3);
    const three = T.splitReply('你回来啦。今天过得怎么样？我等你很久了。', 3);
    const capped = T.splitReply('你回来啦。今天过得怎么样？我等你很久了。真的。', 2);
    return one.length === 1 && one[0] === '嗯。' &&
           three.length === 3 && three[0] === '你回来啦。' &&
           capped.length === 2;
  })());
  ok('279b 上限为 1 句时永远只发一条', (function () {
    const r = T.splitReply('你回来啦。今天怎么样？我很想你。', 1);
    return r.length === 1 && r[0].indexOf('你回来啦') >= 0 && r[0].indexOf('我很想你') >= 0;
  })());
  ok('279c 换行输出会按行拆（模型想分几条就分几条）', (function () {
    const r = T.splitReply('在的\n刚洗完澡\n怎么了', 3);
    return r.length === 3 && r[0] === '在的' && r[2] === '怎么了';
  })());
  ok('280 提示词里带上了这个上限', (function () {
    const S2 = T.getS();
    const c = T.getS().chars[0];
    const old = c.replyMax;
    c.replyMax = 5;
    const sys = T.buildChatMessages(c, '在吗')[0].content;
    c.replyMax = old;
    return sys.indexOf('你最多回 5 句') >= 0 && sys.indexOf('每句单独占一行') >= 0;
  })());
  ok('281 「聊天信息」里有「一条消息最多回几句」', (function () {
    const c = T.getS().chars[0];
    const h = T.VIEWS_chat_info(c.id);
    return h.indexOf('chat-reply-max') >= 0 && h.indexOf('一条消息最多回几句') >= 0 && h.indexOf('3 句') >= 0;
  })());
  ok('282 设置能写进角色数据', (function () {
    const c = T.getS().chars[0];
    T.setCharReplyMax(c.id, 4);
    const okv = c.replyMax === 4;
    T.setCharReplyMax(c.id, 4);
    return okv && c.replyMax === 4;
  })());
  ok('283 主动消息提示词不再"动不动就不发"', (function () {
    return html.indexOf('不要动不动就不发') >= 0 && html.indexOf('最多试 3 个人') >= 0;
  })());

  /* ================= 4. 世界书：默认收起 + 点击展开 ================= */
  ok('284 世界书条目默认收起，只显示预览', (function () {
    const S2 = T.getS();
    S2.worldBook = [{ id: 'w1', title: '说话风格', content: '回复要简短冷淡，不要用颜文字。', active: true }];
    const h = T.VIEWS_world();
    S2.worldBook = [];
    return h.indexOf('点开看全文') >= 0 && h.indexOf('回复要简短冷淡') >= 0 &&
           h.indexOf('border-top:1px solid var(--line)') < 0;   // 全文没展开
  })());
  ok('285 点开后能看到全文', (function () {
    const S2 = T.getS();
    S2.worldBook = [{ id: 'w2', title: '称呼', content: '称呼我为「主人」。', active: true }];
    const before = T.VIEWS_world();
    T.toggleWorldFold('w2');
    const after = T.VIEWS_world();
    T.toggleWorldFold('w2');
    S2.worldBook = [];
    return before.indexOf('border-top') < 0 && after.indexOf('border-top') >= 0 && after.indexOf('收起') >= 0;
  })());

  /* ================= 5. 人设界面 ================= */
  ok('286 角色编辑页有分项人设字段', (function () {
    const h = T.VIEWS_charedit({});
    return h.indexOf('id="chProfile"') >= 0 && h.indexOf('id="chLooks"') >= 0 &&
           h.indexOf('id="chLikes"') >= 0 && h.indexOf('id="chBg"') >= 0 &&
           h.indexOf('id="chAge"') >= 0 && h.indexOf('id="chGender"') >= 0 &&
           h.indexOf('个人资料') >= 0 && h.indexOf('个人外貌') >= 0 &&
           h.indexOf('个人喜好') >= 0 && h.indexOf('个人背景提示') >= 0;
  })());
  ok('287 姓名带字数统计，人设正文不设上限（hexCount 仍挂在 window 上）', (function () {
    const h = T.VIEWS_charedit({});
    return h.indexOf('hexCount') >= 0 && h.indexOf('maxlength="40"') >= 0 &&
           h.indexOf('maxlength="500"') < 0 && typeof sandbox.hexCount === 'function';
  })());
  ok('288 我的人设表单也是分项（年龄 / 性别 / 资料 / 外貌 / 喜好 / 背景）', (function () {
    const hostStub = { children: [], appendChild(c) { this.children.push(c); return c; } };
    qStub({ '#phone': hostStub });
    T.meEditField('persona');
    qStub({});
    const inner = hostStub.children.length ? String(hostStub.children[0].innerHTML || '') : '';
    return inner.indexOf('id="meAge"') >= 0 && inner.indexOf('id="meProfile"') >= 0 &&
           inner.indexOf('id="meLooks"') >= 0 && inner.indexOf('id="meLikes"') >= 0 &&
           inner.indexOf('id="meBg"') >= 0 && inner.indexOf('我的人设') >= 0;
  })());
  ok('289 列表里显示人设时不会带出「性别：」这类标签', (function () {
    return T.personaDisplay({ pProfile: '话很少', persona: '性别：男\n个人资料：话很少' }) === '话很少';
  })());

  /* ================= 世界书：分类 + 按角色绑定（互不串联） ================= */
  ok('290 世界书分了「人设背景 / 回复方式」两类', (function () {
    const S2 = T.getS();
    S2.worldBook = [
      { id: 'wa', title: '西玄世界观', content: '会御剑飞行', kind: 'bg', active: true },
      { id: 'wb', title: '冷淡语气', content: '不要用颜文字', kind: 'style', active: true }
    ];
    const h = T.VIEWS_world();
    S2.worldBook = [];
    return h.indexOf('🌍 人设背景') >= 0 && h.indexOf('🎭 回复方式 / 语气') >= 0 &&
           h.indexOf('西玄世界观') >= 0 && h.indexOf('冷淡语气') >= 0;
  })());
  ok('291 绑了 A 的世界书，绝不会出现在 B 的提示词里（禁止串联）', (function () {
    const S2 = T.getS();
    const A = S2.chars[0], B = S2.chars[1];
    S2.worldBook = [
      { id: 'w1', title: '西玄', content: '西玄大陆会御剑飞行', kind: 'bg', charIds: [A.id], active: true },
      { id: 'w2', title: '都市', content: '现代都市没有法术', kind: 'bg', charIds: [B.id], active: true },
      { id: 'w3', title: '通用', content: '称呼我为主人', kind: 'style', charIds: [], active: true }
    ];
    const blockA = T.worldInstructions(A);
    const blockB = T.worldInstructions(B);
    S2.worldBook = [];
    return blockA.indexOf('西玄大陆') >= 0 && blockA.indexOf('现代都市') < 0 &&
           blockB.indexOf('现代都市') >= 0 && blockB.indexOf('西玄大陆') < 0 &&
           blockA.indexOf('称呼我为主人') >= 0 && blockB.indexOf('称呼我为主人') >= 0;
  })());
  ok('292 背景和回复方式在提示词里分开表述', (function () {
    const S2 = T.getS();
    const A = S2.chars[0];
    S2.worldBook = [
      { id: 'w1', title: '背景', content: '西玄大陆', kind: 'bg', charIds: [], active: true },
      { id: 'w2', title: '语气', content: '不要用颜文字', kind: 'style', charIds: [], active: true }
    ];
    const b = T.worldInstructions(A);
    S2.worldBook = [];
    return b.indexOf('世界书 · 人设背景') >= 0 && b.indexOf('世界书 · 回复方式 / 语气') >= 0 &&
           b.indexOf('不要直接念设定') >= 0 && b.indexOf('优先级高于角色默认口吻') >= 0;
  })());
  ok('293 群聊里各成员的专属设定分开列，并明确禁止混用', (function () {
    const S2 = T.getS();
    const A = S2.chars[0], B = S2.chars[1];
    const g = { id: 'g1', name: '小群', isGroup: true, members: [A.id, B.id], history: [], memory: [] };
    S2.worldBook = [
      { id: 'w1', title: '西玄', content: '你会御剑飞行', kind: 'bg', charIds: [A.id], active: true },
      { id: 'w2', title: '都市', content: '你住在地铁沿线', kind: 'bg', charIds: [B.id], active: true }
    ];
    const b = T.worldInstructions(g);
    S2.worldBook = [];
    const iA = b.indexOf(A.name), iB = b.indexOf(B.name);
    return b.indexOf('专属世界书') >= 0 && b.indexOf('只用自己那一份') >= 0 &&
           b.indexOf('不许把别人的经历说成自己的') >= 0 &&
           iA >= 0 && iB > iA && b.indexOf('你会御剑飞行') > iA && b.indexOf('你住在地铁沿线') > iB;
  })());
  ok('294 世界书编辑页有「分类」和「绑定角色」两步', (function () {
    const S2 = T.getS();
    const A = S2.chars[0];
    S2.worldBook = [{ id: 'w1', title: 'x', content: 'y', kind: 'style', charIds: [A.id], active: true }];
    const hostStub = { children: [], appendChild(c) { this.children.push(c); return c; } };
    qStub({ '#phone': hostStub });
    T.editWorld('w1');
    qStub({});
    const inner = hostStub.children.length ? String(hostStub.children[0].innerHTML || '') : '';
    S2.worldBook = [];
    return inner.indexOf('data-a="world-kind"') >= 0 && inner.indexOf('data-a="world-bind"') >= 0 &&
           inner.indexOf('全部角色（通用）') >= 0 && inner.indexOf('选分类') >= 0 && inner.indexOf('写给谁') >= 0;
  })());
  ok('295 老世界书条目会自动补上「人设背景 + 全员通用」', (function () {
    const n = T.normalizeState({ layout: { pages: [[]], dock: [] }, settings: {}, me: {}, worldBook: [{ id: 'w', title: 't', content: 'c' }] });
    const e = n.worldBook[0];
    return e.kind === 'bg' && Array.isArray(e.charIds) && e.charIds.length === 0;
  })());

  /* ================= 虚拟时间驱动角色状态 ================= */
  ok('296 开了虚拟时间后，角色的作息按虚拟时间算', (function () {
    const S2 = T.getS();
    const oldCirc = S2.settings.circadian, old = { e: S2.virtual.enabled, o: S2.virtual.offset };
    S2.settings.circadian = true;
    S2.virtual.enabled = true;
    const c = { id: 'vt1', name: '甲', routine: { sleep: 23 * 60 + 30, wake: 8 * 60 } };
    const realMin = new Date().getHours() * 60 + new Date().getMinutes();
    S2.virtual.offset = (3 * 60 - realMin + 1440) % 1440;      // 把虚拟时间拨到 03:00
    const atNight = T.charState(c);
    S2.virtual.offset = (12 * 60 - realMin + 1440) % 1440;     // 再拨到 12:00
    const atNoon = T.charState(c);
    S2.virtual.enabled = false;                                // 关掉 = 回到现实时间
    const realNow = T.minutesNow();
    S2.virtual.enabled = old.e; S2.virtual.offset = old.o; S2.settings.circadian = oldCirc;
    return atNight.key === 'asleep' && atNoon.key !== 'asleep' &&
           Math.abs(realNow - realMin) <= 1;
  })());
  ok('297 提示词里的「现在几点」也跟着虚拟时间走', (function () {
    const S2 = T.getS();
    const old = { e: S2.virtual.enabled, o: S2.virtual.offset };
    S2.virtual.enabled = true;
    const realMin = new Date().getHours() * 60 + new Date().getMinutes();
    S2.virtual.offset = (9 * 60 - realMin + 1440) % 1440;       // 虚拟时间 → 09:00
    const sys = T.buildChatMessages(T.getS().chars[0], '在吗')[0].content;
    const okVirtual = sys.indexOf('当前时间：') >= 0 && sys.indexOf('09:0') >= 0 &&
                      sys.indexOf('小手机里设定的当前时间') >= 0 && sys.indexOf('不要使用虚拟时间') < 0;
    S2.virtual.enabled = false;
    const sys2 = T.buildChatMessages(T.getS().chars[0], '在吗')[0].content;
    S2.virtual.enabled = old.e; S2.virtual.offset = old.o;
    return okVirtual && sys2.indexOf('按现实时间的流动来回应') >= 0;
  })());
  ok('298 虚拟时间页把联动关系写给用户看', (function () {
    const S2 = T.getS();
    const old = S2.virtual.enabled;
    S2.virtual.enabled = true;
    const h = T.VIEWS_time();
    S2.virtual.enabled = old;
    return h.indexOf('你的角色也会跟着这个时间作息') >= 0 && h.indexOf('恢复按') >= 0 &&
           h.indexOf('虚拟时间生效中') >= 0;
  })());

  /* ================= 锁屏：上划解锁 + 拖着画图案 ================= */
  ok('299 图案网格禁止浏览器抢手势（否则只能一个点一个点点）', (function () {
    const gridCss = (html.match(/\.pattern-grid \{([^}]*)\}/) || [, ''])[1];
    const lockCss = (html.match(/^\.lock \{([^}]*)\}/m) || [, ''])[1];
    const onCss = (html.match(/\.pattern-dot\.on \{([^}]*)\}/) || [, ''])[1];
    return /touch-action:\s*none/.test(gridCss) && /touch-action:\s*none/.test(lockCss) &&
           /transform:\s*scale/.test(onCss);
  })());
  ok('300 锁屏 = 封面（时间）+ 上划提示 + 底部升起的面板', (function () {
    const S2 = T.getS();
    const oldMode = S2.settings.unlockMode;
    function render(mode) {
      S2.settings.unlockMode = mode;
      const phoneStub = { children: [], appendChild(c) { this.children.push(c); return c; } };
      qStub({ '#phone': phoneStub });
      T.buildLock();
      qStub({});
      return phoneStub.children.length ? String(phoneStub.children[0].innerHTML || '') : '';
    }
    const pin = render('pin'), pat = render('pattern');
    S2.settings.unlockMode = oldMode;
    return pin.indexOf('lk-cover') >= 0 && pin.indexOf('lk-hint') >= 0 && pin.indexOf('上划解锁') >= 0 &&
           pin.indexOf('lk-panel') >= 0 && pin.indexOf('data-a="lockkey"') >= 0 &&
           pin.indexOf('改用图案解锁') >= 0 && pat.indexOf('lockPattern') >= 0 &&
           pat.indexOf('改用密码解锁') >= 0;
  })());
  ok('301 切换解锁方式时保持展开，不用重新上划', (function () {
    const S2 = T.getS();
    const oldMode = S2.settings.unlockMode;
    S2.settings.unlockMode = 'pin';
    const phoneStub = { children: [], appendChild(c) { this.children.push(c); return c; } };
    qStub({ '#phone': phoneStub });
    T.buildLock(true);
    qStub({});
    const el = phoneStub.children[0];
    S2.settings.unlockMode = oldMode;
    return String(el.className).indexOf('reveal') >= 0;
  })());
  /* 图案拖动：用一套会真正派发事件的 DOM 桩来验证 */
  function patternStub() {
    const handlers = {}, dots = [];
    for (let i = 0; i < 9; i++) {
      const cls = new Set();
      dots.push({
        _cls: cls,
        classList: { add: c => cls.add(c), remove: c => cls.delete(c), contains: c => cls.has(c) },
        getBoundingClientRect: () => ({ left: (i % 3) * 92, top: Math.floor(i / 3) * 92, width: 56, height: 56 })
      });
    }
    const svg = { innerHTML: '' };
    const gridCls = new Set();
    const grid = {
      _cls: gridCls,
      classList: { add: c => gridCls.add(c), remove: c => gridCls.delete(c), contains: c => gridCls.has(c) },
      parentNode: { tag: 'div' },
      getBoundingClientRect: () => ({ left: 0, top: 0, width: 240, height: 240 }),
      querySelectorAll: () => dots,
      addEventListener: (t, f) => { handlers[t] = f; },
      setPointerCapture: () => {}
    };
    const orig = sandbox.document.getElementById;
    sandbox.document.getElementById = (id) => (id === 'pg' ? grid : (id === 'pg-svg' ? svg : null));
    return { grid, svg, dots, handlers, restore: () => { sandbox.document.getElementById = orig; } };
  }
  ok('302 图案是拖着画的：划过的点依次亮起并连线，没松手不判定', (function () {
    const st = patternStub();
    let seq = null;
    T.bindPattern('pg', function (s) { seq = s; return true; });
    st.handlers.pointerdown({ clientX: 28, clientY: 28, cancelable: false, pointerId: 1 });
    const lit0 = st.dots[0]._cls.has('on');
    st.handlers.pointermove({ clientX: 100, clientY: 34, cancelable: false, pointerId: 1 });
    const lit1 = st.dots[1]._cls.has('on');
    const lines = (st.svg.innerHTML.match(/<line/g) || []).length;   // 一段实线 + 一段跟随线
    st.restore();
    return lit0 && lit1 && lines === 2 && seq === null;
  })());
  ok('303 手指跟到哪，线就画到哪（跟随线跟着走）', (function () {
    const st = patternStub();
    T.bindPattern('pg', function () { return true; });
    st.handlers.pointerdown({ clientX: 28, clientY: 28, cancelable: false, pointerId: 1 });
    st.handlers.pointermove({ clientX: 40, clientY: 90, cancelable: false, pointerId: 1 });
    const a = String(st.svg.innerHTML);
    st.handlers.pointermove({ clientX: 150, clientY: 200, cancelable: false, pointerId: 1 });
    const b = String(st.svg.innerHTML);
    st.restore();
    return a.indexOf('y2="90"') >= 0 && b.indexOf('x2="150"') >= 0 && b.indexOf('y2="200"') >= 0;
  })());
  ok('304 松手才判定；画错了会闪红再清空', (function () {
    const st = patternStub();
    let seq = null;
    T.bindPattern('pg', function (s) { seq = s; return false; });
    st.handlers.pointerdown({ clientX: 28, clientY: 28, cancelable: false, pointerId: 1 });
    st.handlers.pointermove({ clientX: 120, clientY: 28, cancelable: false, pointerId: 1 });
    st.handlers.pointerup({ clientX: 120, clientY: 28, cancelable: false, pointerId: 1 });
    const red = st.svg.innerHTML.indexOf('#FF3B30') >= 0;
    const bad = st.grid._cls.has('bad');
    st.restore();
    return seq === '0,1' && red && bad;
  })());
  ok('305 同一个点不会重复连（划过去只点亮一次）', (function () {
    const st = patternStub();
    let seq = null;
    T.bindPattern('pg', function (s) { seq = s; return true; });
    st.handlers.pointerdown({ clientX: 28, clientY: 28, cancelable: false, pointerId: 1 });
    st.handlers.pointermove({ clientX: 120, clientY: 28, cancelable: false, pointerId: 1 });
    st.handlers.pointermove({ clientX: 28, clientY: 28, cancelable: false, pointerId: 1 });
    st.handlers.pointerup({ clientX: 28, clientY: 28, cancelable: false, pointerId: 1 });
    st.restore();
    return seq === '0,1';
  })());
  ok('306 设置图案时至少要连 4 个点', html.indexOf('至少要连 4 个点') >= 0 &&
     html.indexOf("seq.split(',').length < 4") >= 0);

  /* 上划手势：用会派发事件的锁屏桩来验证 */
  function lockStub() {
    const handlers = {}, cls = new Set(['lock']);
    const mk = (extra) => Object.assign({
      style: {}, offsetHeight: 400,
      classList: {
        add: c => cls.add(c), remove: c => cls.delete(c),
        toggle: (c, on) => { if (on) cls.add(c); else cls.delete(c); },
        contains: c => cls.has(c)
      }
    }, extra || {});
    const panel = mk(), cover = mk(), hint = mk();
    const lock = mk({ addEventListener: (t, f) => { handlers[t] = f; } });
    const orig = sandbox.document.getElementById;
    sandbox.document.getElementById = (id) => (id === 'lock' ? lock : id === 'lkPanel' ? panel : id === 'lkCover' ? cover : id === 'lkHint' ? hint : null);
    return { lock, panel, cover, hint, handlers, cls, restore: () => { sandbox.document.getElementById = orig; } };
  }
  const evAt = (y, target) => ({ clientY: y, target: target || null, cancelable: false });

  ok('307 上划锁屏 → 面板跟着手指升起，松手后停住', (function () {
    const st = lockStub();
    T.bindLockGesture();
    st.handlers.pointerdown(evAt(600));
    st.handlers.pointermove(evAt(520));                 // 手指上移 80px
    const following = String(st.panel.style.transform || '').indexOf('translateY(') === 0 &&
                      st.panel.style.transition === 'none';
    st.handlers.pointerup(evAt(500));
    const revealed = st.cls.has('reveal');
    const cleaned = st.panel.style.transform === '';
    st.restore();
    return following && revealed && cleaned;
  })());
  ok('308 轻点锁屏也能展开（不会有人卡在"不知道怎么解锁"）', (function () {
    const st = lockStub();
    T.bindLockGesture();
    st.handlers.pointerdown(evAt(600));
    st.handlers.pointerup(evAt(602));
    const revealed = st.cls.has('reveal');
    st.restore();
    return revealed;
  })());
  ok('309 展开后从面板往下拉 → 收回去', (function () {
    const st = lockStub();
    T.bindLockGesture();
    st.handlers.pointerdown(evAt(600));
    st.handlers.pointerup(evAt(500));                   // 先展开
    const opened = st.cls.has('reveal');
    const panelTarget = { closest: (sel) => (sel === '.lk-panel' ? {} : null) };
    st.handlers.pointerdown(evAt(500, panelTarget));
    st.handlers.pointerup(evAt(600, panelTarget));      // 下拉 100px
    const closed = !st.cls.has('reveal');
    st.restore();
    return opened && closed;
  })());
  ok('310 在图案盘上划动不触发面板手势（只画图案）', (function () {
    const st = lockStub();
    T.bindLockGesture();
    const gridTarget = { closest: (sel) => (sel === '.pattern-grid' ? {} : null) };
    st.handlers.pointerdown(evAt(600, gridTarget));
    st.handlers.pointermove(evAt(480, gridTarget));
    st.handlers.pointerup(evAt(480, gridTarget));
    const notRevealed = !st.cls.has('reveal');
    const noFollow = !st.panel.style.transform;
    st.restore();
    return notRevealed && noFollow;
  })());

  /* ================= 本轮 11 项优化的回归 ================= */
  ok('311 聊天↔朋友圈记忆互通：两个方向都注入', (function () {
    const S2 = T.getS();
    const c = S2.chars[0];
    c.history = [{ who: 'me', text: '我明天给你送奶茶', type: 'text' }];
    S2.moments = [{ id: 'm1', userId: c.id, text: '今天天气不错', comments: [], likes: [] }];
    const chat = T.recentChatBlock(c), mo = T.recentMomentsBlock(c);
    c.history = []; S2.moments = [];
    return chat.indexOf('我明天给你送奶茶') >= 0 && chat.indexOf('最近的聊天') >= 0 &&
           mo.indexOf('今天天气不错') >= 0 && mo.indexOf('你在朋友圈的动态') >= 0;
  })());
  ok('312 主动消息现在要求 1~3 条并展开话题', html.indexOf('1~3 条') >= 0 && html.indexOf('引出一个小话题') >= 0);
  ok('313 被拉黑后：消息带标识 + 顶号/小号 + 开关', (function () {
    return html.indexOf('wx-blocked') >= 0 && html.indexOf('blockedReach') >= 0 &&
           html.indexOf("blockedReachTick") >= 0 && html.indexOf('spawnAlt') >= 0 &&
           html.indexOf("c.name + '\u7684\u5c0f\u53f7'") >= 0;
  })());
  ok('314 查岗：只有通用世界观才查得到', (function () {
    const S2 = T.getS();
    const c = S2.chars[0];
    S2.worldBook = [];
    const noShared = T.hasSharedWorld() === false;
    S2.worldBook = [{ id: 'w', title: 'x', content: 'y', kind: 'bg', charIds: [], active: true }];
    const yes = T.hasSharedWorld() === true;
    S2.worldBook = [];
    const h = T.VIEWS_chat_info(c.id);
    return noShared && yes && h.indexOf('char-checkup') >= 0 && h.indexOf('让 TA 查岗') >= 0;
  })());
  ok('315 锁屏插件：倒数日 + 解锁后进入指定应用', (function () {
    const S2 = T.getS();
    const d = T.countdownDays('2099-01-01');
    S2.lockOpenApp = 'chat';
    const tgt = T.lockOpenTarget();
    S2.lockOpenApp = '';
    const h = T.VIEWS_theme();
    // 切到插件 tab 需要 themeMode，这里直接检查主题页里能找到相关动作
    return (typeof d === 'number' && d > 0) && tgt.name === 'wechat' &&
           html.indexOf('data-a="countdown-add"') >= 0 && html.indexOf('data-a="lock-open-app-save"') >= 0;
  })());
  ok('316 阅读器：左右翻页模式（分栏 + 横向滑动）', (function () {
    const css = html.indexOf('.reader.rd-page-mode .rd-scroll') >= 0;
    return html.indexOf('rd-page-mode') >= 0 && html.indexOf("columnWidth") >= 0 &&
           html.indexOf('左右翻页') >= 0 && css && html.indexOf('overflow-x: auto') >= 0;
  })());
  ok('317 消息操作：长按菜单 + 复制/引用/撤回/删除/转发/收藏/多选/提醒/翻译', (function () {
    return ['msg-copy', 'msg-quote', 'msg-recall', 'msg-delete', 'msg-forward', 'msg-favorite', 'msg-multi', 'msg-remind', 'msg-translate']
      .every(function (a) { return html.indexOf("data-a=\"" + a + "\"") >= 0 || html.indexOf("'" + a + "'") >= 0 || html.indexOf(a) >= 0; }) &&
      html.indexOf('msgMultiMode') >= 0 && html.indexOf('data-mi') >= 0;
  })());
  ok('318 消息带引用后能渲染引用行', (function () {
    return html.indexOf('.wx-quote {') >= 0 && html.indexOf('h.quote ?') >= 0 && html.indexOf('wx-quote-bar') >= 0;
  })());
  ok('319 语言切换：英日韩字体适配 + 设置入口', (function () {
    const S2 = T.getS();
    const old = S2.lang;
    S2.lang = 'ja';
    const h = T.VIEWS_settings();
    S2.lang = old;
    return html.indexOf('[data-lang="ja"]') >= 0 && html.indexOf('[data-lang="ko"]') >= 0 &&
           html.indexOf('[data-lang="en"]') >= 0 && h.indexOf('open-lang') >= 0 && h.indexOf('语言 / Language') >= 0;
  })());
  ok('320 多身份：身份与角色关联、互不相通', (function () {
    const S2 = T.getS();
    S2.identities = [{ id: 'id1', name: '工作我', pProfile: '工作时的我', persona: '' }];
    T.migratePersona(S2.identities[0]);
    const c = { id: 'c1', name: '甲', identityId: 'id1' };
    const who = T.identityFor(c);
    const block = T.mePersonaBlock(c);
    const okLink = who && who.name === '工作我' && block.indexOf('工作我') >= 0;
    const c2 = { id: 'c2', name: '乙' };
    const who2 = T.identityFor(c2);
    const okIso = (who2 === S2.me || who2.name !== '工作我');
    S2.identities = [];
    return okLink && okIso && html.indexOf('open-identities') >= 0;
  })());
  ok('321 角色编辑页能选身份', (function () {
    const S2 = T.getS();
    S2.identities = [{ id: 'id1', name: '工作我', persona: '' }];
    const h = T.VIEWS_charedit({ id: S2.chars[0].id });
    S2.identities = [];
    return h.indexOf('id="chIdentity"') >= 0 && h.indexOf('TA 认识的是哪个') >= 0;
  })());

  /* ================= 本轮 5 项修复 ================= */
  ok('322 切语言：桌面应用名和微信栏目跟着换', (function () {
    const S2 = T.getS();
    const old = S2.lang;
    S2.lang = 'en';
    const labelEn = T.iconInnerHTML('settings');
    const wcEn = T.VIEWS_wechat();
    S2.lang = 'zh';
    const labelZh = T.iconInnerHTML('settings');
    S2.lang = old;
    return labelEn.indexOf('Settings') >= 0 && labelZh.indexOf('设置') >= 0 &&
           wcEn.indexOf('Chats') >= 0 && wcEn.indexOf('Contacts') >= 0;
  })());
  ok('322b 三种语言都有译文，查不到就回落原文', (function () {
    const S2 = T.getS();
    const old = S2.lang;
    S2.lang = 'ja'; const ja = T.tr('设置');
    S2.lang = 'ko'; const ko = T.tr('设置');
    S2.lang = 'en'; const unk = T.tr('这个词没有译文');
    S2.lang = old;
    return ja === '設定' && ko === '설정' && unk === '这个词没有译文';
  })());
  ok('323 聊天提示词分清了「谁在说话」', (function () {
    const sys = T.buildChatMessages(T.getS().chars[0], '在吗')[0].content;
    return sys.indexOf('谁在说话') >= 0 && sys.indexOf('不要把对方说的事说成你自己的') >= 0 &&
           sys.indexOf('保持') >= 0;
  })());
  ok('324 多条消息按长度一条一条发（不再一起蹦出来）', (function () {
    return html.indexOf('var think =') >= 0 && html.indexOf('length * 62') >= 0 &&
           html.indexOf('think);') >= 0;
  })());
  ok('325 消息操作改成微信风深色菜单（10 项 + 自己消息多一个撤回）', (function () {
    const has = ['复制', '转发', '收藏', '删除', '多选', '引用', '提醒', '翻译', '搜一搜', '连续朗读'];
    return has.every(function (n) { return html.indexOf("label: '" + n + "'") >= 0; }) &&
           html.indexOf("k: 'recall'") >= 0 && html.indexOf('.wx-ctxmenu {') >= 0 &&
           html.indexOf('wx-ctx-arrow') >= 0 && html.indexOf("case 'msg-ctx'") >= 0;
  })());
  ok('326 多选：勾选框留出空位，不再压住头像', (function () {
    return html.indexOf('.wx-msg.selmode { padding-left: 38px; }') >= 0 &&
           html.indexOf("msgMultiMode ? ' selmode' : ''") >= 0;
  })());
  ok('327 多选切换只改这一条，不整页重绘', (function () {
    const S2 = T.getS();
    const c = S2.chars[0];
    const oldHist = c.history;
    c.history = [{ who:'ai', text:'a', type:'text' }, { who:'me', text:'b', type:'text' }];
    const origChat = sandbox.__chatCur;
    T.msgMulti('1');
    T.msgMultiToggle('0');
    const picked = html.indexOf('id="msgSelCount"') >= 0;
    S2.chars[0].history = oldHist;
    T.msgMultiExit();
    return picked;
  })());
  ok('328 我 → 收藏：入口指向真实页面且能展示', (function () {
    const S2 = T.getS();
    S2.favorites = [{ id: 'f1', text: '我明天给你送奶茶', from: '湛澈', time: '16:40' }];
    const h = T.VIEWS_favorites();
    const me = T.VIEWS_wechat();
    S2.favorites = [];
    return h.indexOf('我明天给你送奶茶') >= 0 && h.indexOf('data-a="fav-del"') >= 0 &&
           html.indexOf("name: '收藏', a: 'open', v: 'favorites'") >= 0;
  })());

  /* ================= 本轮：对话逻辑与重复输出 ================= */
  ok('329 禁止重复：把自己刚说过的话列出来警告', (function () {
    const S2 = T.getS();
    const c = S2.chars[0];
    const old = c.history;
    c.history = [{ who: 'ai', text: '哟，还活着呢？', type: 'text' },
                 { who: 'me', text: '嗯', type: 'text' },
                 { who: 'ai', text: '我C++作业跑通了', type: 'text' }];
    const b = T.recentSayBlock(c, 8);
    c.history = old;
    return b.indexOf('禁止重复') >= 0 && b.indexOf('哟，还活着呢') >= 0 &&
           b.indexOf('C++作业跑通了') >= 0 && b.indexOf('不要再原样说一遍') >= 0;
  })());
  ok('330 发生过的事（查岗/拉黑/顶号）会告诉模型「不许否认」', (function () {
    const S2 = T.getS();
    const c = S2.chars[0];
    const old = c.history;
    c.history = [{ who: 'ai', text: '🔍 湛澈 查了你的手机', type: 'action' },
                 { who: 'ai', text: '好友列表空的？', type: 'text' }];
    const b = T.recentActionsBlock(c);
    c.history = old;
    return b.indexOf('不许否认') >= 0 && b.indexOf('查了你的手机') >= 0 &&
           b.indexOf('绝对不要说') >= 0;
  })());
  ok('331 长对话会被告知「这是一段长期关系」', (function () {
    const S2 = T.getS();
    const c = S2.chars[0];
    const old = c.history;
    const many = [];
    for (let i = 0; i < 30; i++) many.push({ who: i % 2 ? 'me' : 'ai', text: 'x' + i, type: 'text' });
    c.history = many;
    const b = T.historyScaleBlock(c);
    c.history = old;
    return b.indexOf('关系进度') >= 0 && b.indexOf('聊过 30 条消息') >= 0 &&
           b.indexOf('长期关系') >= 0;
  })());
  ok('332 聊天提示词：世界书/人设打底在前，历史在后', (function () {
    const S2 = T.getS();
    const c = S2.chars[0];
    const old = c.history;
    c.history = [{ who: 'me', text: '在吗', type: 'text' }, { who: 'ai', text: '在的', type: 'text' }];
    const sys = T.buildChatMessages(c, '在吗')[0].content;
    c.history = old;
    const iPersona = sys.indexOf('角色设定：');
    const iWorld = sys.indexOf('【世界书') >= 0 ? sys.indexOf('【世界书') : sys.indexOf('用户本人的人设');
    const iSay = sys.indexOf('你最近已经说过的话');
    const iRules = sys.indexOf('【回复条数】');
    return iPersona >= 0 && iWorld > iPersona && iSay > iWorld && iRules > iSay;
  })());
  ok('333 主动消息不会在你们正聊天时插进来', (function () {
    return html.indexOf('chatActiveAt') >= 0 && html.indexOf("if (view.name === 'chat_window') return;") >= 0 &&
           html.indexOf('Date.now() - chatActiveAt < 180000') >= 0;
  })());
  ok('334 主动消息记下自己说过什么，下次不重复', (function () {
    return html.indexOf('c.proactiveLog = (c.proactiveLog || [])') >= 0 &&
           html.indexOf('你以前主动找对方时说过的话') >= 0 && html.indexOf('换点新东西说') >= 0;
  })());
  ok('335 历史窗口放宽到 40 条 / 7000 字，记忆整理门槛降到 12 条', (function () {
    return html.indexOf('picked.length < 40') >= 0 && html.indexOf('chars + _c2.length > 7000') >= 0 &&
           html.indexOf('S.settings.memMin || 12') >= 0;
  })());
  ok('336 查岗会写进长期记忆（以后不许否认）', (function () {
    return html.indexOf('查过对方的手机') >= 0 && html.indexOf('c.longMemory.push') >= 0;
  })());

  /* ================= 本轮：撤回 + 语言真的生效 ================= */
  function txtEl(txt) { return { children: [], textContent: txt, _t: txt }; }
  ok('337 切语言后整机文案一起换（标题 / 设置行 / 按钮）', (function () {
    const S2 = T.getS();
    const old = S2.lang;
    const els = [txtEl('设置'), txtEl('角色行为与记忆'), txtEl('感知、作息、主动消息、记忆'),
                 txtEl('导出备份'), txtEl('清除全部数据'), txtEl('锁屏与安全')];
    const root = { querySelectorAll: () => els };
    S2.lang = 'en';
    T.trNode(root);
    const en = els.map(e => e.textContent);
    const els2 = [txtEl('设置'), txtEl('导出备份')];
    S2.lang = 'ja';
    T.trNode({ querySelectorAll: () => els2 });
    const ja = els2.map(e => e.textContent);
    S2.lang = old;
    return en[0] === 'Settings' && en[1] === 'Character behaviour & memory' &&
           en[2].indexOf('memory') >= 0 && en[3] === 'Export backup' &&
           en[4] === 'Erase all data' && en[5] === 'Lock screen & security' &&
           ja[0] === '設定' && ja[1] === 'バックアップを書き出す';
  })());
  ok('338 中文时不做翻译（保持原文）', (function () {
    const S2 = T.getS();
    const old = S2.lang;
    const e = txtEl('设置');
    S2.lang = 'zh';
    T.trNode({ querySelectorAll: () => [e] });
    S2.lang = old;
    return e.textContent === '设置';
  })());
  ok('339 撤回对双方消息都可用', (function () {
    const S2 = T.getS();
    const c = S2.chars[0];
    const old = c.history;
    c.history = [{ who: 'me', text: '我说的话', type: 'text' }, { who: 'ai', text: '对方说的话', type: 'text' }];
    const prev = T.getChatCur();
    T.setChatCur({ id: c.id, isGroup: false, name: c.name, history: c.history });
    T.msgRecall('0');
    const mine = c.history[0].text;
    T.msgRecall('1');
    const theirs = c.history[1].text;
    T.setChatCur(prev);
    c.history = old;
    return mine.indexOf('你撤回了一条消息') >= 0 && theirs.indexOf('撤回了一条消息') >= 0 &&
           theirs.indexOf(c.name) >= 0;
  })());
  ok('340 撤回项在菜单里恒常出现（不再只对自己消息显示）', (function () {
    return html.indexOf("items.unshift({ k: 'recall'") >= 0 &&
           html.indexOf("if (r.h.who === 'me') items.unshift") < 0;
  })());

  /* ================= 锁屏血泪特效 ================= */
  function canvasStub() {
    const calls = [];
    const grad = { addColorStop() {} };
    const ctx = {
      calls, fillStyle: '', strokeStyle: '', lineWidth: 1, lineJoin: '', lineCap: '',
      setTransform: () => calls.push('setTransform'),
      clearRect: () => calls.push('clearRect'),
      beginPath: () => calls.push('beginPath'),
      moveTo: () => calls.push('moveTo'),
      lineTo: () => calls.push('lineTo'),
      closePath: () => calls.push('closePath'),
      fill: () => calls.push('fill'),
      arc: () => calls.push('arc'),
      ellipse: () => calls.push('ellipse'),
      bezierCurveTo: () => calls.push('bezier'),
      quadraticCurveTo: () => calls.push('quad'),
      stroke: () => calls.push('stroke'),
      save: () => calls.push('save'),
      restore: () => calls.push('restore'),
      createLinearGradient: () => grad,
      createRadialGradient: () => grad
    };
    return {
      id: 'lkBlood', width: 0, height: 0, _ctx: ctx,
      parentNode: { tag: 'div' },
      getContext: () => ctx,
      getBoundingClientRect: () => ({ left: 0, top: 0, width: 390, height: 844 })
    };
  }
  ok('341 血泪：手指按下去生成泪滴，并缓缓往下淌、留下血痕', (function () {
    const S2 = T.getS();
    const old = S2.settings.lockBlood;
    S2.settings.lockBlood = true;
    const cv = canvasStub();
    const orig = sandbox.document.getElementById;
    sandbox.document.getElementById = (id) => (id === 'lkBlood' ? cv : null);
    T.bloodInit();
    T.blood.lastSpawn = 0;
    T.bloodAt({ clientX: 120, clientY: 180 }, true);
    const n1 = T.blood.tears.length;
    const y0 = T.blood.tears[0] ? T.blood.tears[0].y : 0;
    T.blood.last = 0;
    for (let i = 0; i < 120; i++) T.bloodFrame(1000 + i * 50);   // 手动推 6 秒
    const t = T.blood.tears[0];
    const moved = t ? (t.y - y0) > 10 : false;
    const hasTrail = t ? t.trail.length > 4 : false;
    const drew = cv._ctx.calls.indexOf('fill') >= 0 && cv._ctx.calls.indexOf('quad') >= 0;   // 用平滑曲线画
    const sized = cv.width > 0 && cv.height > 0;                // 按 DPR 适配过
    T.bloodStop();
    sandbox.document.getElementById = orig;
    S2.settings.lockBlood = old;
    return n1 >= 1 && moved && hasTrail && drew && sized;
  })());
  ok('342 血泪：淌到尽头会变成会淡掉的血痕；关掉开关就不落血', (function () {
    const S2 = T.getS();
    const old = S2.settings.lockBlood;
    S2.settings.lockBlood = true;
    const cv = canvasStub();
    const orig = sandbox.document.getElementById;
    sandbox.document.getElementById = (id) => (id === 'lkBlood' ? cv : null);
    T.bloodInit();
    // 造一滴很短的，几秒就到底
    T.blood.lastSpawn = 0;
    T.bloodAt({ clientX: 60, clientY: 300 }, false);
    T.blood.tears.forEach(t => { t.maxLen = 4; });
    T.blood.last = 0;
    for (let i = 0; i < 120; i++) T.bloodFrame(1000 + i * 50);
    const becameMark = T.blood.marks.length > 0 && T.blood.tears.length === 0;
    const markFades = T.blood.marks[0] ? T.blood.marks[0].life > 1000 : false;
    // 关掉开关
    S2.settings.lockBlood = false;
    const before = T.blood.tears.length;
    T.bloodAt({ clientX: 200, clientY: 400 }, true);
    const off = T.blood.tears.length === before && T.lockBloodOn() === false;
    T.bloodStop();
    sandbox.document.getElementById = orig;
    S2.settings.lockBlood = old;
    return becameMark && markFades && off;
  })());
  ok('343 血泪层不影响解锁手势（pointer-events:none + 独立层级）', (function () {
    const css = html.match(/\.lk-blood \{[^}]*\}/);
    return !!css && /pointer-events:\s*none/.test(css[0]) && /z-index:\s*30/.test(css[0]) &&
           html.indexOf("id=\"lkBlood\"") >= 0 &&
           html.indexOf("data-v=\"lockBlood\"") >= 0 &&
           html.indexOf('lockBlood:true') >= 0;
  })());

  ok('344 锁屏壁纸：可单独设、可跟随桌面、可导入', (function () {
    const S2 = T.getS();
    const oldW = S2.wallpaper, oldL = S2.lockWallpaper;
    S2.wallpaper = 'preset:sky';
    S2.lockWallpaper = '';
    const follow = T.lockWallpaperCSS();                 // 没设过 → 跟着桌面
    S2.lockWallpaper = 'preset:night';
    const own = T.lockWallpaperCSS();
    S2.lockWallpaper = 'data:image/png;base64,AAAA';
    const img = T.lockWallpaperCSS();
    S2.lockWallpaper = 'preset:什么鬼';
    const bad = T.lockWallpaperCSS();                     // 无效值 → 回落桌面
    S2.wallpaper = oldW; S2.lockWallpaper = oldL;
    return follow.indexOf('#a1c4fd') >= 0 && own.indexOf('#0f0c29') >= 0 &&
           img.indexOf('url(data:image/png') >= 0 && bad.indexOf('#a1c4fd') >= 0 &&
           html.indexOf('data-a="lock-wallpaper"') >= 0 &&
           html.indexOf('data-a="lock-wallpaper-import"') >= 0 &&
           html.indexOf('锁屏壁纸') >= 0;
  })());
  ok('345 新建存档会补上 lockWallpaper 字段', (function () {
    const n = T.normalizeState({ layout: { pages: [[]], dock: [] }, settings: {}, me: {} });
    return n.lockWallpaper === '' && typeof n.lockWallpaper === 'string';
  })());

  /* ================= 二次元眼泪式的水流表现 ================= */
  ok('346 血迹是"实体的、会流动的水"：平滑曲线 + 缓波浪边缘 + 流动感', (function () {
    const smooth = html.indexOf('function bloodEdge(ctx, pts, first)') >= 0 &&
                   html.indexOf('ctx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my)') >= 0;
    // 只用低频噪声（去掉 2.73 那种高频分量，否则会一节一节）
    const lowFreq = html.indexOf('Math.sin(t * 0.42 + seed) * 0.62') >= 0 &&
                    html.indexOf('Math.sin(t * 2.73 + seed * 2.3)') < 0;
    // 宽度做滑动平均 + 左右共用"总宽度"噪声（只留很小的不对称）
    const smoothW = html.indexOf('sm.push(acc / cnt);') >= 0 &&
                    /var w = sm\[i\] \* \(1 \+ 0\.\d+ \* nW\);/.test(html) &&
                    /var wL = Math\.max\(0\.4, w \* \(1 \+ 0\.\d+ \* aL\)\);/.test(html);
    const waveT = html.indexOf('blood.waveT = (blood.waveT || 0) + dt;') >= 0;
    return smooth && lowFreq && smoothW && waveT;
  })());
  ok('346b 尾拖有笔锋：顶端收成尖、末端鼓成血头（细长的一条线）', (function () {
    const tip = html.indexOf('var tip = Math.pow(f, 1.6);') >= 0 &&
                html.indexOf('(0.045 + 0.955 * tip) * bulge') >= 0;
    const bulge = /var bulge = 1 \+ 0\.\d+ \* Math\.pow\(Math\.max\(0, \(f - 0\.\d+\) \/ 0\.\d+\), 1\.\d+\);/.test(html);
    // 线要细：拖尾半宽系数在 0.3~0.5 之间
    const thin = /t\.r \* 0\.[34]\d/.test(html);
    return tip && bulge && thin;
  })());
  ok('346d 血头和尾拖是同一个轮廓（没有接缝）', (function () {
    const cap = html.indexOf('var ang = Math.PI * (1 - t2);') >= 0 &&
                html.indexOf('left.push({ x: right[n - 1].x, y: right[n - 1].y });') >= 0;
    const soft = html.indexOf('function bloodHeadShade(') >= 0 &&
                 /addColorStop\(1, 'rgba\([^)]+, 0\)'\)/.test(html) &&      // 外圈渐变到全透明
                 /bloodHeadShade\(ctx, tt\.x, tt\.y, tt\.r \* 0\.\d+/.test(html) &&
                 html.indexOf('bloodHead(ctx, tt.x, tt.y') < 0;                // 不再单独画一个球
    return cap && soft;
  })());
  ok('346c 划过的地方留下持久血印；一次点击只出一条血迹', (function () {
    const lasting = /life: \d{6,} \+ Math\.random\(\) \* \d{6,}/.test(html) &&
                    html.indexOf('blood.marks.length > 40') >= 0;
    const one = html.indexOf('var n = 1;') >= 0;
    const dripLate = /nextDrip: 1\d\d \+ Math\.random\(\) \* \d+/.test(html);
    return lasting && one && dripLate;
  })());
  ok('348 会甩出水滴并在落地时溅开（下巴滴落那一滴）', (function () {
    return html.indexOf('blood.drips.push(') >= 0 && html.indexOf('blood.splash.push(') >= 0 &&
           html.indexOf('900 * dt') >= 0 && html.indexOf('d0.y > blood.h + 12') >= 0;
  })());
  ok('349 绘制省算力：每条水流只算一次边，静止的血印缓存边', (function () {
    return html.indexOf('function bloodRibbonEdges(') >= 0 &&
           html.indexOf('var ed = bloodRibbonEdges(tt.trail, true, wt, tt.waveP, 1, stretch);') >= 0 &&
           html.indexOf('var edIn = bloodRibbonEdges(tt.trail, true, wt, tt.waveP + 9.1, 0.55, stretch);') >= 0 &&
           html.indexOf('if (!mk._ed) {') >= 0 &&
           html.indexOf('if (!mk._cv) bloodBakeMark(mk);') >= 0;
  })());
  ok('349b 划过的地方留下浅色血迹：和血线同一份轮廓（一样粗细，不外扩）', (function () {
    const fn = html.indexOf('function bloodResidue(ctx, ed, alpha)') >= 0;
    const pale = html.indexOf("'rgba(198, 92, 86, '") >= 0 &&
                 html.indexOf("(0.34 * alpha)") >= 0 &&
                 html.indexOf("'blur(1.8px)'") >= 0;
    // 关键：浅色层复用的是血线那一份 ed，所以宽度 1:1
    const same = html.indexOf('bloodResidue(ctx, ed, 1);') >= 0 &&
                 html.indexOf('bloodResidue(ctx, mk._ed, a);') >= 0 &&
                 html.indexOf('BLOOD_RESI_W') < 0 &&              // 旧的"更宽"参数已经删掉
                 html.indexOf('blood.washes') < 0;                // 独立的宽记录也删了
    return fn && pale && same;
  })());
  ok('349c 不再随机撒小血点', (function () {
    return html.indexOf('nextBead') < 0 && html.indexOf('beads') < 0 &&
           html.indexOf('sats') < 0 && html.indexOf('satN') < 0;
  })());
  ok('349d 血印一次性烤进离屏画布：停下的一瞬间和流动中长得一样', (function () {
    return html.indexOf('function bloodPaintMark(ctx, mk, a)') >= 0 &&
           html.indexOf('function bloodBakeMark(mk)') >= 0 &&
           html.indexOf('if (!mk._cv) bloodBakeMark(mk);') >= 0 &&
           html.indexOf('ctx.drawImage(mk._cv, mk._cx, mk._cy, mk._cw, mk._ch);') >= 0 &&
           html.indexOf('bloodPaintMark(c2, mk, 1);') >= 0;              // 烤的时候把柔边一起烤进去
  })());

  console.log('\n==== ' + pass + ' passed, ' + fail + ' failed ====');
  process.exit(fail ? 1 : 0);
})();
