/* =========================================================
   Subloop prototype: test data and logic of the screens.
   Exported from the clickable prototype in Claude Design.
   All data below is made up; nothing is saved or sent anywhere.
   ========================================================= */
var SL_CATS = [
  ['Streaming', 'var(--categoryStreaming, #fc70a1)'],
  ['Music', 'var(--categoryMusic, #73b912)'],
  ['Cloud', 'var(--categoryCloud, #5fa9fd)'],
  ['AI tools', 'var(--categoryAITools, #fd772c)'],
  ['Software', 'var(--categorySoftware, #35dbd0)'],
  ['Fitness', 'var(--categoryFitness, #896ef6)'],
  ['News', 'var(--categoryNews, #eab926)'],
  ['Other', 'var(--categoryOther, #62676f)']
];
function slColor(cat) { for (var i = 0; i < SL_CATS.length; i++) if (SL_CATS[i][0] === cat) return SL_CATS[i][1]; return SL_CATS[7][1]; }
var APPLE_STEPS = ['Open Settings on your iPhone and tap your name.', 'Tap Subscriptions and choose this one.', 'Tap Cancel subscription. It stays active until the paid period ends.'];
function slSeed() {
  return [
    { id: 'spotify', name: 'Spotify', init: 'S', cat: 'Music', amount: 299, day: 6, cycle: 'mo', conf: 'high', raw: 'SPOTIFY P2F8C1 STOCKHOLM', why: 'Charged on the 6th, 6 months in a row. The price went up from ₴200 to ₴299 in November.', hist: [['Sep', 200], ['Oct', 200], ['Nov', 299]], steps: ['Open spotify.com and log in.', 'Go to Account, then Manage your plan.', 'Tap Cancel Premium. You keep it until the end of the paid month.'] },
    { id: 'icloud', name: 'iCloud+', init: 'i', cat: 'Cloud', amount: 119, day: 7, cycle: 'mo', conf: 'high', raw: 'APPLE.COM/BILL ICLOUD', why: 'Charged ₴119 on the 7th, 8 months in a row.', hist: [['Sep', 119], ['Oct', 119], ['Nov', 119]], steps: APPLE_STEPS },
    { id: 'netflix', name: 'Netflix', init: 'N', cat: 'Streaming', amount: 299, day: 9, cycle: 'mo', conf: 'high', raw: 'NETFLIX.COM AMSTERDAM', why: 'Charged ₴299 on the 9th, 5 months in a row.', hist: [['Sep', 299], ['Oct', 299], ['Nov', 299]], steps: ['Open netflix.com and go to Account.', 'Tap Cancel membership.', 'Confirm. You can watch until the end of the billing period.'] },
    { id: 'megogo', name: 'MEGOGO', init: 'M', cat: 'Streaming', amount: 199, day: 12, cycle: 'mo', conf: 'high', raw: 'MEGOGO.NET KYIV', why: 'Charged ₴199 on the 12th, 4 months in a row.', hist: [['Sep', 199], ['Oct', 199], ['Nov', 199]], steps: ['Open megogo.net and go to your Profile.', 'Open Subscriptions and choose this plan.', 'Tap Turn off auto-renewal.'] },
    { id: 'youtube', name: 'YouTube Premium', init: 'Y', cat: 'Streaming', amount: 149, day: 18, cycle: 'mo', conf: 'high', raw: 'GOOGLE *YOUTUBEPREMIUM', why: 'Charged ₴149 on the 18th, 7 months in a row.', hist: [['Sep', 149], ['Oct', 149], ['Nov', 149]], steps: ['Open the YouTube app and tap your picture.', 'Go to Purchases and memberships.', 'Choose Premium, then Deactivate.'] },
    { id: 'chatgpt', name: 'ChatGPT Plus', init: 'C', cat: 'AI tools', amount: 840, day: 21, cycle: 'mo', conf: 'medium', raw: 'OPENAI *CHATGPT SUBSCR', why: 'Charged on the 21st, 3 months in a row. The amount moves a little each month, so it is probably paid in dollars.', hist: [['Sep', 826], ['Oct', 838], ['Nov', 840]], steps: ['Open chatgpt.com and go to Settings.', 'Open Account, then Manage.', 'Tap Cancel plan.'] },
    { id: 'appstore', name: 'App Store app', init: 'A', cat: 'Software', amount: 99, day: 25, cycle: 'mo', conf: 'medium', raw: 'APPLE.COM/BILL', why: '₴99 on the 25th, 3 months in a row. Apple doesn’t say which app it is. Rename it if you know.', hist: [['Sep', 99], ['Oct', 99], ['Nov', 99]], steps: APPLE_STEPS },
    { id: 'gym', name: 'LIQPAY*SPORTLIFE', init: 'L', cat: 'Fitness', amount: 1050, day: 1, cycle: 'mo', conf: 'low', raw: 'LIQPAY*SPORTLIFE', why: '₴1,050 on the 1st, twice. We don’t know this name. Is it a gym membership?', hist: [['Oct', 1050], ['Nov', 1050]], steps: ['Ask at the gym front desk or in its app.', 'Memberships often need notice in writing.', 'Check your contract for the notice period.'] },
    { id: 'paypal', name: 'PAYPAL *XYZ', init: 'P', cat: 'Other', amount: 245, day: 14, cycle: 'mo', conf: 'low', raw: 'PAYPAL *XYZ', why: '₴245 twice, 30 days apart. PayPal hides the real shop name. Do you know what this is?', hist: [['Oct', 245], ['Nov', 245]], steps: ['Open paypal.com and go to Settings.', 'Open Payments, then Automatic payments.', 'Find this shop and tap Cancel.'] },
    { id: 'rozetka', name: 'Rozetka', init: 'R', cat: 'Other', amount: 1299, day: 3, cycle: 'mo', conf: 'low', raw: 'ROZETKA.UA', why: 'Charged once, on 3 Nov. This looks like a one-time purchase, not a subscription.', hist: [['Nov', 1299]], steps: ['One-time purchases don’t need cancelling.'] }
  ].map(function (s) { s.status = 'pending'; s.rem = (s.id === 'spotify' || s.id === 'netflix'); return s; });
}
function slLogo(id) {
  if (id === 'chatgpt') return 'img/chatgpt.png';
  if (id === 'rozetka') return 'img/rozetka.png';
  var g = {
    icloud: '<rect width="40" height="40" rx="9" fill="#ffffff"/><path d="M13 28h15.5a5.5 5.5 0 0 0 .6-11 7.5 7.5 0 0 0-14.3 2.2A4.5 4.5 0 0 0 13 28z" fill="#3b9cf5"/>',
    megogo: '<rect width="40" height="40" rx="9" fill="#111111"/><text x="20" y="25" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="9.5" letter-spacing="-.3" fill="#ffffff">MEGOGO</text>',
    youtube: '<rect width="40" height="40" rx="9" fill="#ffffff"/><rect x="7" y="11" width="26" height="18" rx="5.5" fill="#ff0000"/><path d="M17.5 15.5v9l7.5-4.5z" fill="#ffffff"/>',
    chatgpt: '<rect width="40" height="40" rx="9" fill="#000000"/><g fill="none" stroke="#ffffff" stroke-width="2.2"><ellipse cx="20" cy="20" rx="10" ry="4.6"/><ellipse cx="20" cy="20" rx="10" ry="4.6" transform="rotate(60 20 20)"/><ellipse cx="20" cy="20" rx="10" ry="4.6" transform="rotate(120 20 20)"/></g>',
    appstore: '<defs><linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1ec5fb"/><stop offset="1" stop-color="#1a6dfb"/></linearGradient></defs><rect width="40" height="40" rx="9" fill="url(#a)"/><g stroke="#ffffff" stroke-width="2.6" stroke-linecap="round"><path d="M22.5 10.5L14 25.5M17.5 10.5L26 25.5M11 22h18M12.5 29l1.5-2.5"/></g>',
    paypal: '<rect width="40" height="40" rx="9" fill="#ffffff"/><text x="21" y="28" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-style="italic" font-weight="900" font-size="22" fill="#009cde">P</text><text x="19" y="26" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-style="italic" font-weight="900" font-size="22" fill="#003087">P</text>',
    rozetka: '<rect width="40" height="40" rx="9" fill="#00a046"/><circle cx="20" cy="20" r="10" fill="#ffffff"/><circle cx="16.5" cy="18" r="1.6" fill="#00a046"/><circle cx="23.5" cy="18" r="1.6" fill="#00a046"/><path d="M15.5 22.5c2.4 2.6 6.6 2.6 9 0" fill="none" stroke="#00a046" stroke-width="2" stroke-linecap="round"/>'
  }[id];
  return g ? 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40">' + g + '</svg>') : '';
}
function slMoney(n) { return '₴' + Math.round(n).toLocaleString('en-US'); }
function slDays(d) { return d > 5 ? d - 5 : d + 26; }
function slShort(d) { var x = slDays(d); if (x === 1) return 'Tomorrow'; if (x === 2) return 'In 2 days'; return d + (d > 5 ? ' Dec' : ' Jan'); }
function slLong(d) { var x = slDays(d); var date = d + (d > 5 ? ' Dec' : ' Jan'); if (x === 1) return 'Tomorrow, ' + date; if (x === 2) return 'In 2 days, ' + date; return date; }
function slOrd(d) { var s = ['th', 'st', 'nd', 'rd']; var v = d % 100; return d + (s[(v - 20) % 10] || s[v] || s[0]); }
function slMonthly(s) { return s.cycle === 'yr' ? s.amount / 12 : s.amount; }
var SL_SEP = 'inset 0 -1px 0 var(--separator, #e6e6e6)';
var SL_CHIPS = ['How much do I spend on streaming?', 'What can I cancel?', 'What charges this week?', 'Add Duolingo ₴249 on the 15th'];

