(function () {
  'use strict';
  var CFG = window.NX_CHAT || {}, root = document.getElementById('chatRoot'), A = window.NXAuth;
  if (!root || !A) return;
  var isAr = function () { return document.documentElement.lang === 'ar'; };
  var EDIT_MS = 15 * 60 * 1000;
  var D = {
    ar: { title: 'الدردشة', all: 'الكل', dm: 'خاصة', rooms: 'غرف', search: 'ابحث أو ابدأ محادثة…', msg: 'اكتب رسالة…', newRoom: 'إنشاء غرفة', name: 'اسم الغرفة', desc: 'الوصف (اختياري)', pass: 'كلمة المرور (اتركها فارغة لغرفة عامة)', create: 'إنشاء', join: 'دخول', cancel: 'إلغاء', wrongPass: 'كلمة المرور غير صحيحة', enterPass: 'أدخل كلمة مرور الغرفة', out: 'تسجيل الخروج', setup: 'لم يتم ضبط الخادم بعد. أضف بيانات Supabase في assets/js/chat-config.js', offline: 'تعذّر الاتصال بالخادم. تحقق من الإنترنت ثم أعد تحميل الصفحة.', none: 'لا توجد محادثات بعد. أنشئ غرفة أو ابحث عن مستخدم.', pick: 'اختر محادثة للبدء', today: 'اليوم', gifq: 'ابحث في GIF…', gerr: 'تعذّر تحميل الـ GIF', found: 'مستخدمون', pub: 'غرفة عامة', prot: 'غرفة بكلمة مرور', noGif: 'لا نتائج', open: 'الغرف المتاحة', gateT: 'الدردشة تحتاج حساباً', gateD: 'سجّل الدخول لتتحدث مع الآخرين وتنضم إلى الغرف. بقية أقسام الموقع تعمل بدون حساب.', login: 'تسجيل الدخول', signup: 'إنشاء حساب', copy: 'نسخ', edit: 'تعديل', del: 'حذف', delQ: 'حذف هذه الرسالة للجميع؟', gone: 'تم حذف هذه الرسالة', edited: 'تم التعديل', editing: 'تعديل الرسالة', expired: 'انتهت مهلة تعديل الرسالة', copied: 'تم النسخ', sent: 'تم الإرسال', dlv: 'تم الاستلام', read: 'تمت القراءة', more: 'خيارات الرسالة', back: 'رجوع', fail: 'تعذّر تنفيذ العملية', sendL: 'إرسال' },
    en: { title: 'Chat', all: 'All', dm: 'Direct', rooms: 'Rooms', search: 'Search or start a chat…', msg: 'Type a message…', newRoom: 'New room', name: 'Room name', desc: 'Description (optional)', pass: 'Password (empty = public room)', create: 'Create', join: 'Join', cancel: 'Cancel', wrongPass: 'Wrong password', enterPass: 'Enter the room password', out: 'Log out', setup: 'Server not configured. Add Supabase keys in assets/js/chat-config.js', offline: 'Could not reach the server. Check your connection and reload.', none: 'No chats yet. Create a room or find a user.', pick: 'Pick a chat to start', today: 'Today', gifq: 'Search GIFs…', gerr: 'Could not load GIFs', found: 'People', pub: 'Public room', prot: 'Password room', noGif: 'No results', open: 'Available rooms', gateT: 'Chat needs an account', gateD: 'Log in to talk with others and join rooms. The rest of the site works without an account.', login: 'Log in', signup: 'Sign up', copy: 'Copy', edit: 'Edit', del: 'Delete', delQ: 'Delete this message for everyone?', gone: 'This message was deleted', edited: 'Edited', editing: 'Edit message', expired: 'The edit window has expired', copied: 'Copied', sent: 'Sent', dlv: 'Delivered', read: 'Read', more: 'Message options', back: 'Back', fail: 'Action failed', sendL: 'Send' }
  };
  var L = {};
  Object.keys(D.en).forEach(function (k) { Object.defineProperty(L, k, { get: function () { return D[isAr() ? 'ar' : 'en'][k]; } }); });
  var EMO = '😀😂🥹😍😎🤔😭😡👍👏🙏💪🔥✨🎉❤️💯📚✏️☕🌙🚀🧠😴🤝👀🙌😅🥳😇🤩😬🤣😊😉😘😢😤😱🤗🙄😏🥰😋🤤🤓🫡🫶👌✌️🤞👋🙈💔💙💚💛🧡💜🖤🎯🏆⭐🌟🍕🍫🎧🎮⚽📱💡✅❌⚠️'.match(/\p{Extended_Pictographic}(\uFE0F|\u200D\p{Extended_Pictographic})*/gu);
  var fresh = function () { return { rooms: [], all: [], active: null, tab: 'all', msgs: [], recs: {}, others: 1, names: {}, avs: {}, pop: null, filter: '', found: [], unread: {}, edit: null }; };
  var S = fresh(), sb, me, chan = null, mode = 'plain', booted = false;
  var $ = function (s, r) { return (r || root).querySelector(s); };
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var COL = ['#2fa68a', '#e07a5f', '#6c8ef5', '#c77dd6', '#e0a63a', '#4aa3c7', '#d9648a'];
  var av = function (s, sz, img) { var n = String(s || '?'), c = COL[(n.charCodeAt(0) || 0) % 7], z = (sz || 46) + 'px', bg = img ? "background-image:url('" + esc(img) + "');background-size:cover;background-position:center" : 'background:linear-gradient(135deg,' + c + ',' + COL[(COL.indexOf(c) + 3) % 7] + ')'; return '<div class="ch-av" style="width:' + z + ';height:' + z + ';' + bg + '">' + (img ? '' : esc(n[0])) + '</div>'; };
  var readSite = function () { var j = {}; try { j = JSON.parse(localStorage.getItem('nexa.site.v1') || 'null') || {}; } catch (e) {} var n = String(j.name || '').trim().slice(0, 30), a = typeof j.avatar === 'string' && j.avatar.indexOf('data:image/') === 0 && j.avatar.length <= 180000 ? j.avatar : null; return { name: n.length >= 2 ? n : me.name, avatar: a }; };
  var I = {
    send: '<path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/>',
    smile: '<circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9.5h.01M15 9.5h.01"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    hash: '<path d="M5 9h15M4 15h15M10 3L8 21M16 3l-2 18"/>',
    back: '<path d="M9 5l7 7-7 7"/>',
    out: '<path d="M10 4H5v16h5M16 8l4 4-4 4M20 12H9"/>',
    ck1: '<path d="M4 12.5l5 5L20 6"/>',
    ck2: '<path d="M1.5 12.5l5 5L17 6M10 16l1.5 1.5L22 6"/>',
    down: '<path d="M6 9l6 6 6-6"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/>',
    edit: '<path d="M4 20l1-4L16 5l3 3L8 19z"/><path d="M14 7l3 3"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
    ban: '<circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    ok: '<path d="M5 12l5 5 9-10"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>'
  };
  var ic = function (n, s) { return '<svg width="' + (s || 20) + '" height="' + (s || 20) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + I[n] + '</svg>'; };
  var hm = function (d) { return new Date(d).toLocaleTimeString(isAr() ? 'ar-EG' : 'en', { hour: '2-digit', minute: '2-digit' }); };
  var safeGif = function (u) { try { var x = new URL(u); return x.protocol === 'https:' && /(^|\.)klipy\.com$/.test(x.hostname); } catch (e) { return false; } };
  var raf = 0;
  var soon = function () { cancelAnimationFrame(raf); raf = requestAnimationFrame(function () { drawMsgs(); }); };

  function fit() {
    var tp = document.querySelector('.top'), h = tp ? Math.round(tp.getBoundingClientRect().height) : 62;
    root.style.setProperty('--chh', h + 'px');
    var vv = window.visualViewport; root.style.setProperty('--vvh', (vv ? Math.round(vv.height) : window.innerHeight) + 'px');
  }
  fit();
  addEventListener('resize', fit); addEventListener('orientationchange', fit);
  if (window.visualViewport) window.visualViewport.addEventListener('resize', fit);

  function toast(t) {
    var host = $('#chR') || root, o = document.createElement('div');
    o.className = 'ch-toast'; o.setAttribute('role', 'status'); o.textContent = t; host.appendChild(o);
    setTimeout(function () { o.remove(); }, 2200);
  }

  function plain(t) { mode = 'plain'; root.innerHTML = '<div class="ch ch-empty">' + t + '</div>'; }
  function gate() {
    mode = 'gate';
    root.innerHTML = '<div class="ch"><div class="ch-gate"><div class="nxa-wm">NEXUS</div><div class="ch-gic">' + ic('chat', 34) + '</div><h2>' + L.gateT + '</h2><p>' + L.gateD + '</p><button class="ch-btn" id="chGi">' + L.login + '</button><button class="ch-lnk" id="chGs">' + L.signup + '</button></div></div>';
    $('#chGi').onclick = function () { A.open({ mode: 'login', from: 'chat' }); };
    $('#chGs').onclick = function () { A.open({ mode: 'signup', from: 'chat' }); };
  }

  async function init() {
    if (!CFG.SUPABASE_URL || !CFG.SUPABASE_ANON_KEY) return plain(L.setup);
    await A.ready;
    if (A.failed || !A.sb) return plain(L.offline);
    sb = A.sb;
    A.onChange(function (s) { if (s) boot(); else { teardown(); gate(); } });
    if (A.session) boot(); else gate();
  }

  function teardown() {
    if (chan && sb) sb.removeChannel(chan);
    chan = null; me = null; booted = false; S = fresh();
  }

  async function boot() {
    if (booted || !A.profile) return;
    booted = true; me = A.profile; S = fresh();
    S.names[me.id] = me.name; S.avs[me.id] = me.avatar || null;
    await syncMe(); shell(); await refresh(); listen();
    await sb.rpc('mark_delivered', {});
    await loadUnread();
  }

  async function syncMe() {
    var s = readSite(), ch = {};
    if (s.name !== me.name) ch.name = s.name;
    if (s.avatar !== (me.avatar || null)) ch.avatar = s.avatar;
    if (!Object.keys(ch).length) return;
    var r = await sb.from('profiles').update(ch).eq('id', me.id).select().single();
    if (!r.error && r.data) { me = r.data; A.profile = me; }
    S.names[me.id] = me.name; S.avs[me.id] = me.avatar || null;
  }

  function shell() {
    mode = 'app';
    root.innerHTML = '<div class="ch" id="chR"><aside class="ch-list"><div class="ch-hd"><h2>' + L.title + '</h2><div class="ch-hb"><button class="ch-rb on" id="chNew" title="' + L.newRoom + '" aria-label="' + L.newRoom + '">' + ic('plus') + '</button><button class="ch-rb" id="chOut" title="' + L.out + '" aria-label="' + L.out + '">' + ic('out') + '</button></div></div><input class="ch-search" id="chQ" placeholder="' + L.search + '" aria-label="' + L.search + '"><div class="ch-tabs" id="chTabs"></div><div class="ch-items" id="chIt"></div></aside><section class="ch-main" id="chMain"></section></div>';
    $('#chNew').onclick = newRoomModal;
    $('#chOut').onclick = function () { A.signOut(); };
    $('#chQ').oninput = async function (e) {
      S.filter = e.target.value.trim(); S.found = [];
      if (S.filter.length >= 2) {
        var f = S.filter.replace(/[%,()]/g, '');
        var q = await sb.from('profiles').select('id,name,handle,avatar').or('name.ilike.%' + f + '%,handle.ilike.%' + f + '%').neq('id', me.id).limit(8);
        S.found = q.data || [];
      }
      drawList();
    };
    drawMain();
  }

  async function refresh() {
    if (!me) return;
    var m = await sb.from('members').select('room_id').eq('user_id', me.id), ids = (m.data || []).map(function (x) { return x.room_id; });
    var r = await sb.from('rooms').select('id,kind,name,description,has_password,owner,dm_key,created_at'), all = r.data || [];
    S.all = all; S.rooms = all.filter(function (x) { return ids.indexOf(x.id) > -1; });
    var dms = S.rooms.filter(function (x) { return x.kind === 'dm'; });
    if (dms.length) {
      var mm = await sb.from('members').select('room_id,user_id,profiles(name,avatar)').in('room_id', dms.map(function (x) { return x.id; })).neq('user_id', me.id);
      (mm.data || []).forEach(function (x) { var d = S.rooms.find(function (z) { return z.id === x.room_id; }); if (d) { d.name = x.profiles && x.profiles.name; d.peer = x.user_id; d.peerAvatar = x.profiles && x.profiles.avatar; } });
    }
    if (S.active) S.active = S.rooms.find(function (x) { return x.id === S.active.id; }) || S.active;
    drawList();
  }

  async function loadUnread() {
    if (!me) return;
    var r = await sb.from('receipts').select('message_id,messages(room_id)').eq('user_id', me.id).is('read_at', null).limit(1000);
    S.unread = {};
    (r.data || []).forEach(function (x) { var id = x.messages && x.messages.room_id; if (id) S.unread[id] = (S.unread[id] || 0) + 1; });
    if (S.active && visible()) S.unread[S.active.id] = 0;
    drawList(); markRead();
  }

  async function loadNames(ids) {
    ids = ids.filter(function (v, i, a) { return v && a.indexOf(v) === i && !S.names[v]; });
    if (!ids.length) return;
    var p = await sb.from('profiles').select('id,name,avatar').in('id', ids);
    (p.data || []).forEach(function (x) { S.names[x.id] = x.name; S.avs[x.id] = x.avatar || null; });
  }

  function visible() {
    var wide = window.matchMedia('(min-width:821px)').matches, r = $('#chR');
    return !!(S.active && r && document.body.dataset.view === 'chat' && !document.hidden && (wide || r.classList.contains('open')));
  }
  function markRead() {
    if (!me || !visible()) return;
    var id = S.active.id;
    if (S.unread[id]) { S.unread[id] = 0; drawList(); }
    sb.rpc('mark_read', { p_room: id });
  }
  document.addEventListener('visibilitychange', markRead);
  addEventListener('hashchange', function () { fit(); setTimeout(markRead, 80); });

  function bump(id) { S.unread[id] = (S.unread[id] || 0) + 1; drawList(); }

  function listen() {
    if (chan) sb.removeChannel(chan);
    chan = sb.channel('nx-chat-' + me.id)
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages' }, onIns)
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'messages' }, onUpd)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'receipts' }, onRec)
      .subscribe();
  }
  async function onIns(p) {
    if (!me) return;
    var m = p.new, mine = m.sender === me.id;
    if (!S.rooms.some(function (x) { return x.id === m.room_id; })) await refresh();
    if (!S.names[m.sender]) await loadNames([m.sender]);
    if (!mine) sb.rpc('mark_delivered', { p_room: m.room_id });
    if (S.active && S.active.id === m.room_id) {
      if (!S.msgs.some(function (z) { return z.id === m.id; })) { S.msgs.push(m); drawMsgs(mine); }
      if (!mine) { if (visible()) markRead(); else bump(m.room_id); }
    } else if (!mine) bump(m.room_id);
  }
  function onUpd(p) {
    var m = p.new, i = S.msgs.findIndex(function (z) { return z.id === m.id; });
    if (i > -1) { S.msgs[i] = m; drawMsgs(); }
  }
  function onRec(p) {
    var r = p.new; if (!r || !r.message_id) return;
    var a = S.recs[r.message_id] || (S.recs[r.message_id] = []), i = a.findIndex(function (x) { return x.user_id === r.user_id; });
    if (i > -1) a[i] = r; else a.push(r);
    if (S.msgs.some(function (m) { return m.id === r.message_id && m.sender === me.id; })) soon();
  }

  function drawList() {
    var t = $('#chTabs'); if (!t) return;
    t.innerHTML = [['all', L.all], ['dm', L.dm], ['room', L.rooms]].map(function (x) { return '<button data-t="' + x[0] + '" class="' + (S.tab === x[0] ? 'on' : '') + '">' + x[1] + '</button>'; }).join('');
    t.onclick = function (e) { var b = e.target.closest('button'); if (b) { S.tab = b.dataset.t; drawList(); } };
    var f = S.filter.toLowerCase(), h = '';
    var bd = function (id) { return S.unread[id] ? '<span class="ch-bd">' + (S.unread[id] > 99 ? '99+' : S.unread[id]) + '</span>' : ''; };
    if (S.found.length) h += '<div class="ch-sec">' + L.found + '</div>' + S.found.map(function (p) { return '<button class="ch-it" data-u="' + p.id + '">' + av(p.name, 46, p.avatar) + '<div class="m"><b>' + esc(p.name) + '</b><small dir="ltr">@' + esc(p.handle) + '</small></div></button>'; }).join('');
    var list = S.rooms.filter(function (x) { return (S.tab === 'all' || x.kind === S.tab) && (!f || (x.name || '').toLowerCase().indexOf(f) > -1); });
    h += list.map(function (x) { return '<button class="ch-it ' + (S.active && S.active.id === x.id ? 'on' : '') + '" data-r="' + x.id + '">' + av(x.name, 46, x.peerAvatar) + '<div class="m"><b>' + (x.kind === 'room' ? '<span style="color:' + (x.has_password ? '#e0a63a' : 'var(--acc)') + '">' + ic(x.has_password ? 'lock' : 'hash', 13) + '</span>' : '') + esc(x.name || '…') + '</b><small>' + (x.kind === 'dm' ? '' : esc(x.description || (x.has_password ? L.prot : L.pub))) + '</small></div>' + bd(x.id) + '</button>'; }).join('');
    var open = (S.all || []).filter(function (x) { return x.kind === 'room' && !S.rooms.some(function (y) { return y.id === x.id; }) && (!f || (x.name || '').toLowerCase().indexOf(f) > -1); });
    if (open.length && S.tab !== 'dm') h += '<div class="ch-sec">' + L.open + '</div>' + open.map(function (x) { return '<button class="ch-it" data-j="' + x.id + '">' + av(x.name) + '<div class="m"><b><span style="color:' + (x.has_password ? '#e0a63a' : 'var(--acc)') + '">' + ic(x.has_password ? 'lock' : 'hash', 13) + '</span>' + esc(x.name) + '</b><small>' + esc(x.description || '') + '</small></div></button>'; }).join('');
    var box = $('#chIt'); box.innerHTML = h || '<div class="ch-empty">' + L.none + '</div>';
    box.onclick = async function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.r) return openRoom(S.rooms.find(function (x) { return x.id === b.dataset.r; }));
      if (b.dataset.u) { var r = await sb.rpc('open_dm', { p_other: b.dataset.u }); if (!r.error) { S.filter = ''; S.found = []; $('#chQ').value = ''; await refresh(); openRoom(S.rooms.find(function (x) { return x.id === r.data; })); } return; }
      if (b.dataset.j) { var rm = S.all.find(function (x) { return x.id === b.dataset.j; }); if (rm.has_password) passModal(rm); else { await sb.rpc('join_room', { p_room: rm.id, p_pass: '' }); await refresh(); openRoom(S.rooms.find(function (x) { return x.id === rm.id; })); } }
    };
  }

  function modal(html) { var m = document.createElement('div'); m.className = 'ch-modal'; m.innerHTML = '<div class="ch-box" role="dialog" aria-modal="true">' + html + '</div>'; m.onclick = function (e) { if (e.target === m) m.remove(); }; $('#chR').appendChild(m); return m; }
  function newRoomModal() {
    var m = modal('<h3>' + L.newRoom + '</h3><label>' + L.name + '</label><input id="rn" maxlength="40"><label>' + L.desc + '</label><input id="rd" maxlength="120"><label>' + L.pass + '</label><input id="rp" type="password" autocomplete="new-password"><div class="ch-err" id="re"></div><button class="ch-btn" id="rg">' + L.create + '</button><button id="rc" class="ch-cx">' + L.cancel + '</button>');
    m.querySelector('#rc').onclick = function () { m.remove(); };
    m.querySelector('#rg').onclick = async function () {
      var r = await sb.rpc('create_room', { p_name: m.querySelector('#rn').value, p_desc: m.querySelector('#rd').value, p_pass: m.querySelector('#rp').value });
      if (r.error) return m.querySelector('#re').textContent = r.error.message;
      m.remove(); await refresh(); openRoom(S.rooms.find(function (x) { return x.id === r.data; }));
    };
  }
  function passModal(rm) {
    var m = modal('<h3>' + esc(rm.name) + '</h3><label>' + L.enterPass + '</label><input id="pp" type="password"><div class="ch-err" id="pe"></div><button class="ch-btn" id="pg">' + L.join + '</button>');
    m.querySelector('#pg').onclick = async function () {
      var r = await sb.rpc('join_room', { p_room: rm.id, p_pass: m.querySelector('#pp').value });
      if (!r.data) return m.querySelector('#pe').textContent = L.wrongPass;
      m.remove(); await refresh(); openRoom(S.rooms.find(function (x) { return x.id === rm.id; }));
    };
  }

  async function openRoom(r) {
    if (!r) return;
    await syncMe();
    S.active = r; S.pop = null; S.edit = null; S.msgs = []; S.recs = {};
    $('#chR').classList.remove('editing'); $('#chR').classList.add('open');
    drawMain(); drawList();
    var q = await sb.from('messages').select('*').eq('room_id', r.id).order('id', { ascending: false }).limit(80);
    if (S.active !== r) return;
    S.msgs = (q.data || []).reverse();
    var mem = await sb.from('members').select('user_id').eq('room_id', r.id);
    S.others = Math.max(1, (mem.data || []).length - 1);
    await loadNames(S.msgs.map(function (m) { return m.sender; }));
    await loadRecs();
    if (S.active !== r) return;
    drawMsgs(true); markRead();
  }

  async function loadRecs() {
    var ids = S.msgs.filter(function (m) { return m.sender === me.id; }).map(function (m) { return m.id; });
    S.recs = {};
    if (!ids.length) return;
    var q = await sb.from('receipts').select('message_id,user_id,delivered_at,read_at').in('message_id', ids);
    (q.data || []).forEach(function (x) { (S.recs[x.message_id] = S.recs[x.message_id] || []).push(x); });
  }

  function stat(m) {
    var a = S.recs[m.id] || [], need = S.active.kind === 'dm' ? Math.max(1, S.others) : 1, rd = a.filter(function (x) { return x.read_at; }).length;
    return rd >= need ? 'rd' : a.length >= need ? 'dl' : 'st';
  }
  function tick(m) { var s = stat(m); return '<span class="tk ' + s + '" title="' + (s === 'rd' ? L.read : s === 'dl' ? L.dlv : L.sent) + '">' + ic(s === 'st' ? 'ck1' : 'ck2', 15) + '</span>'; }

  function drawMain() {
    var r = S.active, M = $('#chMain'); if (!M) return;
    if (!r) { M.innerHTML = '<div class="ch-empty">' + L.pick + '</div>'; return; }
    M.innerHTML = '<div class="ch-top"><button class="ch-rb ch-back" id="chBk" aria-label="' + L.back + '">' + ic('back') + '</button>' + av(r.name, 42, r.peerAvatar) + '<div class="t"><b>' + esc(r.name) + '</b><small>' + (r.kind === 'dm' ? '' : r.has_password ? L.prot : L.pub) + '</small></div></div><div class="ch-msgs" id="chM"></div><div class="ch-eb" id="chEb" hidden><span class="ico">' + ic('edit', 18) + '</span><div class="tx"><b>' + L.editing + '</b><small id="chEt"></small></div><button class="ch-rb" id="chEx" aria-label="' + L.cancel + '">' + ic('x', 18) + '</button></div><div class="ch-in"><textarea id="chT2" rows="1" placeholder="' + L.msg + '" aria-label="' + L.msg + '"></textarea><button class="ch-rb" id="chG" aria-label="GIF"><span class="gifb">GIF</span></button><button class="ch-rb" id="chE2" aria-label="emoji">' + ic('smile', 26) + '</button><button class="ch-send" id="chS" aria-label="' + L.sendL + '">' + ic('send', 21) + '</button></div>';
    $('#chBk').onclick = function () { $('#chR').classList.remove('open'); };
    var T = $('#chT2');
    T.oninput = function () { grow(T); };
    T.onkeydown = function (e) {
      if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); sendText(); }
      else if (e.key === 'Escape' && S.edit) cancelEdit();
    };
    $('#chS').onclick = sendText; $('#chEx').onclick = cancelEdit;
    $('#chE2').onclick = function () { pop('emoji'); }; $('#chG').onclick = function () { pop('gif'); };
    var B = $('#chM');
    B.onclick = function (e) { var b = e.target.closest('.ch-mm'); if (b) openMenu(+b.dataset.i, b); };
    B.oncontextmenu = function (e) { var el = e.target.closest('.ch-m[data-i]'); if (el && !el.classList.contains('del')) { e.preventDefault(); openMenu(+el.dataset.i, el); } };
    var lp = 0;
    B.ontouchstart = function (e) { var el = e.target.closest('.ch-m[data-i]'); if (!el || el.classList.contains('del')) return; clearTimeout(lp); lp = setTimeout(function () { openMenu(+el.dataset.i, el); }, 450); };
    B.ontouchend = B.ontouchmove = B.ontouchcancel = function () { clearTimeout(lp); };
    B.onscroll = closeMenu;
    drawMsgs(true);
  }

  function grow(T) { T.style.height = 'auto'; T.style.height = Math.min(T.scrollHeight, 120) + 'px'; }

  function drawMsgs(stick) {
    var box = $('#chM'); if (!box || !S.active) return;
    var near = box.scrollHeight - box.scrollTop - box.clientHeight < 140, st = box.scrollTop, last = '', h = '', grp = S.active.kind === 'room';
    S.msgs.forEach(function (m) {
      var d = new Date(m.created_at).toDateString();
      if (d !== last) { last = d; h += '<div class="ch-day">' + (d === new Date().toDateString() ? L.today : new Date(m.created_at).toLocaleDateString(isAr() ? 'ar-EG' : 'en')) + '</div>'; }
      var mine = m.sender === me.id, gone = !!m.deleted_at, cls = 'ch-m ' + (mine ? 'me' : 'you');
      var who = !mine && grp ? '<div class="ch-wh">' + av(S.names[m.sender] || '?', 22, S.avs[m.sender]) + '<b class="n">' + esc(S.names[m.sender] || '…') + '</b></div>' : '';
      var meta = '<small>' + (m.edited_at && !gone ? '<i>' + L.edited + '</i>' : '') + '<time>' + hm(m.created_at) + '</time>' + (mine && !gone ? tick(m) : '') + '</small>';
      var more = '<button class="ch-mm" data-i="' + m.id + '" aria-label="' + L.more + '">' + ic('down', 16) + '</button>';
      if (gone) h += '<div class="' + cls + ' del" data-i="' + m.id + '">' + who + '<span class="gn">' + ic('ban', 15) + L.gone + '</span>' + meta + '</div>';
      else if (m.kind === 'gif' && safeGif(m.gif_url)) h += '<div class="' + cls + ' g" data-i="' + m.id + '">' + who + more + '<img src="' + esc(m.gif_url) + '" alt="GIF" loading="lazy" draggable="false">' + meta + '</div>';
      else h += '<div class="' + cls + '" data-i="' + m.id + '">' + who + more + '<span class="bd">' + esc(m.body) + '</span>' + meta + '</div>';
    });
    box.innerHTML = h;
    if (stick || near) box.scrollTop = box.scrollHeight; else box.scrollTop = st;
    box.querySelectorAll('.g img').forEach(function (im) { im.onload = function () { if (stick || near) box.scrollTop = box.scrollHeight; }; });
  }

  function closeMenu() { var m = $('#chMenu'); if (m) m.remove(); }
  function openMenu(id, anchor) {
    closeMenu();
    var m = S.msgs.find(function (z) { return z.id === id; }); if (!m || m.deleted_at) return;
    var mine = m.sender === me.id, items = [];
    if (m.kind === 'text') items.push(['copy', L.copy, 'copy']);
    if (mine && m.kind === 'text' && Date.now() - new Date(m.created_at) < EDIT_MS) items.push(['edit', L.edit, 'edit']);
    if (mine) items.push(['del', L.del, 'trash']);
    if (!items.length) return;
    var mn = document.createElement('div'); mn.className = 'ch-menu'; mn.id = 'chMenu'; mn.setAttribute('role', 'menu');
    mn.innerHTML = items.map(function (i) { return '<button role="menuitem" data-a="' + i[0] + '" class="' + (i[0] === 'del' ? 'dg' : '') + '">' + ic(i[2], 18) + '<span>' + i[1] + '</span></button>'; }).join('');
    var main = $('#chMain'); main.appendChild(mn);
    var a = anchor.getBoundingClientRect(), b = main.getBoundingClientRect(), w = mn.offsetWidth, hh = mn.offsetHeight;
    var x = a.left - b.left + a.width / 2 - w / 2, y = a.bottom - b.top + 4;
    x = Math.max(8, Math.min(x, b.width - w - 8));
    if (y + hh > b.height - 8) y = a.top - b.top - hh - 4;
    y = Math.max(8, y);
    mn.style.left = x + 'px'; mn.style.top = y + 'px';
    var first = mn.querySelector('button'); if (first) first.focus();
    mn.onclick = function (e) {
      var bt = e.target.closest('button'); if (!bt) return;
      closeMenu();
      if (bt.dataset.a === 'copy') copyMsg(m); else if (bt.dataset.a === 'edit') startEdit(m); else delAsk(m);
    };
    mn.onkeydown = function (e) { if (e.key === 'Escape') closeMenu(); };
  }

  function copyMsg(m) {
    var done = function () { toast(L.copied); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(m.body || '').then(done, fallback); else fallback();
    function fallback() { var t = document.createElement('textarea'); t.value = m.body || ''; t.style.position = 'fixed'; t.style.opacity = '0'; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); done(); } catch (e) {} t.remove(); }
  }

  function startEdit(m) {
    S.edit = m; closePop();
    var T = $('#chT2'); T.value = m.body || ''; grow(T);
    $('#chEt').textContent = m.body || ''; $('#chEb').hidden = false;
    $('#chR').classList.add('editing'); $('#chS').innerHTML = ic('ok', 22);
    T.focus(); T.setSelectionRange(T.value.length, T.value.length);
  }
  function cancelEdit() {
    S.edit = null;
    var T = $('#chT2'); if (!T) return;
    T.value = ''; grow(T); $('#chEb').hidden = true;
    $('#chR').classList.remove('editing'); $('#chS').innerHTML = ic('send', 21);
  }
  async function saveEdit() {
    var m = S.edit, T = $('#chT2'), v = T.value.trim().slice(0, 2000); if (!m || !v) return;
    if (v === m.body) return cancelEdit();
    var r = await sb.rpc('edit_message', { p_id: m.id, p_body: v });
    if (r.error || !r.data) { toast(r.error ? L.fail : L.expired); return cancelEdit(); }
    var cur = S.msgs.find(function (z) { return z.id === m.id; }) || m;
    cur.body = v; cur.edited_at = new Date().toISOString();
    cancelEdit(); drawMsgs();
  }

  function delAsk(m) {
    var md = modal('<h3>' + L.del + '</h3><p class="ch-q">' + L.delQ + '</p><button class="ch-btn ch-dg" id="dy">' + L.del + '</button><button id="dn" class="ch-cx">' + L.cancel + '</button>');
    md.querySelector('#dn').onclick = function () { md.remove(); };
    md.querySelector('#dy').onclick = async function () {
      md.remove();
      var r = await sb.rpc('delete_message', { p_id: m.id });
      if (r.error || !r.data) return toast(L.fail);
      var cur = S.msgs.find(function (z) { return z.id === m.id; }) || m;
      cur.deleted_at = new Date().toISOString(); cur.body = null; cur.gif_url = null;
      if (S.edit && S.edit.id === m.id) cancelEdit();
      drawMsgs();
    };
  }

  async function post(row) {
    var r = await sb.from('messages').insert(Object.assign({ room_id: S.active.id }, row)).select().single();
    if (r.error) return toast(L.fail);
    if (r.data && !S.msgs.some(function (z) { return z.id === r.data.id; })) { S.msgs.push(r.data); drawMsgs(true); }
  }
  function sendText() {
    if (S.edit) return saveEdit();
    var T = $('#chT2'), v = T.value.trim(); if (!v) return;
    T.value = ''; grow(T); post({ kind: 'text', body: v.slice(0, 2000) });
  }

  function closePop() { var p = $('.ch-pop'); if (p) p.remove(); S.pop = null; }
  function pop(kind) {
    var old = $('.ch-pop'); if (old) old.remove();
    if (S.pop === kind) { S.pop = null; return; }
    S.pop = kind;
    var p = document.createElement('div'); p.className = 'ch-pop';
    if (kind === 'emoji') {
      p.innerHTML = '<div class="ch-eg">' + EMO.map(function (e) { return '<button type="button">' + e + '</button>'; }).join('') + '</div>';
      p.onclick = function (e) {
        var b = e.target.closest('button'); if (!b) return;
        var T = $('#chT2'), s = T.selectionStart == null ? T.value.length : T.selectionStart, en = T.selectionEnd == null ? s : T.selectionEnd, c = b.textContent;
        T.value = T.value.slice(0, s) + c + T.value.slice(en); T.focus(); T.selectionStart = T.selectionEnd = s + c.length; grow(T);
      };
    } else {
      p.innerHTML = '<input class="ch-search" style="margin:0;width:100%" id="gq" placeholder="' + L.gifq + '" aria-label="' + L.gifq + '"><div class="ch-gg" id="gg"></div><div class="cr">POWERED BY KLIPY</div>';
      var tm, go = async function (q) {
        var g = p.querySelector('#gg'); g.innerHTML = '';
        try {
          var r = await fetch((CFG.GIF_ENDPOINT || '/api/klipy') + '?q=' + encodeURIComponent(q) + '&cid=' + me.id + '&locale=' + (isAr() ? 'ar' : 'en')), j = await r.json();
          if (!r.ok) throw 0;
          g.innerHTML = j.items.length ? j.items.map(function (x) { return '<img loading="lazy" src="' + esc(x.preview) + '" data-u="' + esc(x.url) + '" alt="' + esc(x.title) + '">'; }).join('') : '<div class="ch-empty" style="grid-column:1/-1">' + L.noGif + '</div>';
        } catch (e) { g.innerHTML = '<div class="ch-empty" style="grid-column:1/-1">' + L.gerr + '</div>'; }
      };
      p.querySelector('#gq').oninput = function (e) { clearTimeout(tm); tm = setTimeout(function () { go(e.target.value.trim()); }, 350); };
      p.onclick = function (e) { var i = e.target.closest('img'); if (i && safeGif(i.dataset.u)) { post({ kind: 'gif', gif_url: i.dataset.u }); closePop(); } };
      go('');
    }
    var main = $('#chMain'), inp = $('.ch-in'), eb = $('#chEb');
    main.style.setProperty('--inH', (inp.offsetHeight + (eb && !eb.hidden ? eb.offsetHeight : 0)) + 'px');
    main.appendChild(p);
  }

  document.addEventListener('mousedown', function (e) {
    var p = $('.ch-pop'); if (p && !e.target.closest('.ch-pop,#chG,#chE2')) closePop();
    if ($('#chMenu') && !e.target.closest('#chMenu,.ch-mm')) closeMenu();
  });
  document.addEventListener('touchstart', function (e) { if ($('#chMenu') && !e.target.closest('#chMenu')) closeMenu(); }, { passive: true });

  new MutationObserver(function () {
    if (mode === 'gate') return gate();
    if (mode !== 'app' || !me) return;
    var a = S.active, wasOpen = $('#chR') && $('#chR').classList.contains('open');
    shell(); S.active = a; drawList();
    if (a) { drawMain(); if (wasOpen) $('#chR').classList.add('open'); }
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  init();
})();