class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = Object.assign(this.fresh(), this.startAt(props.start));
  }
  startAt(k) {
    // Opens the prototype on one screen. Used by the screen artboards below the prototype.
    if (!k || k === 'onb1') return {};
    var reviewed = slSeed().map(function (s) {
      s.status = s.conf === 'low' ? (s.id === 'rozetka' ? 'rejected' : 'pending') : 'confirmed';
      return s;
    });
    var app = function (extra) { return Object.assign({ screen: 'tabs', tab: 'home', subs: reviewed, notif: true }, extra || {}); };
    var map = {
      onb2: { onb: 2 },
      onb3: { onb: 3 },
      notif: { onb: 3, sysAlert: true },
      import: { screen: 'import' },
      processing: { screen: 'processing', procStep: 1 },
      review: { screen: 'review' },
      home: app(),
      homeMenu: app({ menu: true }),
      reminder: app({ banner: { id: 'spotify', title: 'Spotify · ₴299 · charges tomorrow', body: 'Renews on 6 Dec. Tap to review.' } }),
      subs: app({ tab: 'subs' }),
      subsEmpty: app({ tab: 'subs', subs: [] }),
      chat: app({ tab: 'chat' }),
      chatTyping: app({ tab: 'chat', draft: 'How much do I spend on music a year?', kb: true }),
      settings: app({ tab: 'settings' }),
      homeDark: app({ dark: true }),
      detail: app({ detail: 'spotify' }),
      add: app({ sheet: { mode: 'add' }, form: { name: '', amount: '', day: '15', cycle: 'mo', cat: 'Other', raw: '' } }),
      paywallA: app({ screen: 'paywall', tab: 'settings', variant: 'A' }),
      paywallB: app({ screen: 'paywall', tab: 'settings', variant: 'B' })
    };
    return map[k] || {};
  }
  fresh() {
    return { screen: 'onb', onb: 1, tab: 'home', method: 'csv', bank: 'monobank', subs: slSeed(), notif: false, dark: null, hide: false, menu: false,
      detail: null, detailFrom: 'tabs', sheet: null, form: null, filter: null, variant: null, purchased: false, banner: null, toast: null, sysAlert: false, ask: null,
      messages: [{ bot: true, text: 'Ask about your subscriptions. I only read what is on this phone, and I never change anything without your OK.' }],
      draft: '', typing: false, procStep: 0 };
  }
  componentWillUnmount() { (this.timers || []).forEach(clearTimeout); }
  later(fn, ms) { this.timers = this.timers || []; this.timers.push(setTimeout(fn, ms)); }
  componentDidUpdate() { if (this.chatEl) this.chatEl.scrollTop = this.chatEl.scrollHeight; }
  flash(text) { var self = this; this.setState({ toast: text }); this.later(function () { if (self.state.toast === text) self.setState({ toast: null }); }, 2400); }
  setSub(id, patch) { this.setState({ subs: this.state.subs.map(function (s) { return s.id === id ? Object.assign({}, s, patch) : s; }) }); }
  findSub(id) { return this.state.subs.filter(function (s) { return s.id === id; })[0]; }
  confirmed() { return this.state.subs.filter(function (s) { return s.status === 'confirmed'; }); }
  openDetail(id, from) { this.setState({ detail: id, detailFrom: from || 'tabs', menu: false, banner: null, histOpen: false }); }
  startImport() {
    var self = this;
    if (this.state.method === 'manual') { this.openManual(); return; }
    this.setState({ screen: 'processing', procStep: 0 });
    this.later(function () { self.setState({ procStep: 1 }); }, 700);
    this.later(function () { self.setState({ procStep: 2 }); }, 1400);
    this.later(function () { self.setState({ screen: 'review', procStep: 3 }); }, 2200);
  }
  openManual() { this.setState({ menu: false, sheet: { mode: 'add' }, form: { name: '', amount: '', day: '15', cycle: 'mo', cat: 'Other', raw: '' } }); }
  openEdit(id) { var s = this.findSub(id); this.setState({ sheet: { mode: 'edit', id: id }, form: { name: s.name, amount: String(s.amount), day: String(s.day), cycle: s.cycle, cat: s.cat, raw: s.raw } }); }
  saveSheet() {
    var f = this.state.form, sh = this.state.sheet;
    var amt = parseInt(String(f.amount).replace(/[^\d]/g, ''), 10), day = parseInt(f.day, 10);
    if (!f.name.trim()) { this.setState({ form: Object.assign({}, f, { error: 'Add a name.' }) }); return; }
    if (!amt) { this.setState({ form: Object.assign({}, f, { error: 'Add the amount in hryvnias.' }) }); return; }
    if (!(day >= 1 && day <= 31)) { this.setState({ form: Object.assign({}, f, { error: 'Day should be from 1 to 31.' }) }); return; }
    var patch = { name: f.name.trim(), amount: amt, day: day, cycle: f.cycle, cat: f.cat, status: 'confirmed' };
    if (sh.mode === 'edit') { this.setSub(sh.id, Object.assign({ init: patch.name.charAt(0).toUpperCase() }, patch)); this.setState({ sheet: null }); this.flash('Saved ' + patch.name); return; }
    var s = Object.assign({ src: 'user', id: 'm' + Date.now(), init: patch.name.charAt(0).toUpperCase(), conf: 'high', raw: 'Added by you', why: 'Added by you.', hist: [], steps: ['Look for this service in your bank app or email receipts.', 'Cancel in the service’s account settings.'], rem: this.state.notif }, patch);
    var into = this.state.screen === 'import' ? { screen: 'tabs', tab: 'subs' } : {};
    this.setState(Object.assign({ subs: this.state.subs.concat([s]), sheet: null }, into));
    this.flash('Added ' + s.name);
  }
  send(text) {
    var self = this; text = (text || '').trim(); if (!text) return;
    var msgs = this.state.messages.concat([{ user: true, text: text }]);
    this.setState({ messages: msgs, draft: '', typing: true });
    this.later(function () { self.setState({ typing: false, messages: self.state.messages.concat([self.reply(text)]) }); }, 900);
  }
  reply(text) {
    var t = text.toLowerCase(), subs = this.confirmed();
    if (!subs.length && !/add|додай/.test(t)) return { bot: true, text: 'You have no confirmed subscriptions yet, so I have nothing to count.', action: 'import', actionLabel: 'Import a statement' };
    if (/stream|стрім/.test(t)) {
      var st = subs.filter(function (s) { return s.cat === 'Streaming'; });
      var tot = st.reduce(function (a, s) { return a + slMonthly(s); }, 0), mx = Math.max.apply(null, st.map(slMonthly).concat([1]));
      return { bot: true, text: 'Streaming is ' + st.length + ' subscriptions:', big: slMoney(tot), bigSub: ' / month · ' + slMoney(tot * 12) + ' / year', list: st.map(function (s) { return { id: s.id, name: s.name, amount: slMoney(slMonthly(s)), sub: 'Next: ' + slLong(s.day), w: Math.round(slMonthly(s) / mx * 100) + '%' }; }) };
    }
    if (/cancel|save|скасу|економ/.test(t)) {
      var list = [], ids = subs.map(function (s) { return s.id; });
      if (ids.indexOf('netflix') > -1 && ids.indexOf('megogo') > -1) { list.push({ id: 'megogo', name: 'MEGOGO', amount: '₴199', sub: 'Overlaps with Netflix: both are streaming' }); }
      if (ids.indexOf('spotify') > -1) list.push({ id: 'spotify', name: 'Spotify', amount: '₴299', sub: 'Price went up from ₴200 in November' });
      var gym = subs.filter(function (s) { return s.id === 'gym'; })[0];
      if (gym) list.push({ id: 'gym', name: gym.name, amount: '₴1,050', sub: 'Your biggest one. Still going?' });
      if (!list.length) return { bot: true, text: 'Nothing stands out: no duplicates or price rises right now.' };
      return { bot: true, text: 'These might be worth a look:', list: list, note: 'This is only a suggestion. We never cancel anything for you.' };
    }
    if (/week|soon|тижн/.test(t)) {
      var wk = subs.filter(function (s) { return slDays(s.day) <= 7; }).sort(function (a, b) { return slDays(a.day) - slDays(b.day); });
      if (!wk.length) return { bot: true, text: 'Nothing charges in the next 7 days.' };
      var sum = wk.reduce(function (a, s) { return a + s.amount; }, 0);
      return { bot: true, text: wk.length + ' charges in the next 7 days:', big: slMoney(sum), bigSub: ' in total', list: wk.map(function (s) { return { id: s.id, name: s.name, amount: slMoney(s.amount), sub: slLong(s.day) + (s.rem ? ' · reminder on' : '') }; }), action: 'remindWeek', actionLabel: 'Remind me about all' };
    }
    if (/\$|usd|eur|€|долар/.test(t)) return { bot: true, unsure: true, text: 'We count everything in hryvnias for now. Tell me the amount in ₴, for example “Add Duolingo ₴249 on the 15th”.' };
    var m = text.match(/(?:add|додай)\s+(.+?)\s+₴?\s*(\d[\d,]*)\s*(?:₴|uah|грн|hryvnias)?(?:.*?(\d{1,2}))?/i);
    if (m) {
      var name = m[1].replace(/\s+(for|за)$/i, ''), amt = parseInt(m[2].replace(/,/g, ''), 10), day = m[3] ? parseInt(m[3], 10) : null;
      if (!day || day > 31) return { bot: true, unsure: true, text: 'On which day of the month is ' + name + ' charged? For example “Add ' + name + ' ₴' + amt + ' on the 15th”.' };
      return { bot: true, text: 'Add this subscription? Nothing is saved until you say so.', confirm: { name: name, amount: amt, day: day, state: 'pending' } };
    }
    return { bot: true, unsure: true, text: 'I’m not sure what you mean. I can tell you what you spend, what charges soon, what could go, or add a subscription. Try a suggestion below.' };
  }
  chatAction(kind) {
    var self = this;
    if (kind === 'import') { this.setState({ screen: 'import' }); return; }
    if (kind === 'remindWeek') {
      this.setState({ notif: true, subs: this.state.subs.map(function (s) { return (s.status === 'confirmed' && slDays(s.day) <= 7) ? Object.assign({}, s, { rem: true }) : s; }) });
      this.later(function () { self.setState({ messages: self.state.messages.concat([{ bot: true, text: 'Done. You’ll get a reminder 1 day before each of these.' }]) }); }, 300);
    }
  }
  resolveConfirm(i, ok) {
    var msgs = this.state.messages.slice(), m = Object.assign({}, msgs[i]), c = Object.assign({}, m.confirm);
    c.state = ok ? 'added' : 'cancelled'; m.confirm = c; msgs[i] = m;
    var patch = { messages: msgs };
    if (ok) patch.subs = this.state.subs.concat([{ src: 'user', id: 'c' + Date.now(), name: c.name, init: c.name.charAt(0).toUpperCase(), cat: 'Other', amount: c.amount, day: c.day, cycle: 'mo', conf: 'high', raw: 'Added in chat', why: 'Added in chat.', hist: [], steps: ['Cancel in the service’s account settings.'], status: 'confirmed', rem: this.state.notif }]);
    this.setState(patch);
  }
  testReminder() {
    var self = this, c = this.confirmed().sort(function (a, b) { return slDays(a.day) - slDays(b.day); });
    var s = c.filter(function (x) { return slDays(x.day) >= 2; })[0] || c[0];
    if (!s) { this.flash('Add a subscription first'); return; }
    this.setState({ banner: { id: s.id, title: s.name + ' · ' + slMoney(s.amount) + ' · charges tomorrow', body: 'Renews on ' + s.day + (s.day > 5 ? ' Dec' : ' Jan') + '. Tap to review.' } });
    this.later(function () { self.setState({ banner: null }); }, 7000);
  }

  renderVals() {
    var self = this, st = this.state, scr = st.screen;
    var theme = st.dark === null ? (this.props.theme || 'light') : (st.dark ? 'dark' : 'light');
    var variant = st.variant || this.props.paywall || 'A';
    var hide = st.hide, money = function (n) { return hide ? '₴••••' : slMoney(n); };
    var subs = this.confirmed();
    var month = subs.reduce(function (a, s) { return a + slMonthly(s); }, 0);
    var ids = subs.map(function (s) { return s.id; });
    var pendingLow = st.subs.filter(function (s) { return s.status === 'pending'; });
    var go = function (patch) { return function () { self.setState(patch); }; };
    var seg = function (sel) { return { bg: sel ? 'var(--surfaceElevated, #ffffff)' : 'transparent', fg: sel ? 'var(--textPrimary, #1a1a1a)' : 'var(--textSecondary, #6b6b6b)' }; };
    var sw = function (on) { return { bg: on ? 'var(--success, #487100)' : 'var(--separator, #e6e6e6)', pos: on ? 'flex-end' : 'flex-start' }; };

    // onboarding
    var dots = [1, 2, 3].map(function (n) { return { go: go({ onb: n }), label: 'Page ' + n + ' of 3', w: n === st.onb ? '20px' : '8px', bg: n === st.onb ? 'var(--brand, #b3db5f)' : 'var(--textSecondary, #6b6b6b)', op: n === st.onb ? 1 : 0.75 }; });
    var exSubs = [['Netflix', 399, 'Streaming'], ['Spotify', 199, 'Music'], ['iCloud+', 119, 'Cloud'], ['ChatGPT Plus', 840, 'AI tools'], ['LinkedIn Premium', 1250, 'Software'], ['Gym', 1050, 'Fitness']].map(function (r) { return { name: r[0], amount: slMoney(r[1]), color: slColor(r[2]) }; });

    // import
    var mdefs = [['csv', '≡', 'Bank statement (CSV)', 'Export it from your bank app'], ['shot', '▣', 'Screenshots', 'Of your bank’s list of payments'], ['manual', '+', 'Add manually', 'Type in one subscription']];
    var methods = mdefs.map(function (m, i) { return { sel: st.method === m[0], pick: go({ method: m[0] }), glyph: m[1], title: m[2], sub: m[3], line: i < 2 ? SL_SEP : 'none' }; });
    var banks = ['monobank', 'PrivatBank'].map(function (b) { var s = seg(st.bank === b); return { name: b, sel: st.bank === b, pick: go({ bank: b }), bg: s.bg, fg: s.fg }; });
    var importCta = st.method === 'csv' ? 'Import ' + st.bank + ' statement' : st.method === 'shot' ? 'Choose screenshots' : 'Add manually';

    // processing
    var stepsTxt = [st.method === 'shot' ? 'Reading text from 3 screenshots' : 'Read 214 transactions from ' + st.bank, 'Looking for payments that repeat', 'Checking names and amounts'];
    var procSteps = stepsTxt.map(function (t, i) { var done = st.procStep > i; return { text: t, mark: done ? '✓' : '', dot: done ? 'var(--brand, #b3db5f)' : 'var(--fill, #f0f0f0)', fg: done || st.procStep === i ? 'var(--textPrimary, #1a1a1a)' : 'var(--textSecondary, #6b6b6b)' }; });

    // review
    var card = function (s) {
      var pend = s.status === 'pending', conf = s.status === 'confirmed', rej = s.status === 'rejected';
      return { isCard: true, isHeader: false, init: s.init, nf: s.id === 'netflix', sp: s.id === 'spotify', lg: slLogo(s.id), hasLg: !!slLogo(s.id), plain: s.id !== 'netflix' && s.id !== 'spotify' && !slLogo(s.id), name: s.name, line2: s.name === s.raw ? slShort(s.day) + ' · ' + s.cat : s.raw, amount: slMoney(s.amount), per: s.cycle === 'yr' ? '/yr' : '/mo',
        pending: pend, done: !pend, isConfirmed: conf, isRejected: rej, hi: s.conf === 'high', med: s.conf === 'medium', low: s.conf === 'low', why: s.conf === 'low' ? s.why : (String(s.why).match(/^.*?[.?!](?=\s|$)/) || [s.why])[0], op: rej ? 0.6 : 1,
        confirmLabel: s.conf === 'low' ? 'Yes, it is' : 'Confirm',
        statusText: conf ? 'Added' : 'Not a subscription', statusFg: conf ? 'var(--success, #487100)' : 'var(--textSecondary, #6b6b6b)',
        confirm: function () { self.setSub(s.id, { status: 'confirmed' }); }, reject: function () { self.setSub(s.id, { status: 'rejected' }); },
        undo: function () { self.setSub(s.id, { status: 'pending' }); }, edit: function () { self.openEdit(s.id); },
        swDown: function (e) { if (!pend) return; self._sw2 = { id: s.id, x: e.clientX, y: e.clientY, el: e.currentTarget, dx: 0, drag: false, pid: e.pointerId, past: false }; },
        swMove: function (e) {
          var g = self._sw2; if (!g || g.id !== s.id) return;
          var dx = e.clientX - g.x, dy = e.clientY - g.y;
          if (!g.drag) { if (Math.abs(dx) < 10) return; if (Math.abs(dy) > Math.abs(dx)) { self._sw2 = null; return; } g.drag = true; try { g.el.setPointerCapture(g.pid); } catch (err) {} g.el.style.transition = 'none'; }
          g.dx = dx; g.el.style.transform = 'translateX(' + dx + 'px) rotate(' + (dx / 20) + 'deg)';
          var p = Math.min(Math.abs(dx) / 100, 1), yes = g.el.querySelector('[data-sw=yes]'), no = g.el.querySelector('[data-sw=no]');
          if (yes) yes.style.opacity = dx > 0 ? p : 0; if (no) no.style.opacity = dx < 0 ? p : 0;
          var past = Math.abs(dx) > 100; if (past && !g.past && navigator.vibrate) navigator.vibrate(8); g.past = past;
        },
        swUp: function () {
          var g = self._sw2; self._sw2 = null; if (!g || g.id !== s.id || !g.drag) return;
          var el = g.el, clear = function () { ['yes', 'no'].forEach(function (k) { var x = el.querySelector('[data-sw=' + k + ']'); if (x) x.style.opacity = 0; }); };
          el.style.transition = 'transform .32s cubic-bezier(.2,.8,.3,1)';
          if (Math.abs(g.dx) > 100) { var dir = g.dx > 0 ? 1 : -1; el.style.transform = 'translateX(' + (dir * 140) + '%) rotate(' + (dir * 16) + 'deg)';
            setTimeout(function () { el.style.transition = 'none'; el.style.transform = ''; clear(); self.setSub(s.id, { status: dir > 0 ? 'confirmed' : 'rejected' }); }, 280);
          } else { el.style.transform = ''; clear(); }
        } };
    };
    var sure = st.subs.filter(function (s) { return s.conf !== 'low' && s.src !== 'user'; });
    var unsure = st.subs.filter(function (s) { return s.conf === 'low'; });
    var reviewItems = [{ isHeader: true, isCard: false, title: 'Likely subscriptions', sub: sure.length + ' payments that repeat on a schedule' }].concat(sure.map(card))
      .concat([{ isHeader: true, isCard: false, title: 'AI isn’t sure', sub: 'These stay out of your totals until you decide.' }]).concat(unsure.map(card));
    reviewItems.forEach(function (it, i) { it.dl = Math.min(i * 50, 500) + 'ms'; });
    var all = sure.concat(unsure), checked = all.filter(function (s) { return s.status !== 'pending'; }).length;
    var highPending = sure.filter(function (s) { return s.status === 'pending' && s.conf === 'high'; }).length;

    // home
    var upcoming = subs.filter(function (s) { return slDays(s.day) <= 7; }).sort(function (a, b) { return slDays(a.day) - slDays(b.day); });
    var weekSum = upcoming.reduce(function (a, s) { return a + s.amount; }, 0);
    var C = 2 * Math.PI * 68, start = 0;
    var catRaw = SL_CATS.map(function (c) { return { name: c[0], color: c[1], v: subs.filter(function (s) { return s.cat === c[0]; }).reduce(function (a, s) { return a + slMonthly(s); }, 0) }; }).filter(function (c) { return c.v > 0; });
    var cats = catRaw.map(function (c) {
      var len = month ? c.v / month * C : 0, sg = Math.max(len - 2, 0);
      var o = { name: c.name, color: c.color, amount: money(c.v), pct: Math.round(c.v / month * 100) + '%', dash: sg.toFixed(2) + ' ' + (C - sg).toFixed(2), offset: (-(start + 1)).toFixed(2), open: go({ tab: 'subs', filter: c.name }) };
      start += len; return o;
    });

    // subs list
    var listSrc = subs.filter(function (s) { return !st.filter || s.cat === st.filter; }).sort(function (a, b) { return slDays(a.day) - slDays(b.day); });
    var row = function (s, i, arr) { return { init: s.init, nf: s.id === 'netflix', sp: s.id === 'spotify', lg: slLogo(s.id), hasLg: !!slLogo(s.id), plain: s.id !== 'netflix' && s.id !== 'spotify' && !slLogo(s.id), name: s.name, dot: slColor(s.cat), when: s.cat + ' · ' + slShort(s.day), sub: s.cat + ' · ' + slShort(s.day), amount: money(s.amount), per: s.cycle === 'yr' ? '/yr' : '/mo', bell: s.rem && st.notif, line: 'none', dl: Math.min(i * 40, 400) + 'ms', open: function () { self.openDetail(s.id); } }; };

    // detail
    var d = null, ds = st.detail ? this.findSub(st.detail) : null;
    if (ds) {
      var h = ds.hist.map(function (x, i, arr) { var prev = i ? arr[i - 1][1] : x[1]; var up = x[1] > prev && x[1] - prev > 5; return { label: x[0] + ' 2026', amount: slMoney(x[1]), up: up, upText: up ? '+' + slMoney(x[1] - prev) : '', line: 'inset 0 -1px 0 var(--separator, #e6e6e6)' }; });
      h.push({ label: 'Next · ' + slLong(ds.day), amount: slMoney(ds.amount), up: false, upText: '', line: 'none' });
      var remOn = ds.rem && st.notif;
      d = { init: ds.init, nf: ds.id === 'netflix', sp: ds.id === 'spotify', lg: slLogo(ds.id), hasLg: !!slLogo(ds.id), plain: ds.id !== 'netflix' && ds.id !== 'spotify' && !slLogo(ds.id), name: ds.name, cat: ds.cat, dot: slColor(ds.cat), amount: money(ds.amount), per: ds.cycle === 'yr' ? '/ year' : '/ month', year: ds.cycle === 'yr' ? '' : money(ds.amount * 12) + ' a year',
        next: slLong(ds.day), billing: (ds.cycle === 'yr' ? 'Yearly' : 'Monthly') + ', on the ' + slOrd(ds.day), raw: ds.raw, histOpen: !!st.histOpen, histRot: st.histOpen ? '180deg' : '0deg', toggleHist: function () { self.setState({ histOpen: !self.state.histOpen }); }, why: ds.why, hasWhy: ds.src !== 'user' && !!ds.why, rem: remOn,
        remSub: remOn ? '1 day before, at 10:00' : (st.notif ? 'Off for this one' : 'Notifications are off'), remBg: sw(remOn).bg, remPos: sw(remOn).pos,
        toggleRem: function () { if (!st.notif) { self.setState({ notif: true }); self.setSub(ds.id, { rem: true }); self.flash('Reminders on'); } else self.setSub(ds.id, { rem: !ds.rem }); },
        hist: h, steps: ds.steps.map(function (t, i) { return { n: i + 1, text: t }; }),
        edit: function () { self.openEdit(ds.id); },
        remove: function () { self.setState({ ask: { kind: 'remove', id: ds.id, name: ds.name } }); } };
    }

    // sheet
    var f = st.form, form = null;
    if (f) {
      var setF = function (k) { return function (e) { var p = {}; p[k] = e.target.value; p.error = null; self.setState({ form: Object.assign({}, self.state.form, p) }); }; };
      form = { name: f.name, amount: f.amount, day: f.day, raw: f.raw, hasRaw: !!f.raw && st.sheet && st.sheet.mode === 'edit', onName: setF('name'), onAmount: setF('amount'), onDay: setF('day'), hasError: !!f.error, error: f.error || '',
        cycles: [['mo', 'Monthly'], ['yr', 'Yearly']].map(function (c) { var s = seg(f.cycle === c[0]); return { name: c[1], sel: f.cycle === c[0], bg: s.bg, fg: s.fg, pick: function () { self.setState({ form: Object.assign({}, self.state.form, { cycle: c[0] }) }); } }; }),
        cats: SL_CATS.map(function (c) { var on = f.cat === c[0]; return { name: c[0], color: c[1], sel: on, bg: on ? 'var(--brand, #b3db5f)' : 'var(--fill, #f0f0f0)', fg: on ? 'var(--onAccent, #1a1a1a)' : 'var(--textPrimary, #1a1a1a)', fw: on ? 600 : 400, pick: function () { self.setState({ form: Object.assign({}, self.state.form, { cat: c[0] }) }); } }; }) };
    }

    // chat
    var messages = st.messages.map(function (m, i) {
      var o = { user: !!m.user, bot: !!m.bot, text: m.text, unsure: !!m.unsure, hasBig: !!m.big, big: m.big || '', bigSub: m.bigSub || '', hasNote: !!m.note, note: m.note || '',
        hasList: !!(m.list && m.list.length), list: (m.list || []).map(function (r, j, arr) { var s = self.findSub(r.id); return { name: r.name, amount: r.amount, sub: r.sub, dot: slColor(s ? s.cat : 'Other'), hasBar: !!r.w, w: r.w || '0', line: j < arr.length - 1 ? SL_SEP : 'none', open: function () { self.openDetail(r.id); } }; }),
        hasAction: !!m.action, actionLabel: m.actionLabel || '', action: function () { self.chatAction(m.action); }, hasConfirm: !!m.confirm };
      if (m.confirm) { var c = m.confirm; o.cInit = c.name.charAt(0).toUpperCase(); o.cName = c.name; o.cSub = 'Monthly, on the ' + slOrd(c.day) + ' · Other'; o.cAmount = slMoney(c.amount) + '/mo'; o.cPending = c.state === 'pending'; o.cDone = c.state !== 'pending'; o.cResult = c.state === 'added' ? '✓ Added. You’ll see it on Home.' : 'Not added.'; o.cFg = c.state === 'added' ? 'var(--success, #487100)' : 'var(--textSecondary, #6b6b6b)'; o.ok = function () { self.resolveConfirm(i, true); }; o.no = function () { self.resolveConfirm(i, false); }; }
      return o;
    });

    var tab = function (k) { var on = st.tab === k; return { go: go({ tab: k, menu: false, filter: k === 'subs' ? st.filter : null }), on: on, off: !on, bg: 'transparent', fg: on ? (theme === 'dark' ? 'var(--brand, #b3db5f)' : 'var(--darkbrand, #11281a)') : 'var(--textSecondary, #6b6b6b)' }; };
    var isTabs = scr === 'tabs' && !st.detail;
    var plan = st.plan || (variant === 'B' ? 'once' : 'mo');
    var pw = plan === 'mo' ? { cta: 'Subscribe for ₴99/month' } : { cta: 'Buy Pro for ₴599' };
    var plans = [
      { id: 'mo', name: 'Monthly', price: '₴99', per: 'per month', terms: 'Cancel anytime' },
      { id: 'once', name: 'One-time purchase', price: '₴599', per: 'once', terms: 'Pay once, enjoy Pro forever' }
    ].map(function (p) { var on = plan === p.id; return Object.assign(p, { sel: on, pick: function () { self.setState({ plan: p.id }); }, ring: on ? '0 0 0 2px var(--brand, #b3db5f)' : '0 0 0 1px var(--separator, #e6e6e6)', radioBorder: on ? '0' : '2px solid var(--separator, #d0d0d0)', radioBg: on ? 'var(--brand, #b3db5f)' : 'transparent', dotOp: on ? 1 : 0 }); });

    return {
      theme: theme, isDark: theme === 'dark',
      isOnb: scr === 'onb' && !st.detail, onb1: st.onb === 1, onb2: st.onb === 2, onb3: st.onb === 3, dots: dots, exSubs: exSubs,
      next: go({ onb: st.onb + 1 }),
      onbDown: function (e) { self._sw = { x: e.clientX, y: e.clientY }; },
      onbUp: function (e) { var s = self._sw; self._sw = null; if (!s) return; var dx = e.clientX - s.x, dy = e.clientY - s.y; if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.5) return; var n = self.state.onb + (dx < 0 ? 1 : -1); if (n >= 1 && n <= 3) self.setState({ onb: n }); }, goImport: go({ screen: 'import', detail: null, menu: false }),
      allowNotif: go({ sysAlert: true }), denyNotif: go({ notif: false, screen: 'import' }),
      showSysAlert: !!st.sysAlert,
      sysA: theme === 'dark' ? { bg: 'rgba(37,37,37,0.92)', fg: '#ffffff', sep: 'rgba(84,84,88,0.65)', blue: '#0a84ff' } : { bg: 'rgba(242,242,242,0.92)', fg: '#000000', sep: 'rgba(60,60,67,0.36)', blue: '#007aff' },
      sysAllow: function () { self.setState({ sysAlert: false, notif: true, screen: 'import' }); self.flash('Notifications are on'); },
      sysDeny: go({ sysAlert: false, notif: false, screen: 'import' }),
      isImport: scr === 'import' && !st.detail, methods: methods, banks: banks, showBanks: st.method === 'csv', importCta: importCta,
      later: go({ screen: 'tabs', tab: 'home' }), startImport: function () { self.startImport(); },
      isProcessing: scr === 'processing', procTitle: st.method === 'shot' ? 'Reading your screenshots…' : 'Reading your statement…', procSteps: procSteps,
      isReview: scr === 'review' && !st.detail, reviewItems: reviewItems, progress: checked + ' of ' + all.length + ' checked',
      reviewTitle: 'We found ' + all.length + ' payments that repeat', canBulk: highPending > 1, bulkLabel: 'Confirm all ' + highPending + ' high-confidence',
      confirmAllHigh: function () { self.setState({ subs: self.state.subs.map(function (s) { return (s.status === 'pending' && s.conf === 'high') ? Object.assign({}, s, { status: 'confirmed' }) : s; }) }); },
      doneLabel: subs.length ? 'Done · ' + subs.length + ' confirmed' : 'Done', finishReview: go({ screen: 'tabs', tab: 'home' }), reviewBack: go({ screen: 'import' }),
      isTabs: isTabs, tabHome: st.tab === 'home', tabSubs: st.tab === 'subs', tabChat: st.tab === 'chat', tabSettings: st.tab === 'settings',
      tabs: { home: tab('home'), subs: tab('subs'), chat: tab('chat'), settings: tab('settings') },
      tabInd: (function () { var ix = Math.max(0, ['home', 'subs', 'chat', 'settings'].indexOf(st.tab)); var off = [0, 1, 2.4, 3.4][ix], w = ix === 1 ? 1.4 : 1; return { left: 'calc(4px + (100% - 8px) * ' + off + ' / 4.4)', width: 'calc((100% - 8px) * ' + w + ' / 4.4)', anim: 'sl-liq' + ix, bg: theme === 'dark' ? 'color-mix(in srgb, var(--brand, #b3db5f) 20%, transparent)' : 'color-mix(in srgb, var(--lightbrand, #d1f38a) 50%, transparent)' }; })(),
      isEmpty: subs.length === 0, hasSubs: subs.length > 0, activeLabel: subs.length + ' active',
      hidden: hide, shown: !hide, hideLabel: hide ? 'Show amounts' : 'Hide amounts', toggleHide: go({ hide: !hide }),
      monthTotal: money(month), yearTotal: money(month * 12), hasRise: ids.indexOf('spotify') > -1, openSpotify: function () { self.openDetail('spotify'); },
      hasPending: pendingLow.length > 0, pendingTitle: 'AI found ' + pendingLow.length + ' payment' + (pendingLow.length === 1 ? '' : 's') + ' to check', openReview: go({ screen: 'review' }),
      upcoming: upcoming.map(row).map(function (r) { r.line = 'none'; return r; }), noUpcoming: !upcoming.length, weekLabel: 'Next 7 days', cats: cats,
      hasOverlap: ids.indexOf('netflix') > -1 && ids.indexOf('megogo') > -1, openMegogo: function () { self.openDetail('megogo'); },
      menuOpen: st.menu, toggleMenu: go({ menu: !st.menu }), menuImport: go({ menu: false, screen: 'import' }), menuManual: function () { self.openManual(); }, openManual: function () { self.openManual(); },
      subsList: listSrc.map(row), subsSummary: subs.length ? subs.length + ' active · ' + money(month) + ' / month' : '0 active', hasFilter: !!st.filter, filterName: st.filter || '', clearFilter: go({ filter: null }),
      messages: messages, typing: st.typing, chatFresh: st.messages.length === 1 && !st.typing, chatStarted: !(st.messages.length === 1 && !st.typing), chatHello: st.messages[0] ? st.messages[0].text : '', chips: SL_CHIPS.map(function (c) { return { label: c, send: function () { self.send(c); } }; }),
      showKb: !!st.kb && st.tab === 'chat' && st.screen === 'tabs' && !st.detail, chatPadB: (st.kb && st.tab === 'chat') ? '344px' : '112px',
      chatInFocus: st.kb ? 'border-color: var(--textPrimary, #1a1a1a); box-shadow: 0 0 0 3px color-mix(in srgb, var(--brand, #b3db5f) 45%, transparent);' : '',
      kbHide: function () { if (self.state.kb) self.setState({ kb: false }); }, kbSend: function () { self.setState({ kb: false }); self.send(self.state.draft); },
      kbd: theme === 'dark' ? { bg: 'rgba(43,43,43,0.94)', key: '#6b6b6b', sp: '#474747', sh: 'rgba(0,0,0,0.5)', fg: '#ffffff', sep: 'rgba(255,255,255,0.2)' } : { bg: 'rgba(209,212,219,0.94)', key: '#ffffff', sp: '#acb1bb', sh: 'rgba(0,0,0,0.3)', fg: '#000000', sep: 'rgba(0,0,0,0.15)' },
      draft: st.draft, onDraft: function (e) { self.setState({ draft: e.target.value }); }, onDraftKey: function (e) { if (e.key === 'Enter') self.send(self.state.draft); }, sendDraft: function () { self.send(self.state.draft); },
      chatRef: function (el) { self.chatEl = el; },
      proTitle: st.purchased ? 'Subloop Pro is on' : 'Subloop Pro', proSub: st.purchased ? 'Test purchase · thank you' : 'Unlimited chat, widget, export',
      openPaywall: go({ screen: 'paywall', purchased: st.purchased }),
      notif: st.notif, notifSw: sw(st.notif), toggleNotif: go({ notif: !st.notif }), testReminder: function () { self.testReminder(); },
      darkSw: sw(theme === 'dark'), toggleDark: go({ dark: theme !== 'dark' }),
      variants: [['A', 'A · Monthly'], ['B', 'B · One-time']].map(function (v) { var s = seg(variant === v[0]); return { name: v[1], sel: variant === v[0], bg: s.bg, fg: s.fg, pick: go({ variant: v[0] }) }; }),
      restart: function () { self.setState({ ask: { kind: 'reset' } }); },
      showAsk: !!st.ask, askCancel: go({ ask: null }),
      ask: st.ask && st.ask.kind === 'remove' ? { title: 'Remove ' + st.ask.name + '?', msg: 'It won’t count in your totals and you won’t get reminders. This doesn’t cancel the subscription itself.', btn: 'Remove from Subloop' } : { title: 'Delete all data?', msg: 'Your subscriptions, reviews and settings will be erased from this phone. This can’t be undone.', btn: 'Delete all data' },
      askDo: function () { var a = self.state.ask; if (!a) return; if (a.kind === 'remove') { self.setSub(a.id, { status: 'rejected' }); self.setState({ ask: null, detail: null }); self.flash('Removed ' + a.name); } else { (self.timers || []).forEach(clearTimeout); var fr = self.fresh(); fr.dark = self.state.dark; self.setState(fr); } },
      isDetail: !!d, d: d || { hist: [], steps: [] }, closeDetail: go({ detail: null }), detailBack: st.screen !== 'tabs' ? 'Back' : ({ home: 'Home', subs: 'Subscriptions', chat: 'Chat', settings: 'Settings' }[st.tab] || 'Back'),
      sheetOpen: !!st.sheet, sheetTitle: st.sheet && st.sheet.mode === 'edit' ? 'Edit subscription' : 'Add subscription', form: form || { cycles: [], cats: [] },
      closeSheet: go({ sheet: null }), saveSheet: function () { self.saveSheet(); },
      isPaywall: scr === 'paywall', pw: pw, plans: plans, purchased: st.purchased, notPurchased: !st.purchased, buy: function () { self.setState({ purchased: true }); },
      closePaywall: go({ screen: 'tabs', tab: 'settings' }),
      proFeatures: ['Unlimited chat questions', 'Home Screen widget', 'Export to CSV', 'Track your analytics by month'].map(function (t, i) { return { text: t, line: i < 3 ? SL_SEP : 'none' }; }),
      showBanner: !!st.banner, banner: st.banner ? Object.assign({ aria: st.banner.title + '. ' + st.banner.body }, st.banner) : {}, openBanner: function () { var id = st.banner.id; self.setState({ screen: 'tabs' }); self.openDetail(id); },
      showToast: !!st.toast, toast: st.toast || ''
    };
  }
}

/* ---------- Start the prototype ---------- */
(function () {
  // Which step of the "Try the prototype" guide each screen belongs to
  function stepOf(state) {
    if (state.screen === "onb") return 1;
    if (state.screen === "import" || state.screen === "processing") return 2;
    if (state.screen === "review") return 3;
    return 4;
  }
  var last = 0;
  startPrototype(Component, document.getElementById("screens"), document.getElementById("app"), function (state, values) {
    // The status bar on top follows light / dark mode
    document.body.setAttribute("data-theme", values.theme);
    var bar = document.querySelector(".status");
    var dim = values.showAsk ? 0.3 : values.showSysAlert ? 0.25 : values.sheetOpen ? 0.35 : values.isTabs && values.tabHome && values.menuOpen ? 0.12 : 0;
    bar.style.setProperty("--dim", dim);
    bar.classList.toggle("is-paywall", !!values.isPaywall);
    // Tell the case page which step it is, so the guide there can highlight it
    var step = stepOf(state);
    if (step !== last && window.parent !== window) window.parent.postMessage({ subloopStep: step }, "*");
    last = step;
  });
})();
