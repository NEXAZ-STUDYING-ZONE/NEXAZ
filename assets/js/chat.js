(function () {
  'use strict';
  var CFG = window.NX_CHAT || {}, root = document.getElementById('chatRoot');
  if (!root) return;
  var AR = document.documentElement.lang === 'ar';
  var L = AR ? { title: 'الدردشة', all: 'الكل', dm: 'خاصة', rooms: 'غرف', search: 'ابحث أو ابدأ محادثة…', msg: 'اكتب رسالة…', newRoom: 'إنشاء غرفة', name: 'اسم الغرفة', desc: 'الوصف (اختياري)', pass: 'كلمة المرور (اتركها فارغة لغرفة عامة)', create: 'إنشاء', join: 'دخول', cancel: 'إلغاء', wrongPass: 'كلمة المرور غير صحيحة', enterPass: 'أدخل كلمة مرور الغرفة', login: 'تسجيل الدخول', signup: 'إنشاء حساب', email: 'البريد الإلكتروني', password: 'كلمة المرور (6 أحرف فأكثر)', dname: 'الاسم', handle: 'اسم المستخدم (إنجليزي)', toggleS: 'ليس لديك حساب؟ أنشئ حساباً', toggleL: 'لديك حساب؟ سجّل الدخول', out: 'خروج', setup: 'لم يتم ضبط الخادم بعد. أضف بيانات Supabase في assets/js/chat-config.js', none: 'لا توجد محادثات بعد. أنشئ غرفة أو ابحث عن مستخدم.', pick: 'اختر محادثة للبدء', today: 'اليوم', gifq: 'ابحث في GIF…', gerr: 'تعذّر تحميل الـ GIF', found: 'مستخدمون', pub: 'غرفة عامة', prot: 'غرفة بكلمة مرور', noGif: 'لا نتائج', open: 'الغرف المتاحة' } :
    { title: 'Chat', all: 'All', dm: 'Direct', rooms: 'Rooms', search: 'Search or start a chat…', msg: 'Type a message…', newRoom: 'New room', name: 'Room name', desc: 'Description (optional)', pass: 'Password (empty = public room)', create: 'Create', join: 'Join', cancel: 'Cancel', wrongPass: 'Wrong password', enterPass: 'Enter the room password', login: 'Log in', signup: 'Sign up', email: 'Email', password: 'Password (6+ chars)', dname: 'Name', handle: 'Username (a-z, 0-9, _)', toggleS: 'No account? Sign up', toggleL: 'Have an account? Log in', out: 'Log out', setup: 'Server not configured. Add Supabase keys in assets/js/chat-config.js', none: 'No chats yet. Create a room or find a user.', pick: 'Pick a chat to start', today: 'Today', gifq: 'Search GIFs…', gerr: 'Could not load GIFs', found: 'People', pub: 'Public room', prot: 'Password room', noGif: 'No results', open: 'Available rooms' };
  var EMO = '😀😂🥹😍😎🤔😭😡👍👏🙏💪🔥✨🎉❤️💯📚✏️☕🌙🚀🧠😴🤝👀🙌😅🥳😇🤩😬🤣😊😉😘😢😤😱🤗🙄😏🥰😋🤤🤓🫡🫶👌✌️🤞👋🙈💔💙💚💛🧡💜🖤🎯🏆⭐🌟🍕🍫🎧🎮⚽📱💡✅❌⚠️'.match(/\p{Extended_Pictographic}(\uFE0F|\u200D\p{Extended_Pictographic})*/gu);
  var sb, me, S = { rooms: [], active: null, tab: 'all', msgs: [], ch: null, names: {}, avs: {}, pop: null, filter: '', found: [] };
  var $ = function (s, r) { return (r || root).querySelector(s); };
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var COL = ['#2fa68a', '#e07a5f', '#6c8ef5', '#c77dd6', '#e0a63a', '#4aa3c7', '#d9648a'];
  var av = function (s, sz, img) { var n = String(s || '?'), c = COL[(n.charCodeAt(0) || 0) % 7], z = (sz || 46) + 'px', bg = img ? "background-image:url('" + esc(img) + "');background-size:cover;background-position:center" : 'background:linear-gradient(135deg,' + c + ',' + COL[(COL.indexOf(c) + 3) % 7] + ')'; return '<div class="ch-av" style="width:' + z + ';height:' + z + ';' + bg + '">' + (img ? '' : esc(n[0])) + '</div>'; };
  var readSite = function () { var j = {}; try { j = JSON.parse(localStorage.getItem('nexa.site.v1') || 'null') || {}; } catch (e) {} var n = String(j.name || '').trim().slice(0, 30), a = typeof j.avatar === 'string' && j.avatar.indexOf('data:image/') === 0 && j.avatar.length <= 180000 ? j.avatar : null; return { name: n.length >= 2 ? n : me.name, avatar: a }; };
  var I = { send: '<path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/>', smile: '<circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9.5h.01M15 9.5h.01"/>', plus: '<path d="M12 5v14M5 12h14"/>', lock: '<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', hash: '<path d="M5 9h15M4 15h15M10 3L8 21M16 3l-2 18"/>', back: '<path d="M9 5l7 7-7 7"/>', out: '<path d="M10 4H5v16h5M16 8l4 4-4 4M20 12H9"/>', ck: '<path d="M1.5 12.5l5 5L17 6M10 16l1.5 1.5L22 6"/>' };
  var ic = function (n, s) { return '<svg width="' + (s || 20) + '" height="' + (s || 20) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + I[n] + '</svg>'; };
  var hm = function (d) { return new Date(d).toLocaleTimeString(AR ? 'ar-EG' : 'en', { hour: '2-digit', minute: '2-digit' }); };
  var safeGif = function (u) { try { var x = new URL(u); return x.protocol === 'https:' && /(^|\.)klipy\.com$/.test(x.hostname); } catch (e) { return false; } };

  function load(src) { return new Promise(function (ok, no) { var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
  async function init() {
    if (!CFG.SUPABASE_URL || !CFG.SUPABASE_ANON_KEY) { root.innerHTML = '<div class="ch ch-empty">' + L.setup + '</div>'; return; }
    if (!window.supabase) await load('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js');
    sb = window.supabase.createClient(CFG.SUPABASE_URL, CFG.SUPABASE_ANON_KEY);
    var r = await sb.auth.getSession();
    sb.auth.onAuthStateChange(function (_e, s) { if (!s && me) { me = null; authView(); } });
    r.data.session ? await boot() : authView();
  }
  function authView(signup) {
    var handleField = '<label>' + L.handle + '</label><input name="h" required pattern="[a-zA-Z0-9_]{3,20}" dir="ltr" autocomplete="username">';
    root.innerHTML = '<div class="ch"><form class="ch-auth" id="chA"><h2>' + L.title + '</h2>' + (signup ? '<label>' + L.dname + '</label><input name="n" required minlength="2" maxlength="30">' : '') + handleField + '<label>' + L.password + '</label><input name="p" type="password" required minlength="6" dir="ltr" autocomplete="' + (signup ? 'new-password' : 'current-password') + '"><div class="ch-err" id="chE"></div><button class="ch-btn">' + (signup ? L.signup : L.login) + '</button><button type="button" id="chT" style="color:var(--primary);font-size:13px">' + (signup ? L.toggleL : L.toggleS) + '</button></form></div>';
    $('#chT').onclick = function () { authView(!signup); };
    $('#chA').onsubmit = async function (ev) {
      ev.preventDefault();
      var f = ev.target, h = f.h.value.trim().toLowerCase(), p = f.p.value, err = $('#chE');
      err.textContent = '';
      var email = h + '@nexus.app';
      if (signup) {
        var t = await sb.from('profiles').select('id').eq('handle', h).maybeSingle();
        if (t.data) return err.textContent = AR ? 'اسم المستخدم مأخوذ' : 'Username taken';
        var r = await sb.auth.signUp({ email: email, password: p });
        if (r.error) return err.textContent = r.error.message;
        if (!r.data.session) {
          var l0 = await sb.auth.signInWithPassword({ email: email, password: p });
          if (l0.error) return err.textContent = l0.error.message;
        }
        var uid = (await sb.auth.getUser()).data.user.id;
        var q = await sb.from('profiles').insert({ id: uid, name: f.n.value.trim(), handle: h });
        if (q.error) return err.textContent = q.error.message;
      } else {
        var l = await sb.auth.signInWithPassword({ email: email, password: p });
        if (l.error) return err.textContent = AR ? 'اسم المستخدم أو كلمة المرور غير صحيحة' : 'Wrong username or password';
      }
      boot();
    };
  }
  async function boot() {
    var u = (await sb.auth.getUser()).data.user; if (!u) return authView();
    var p = await sb.from('profiles').select('*').eq('id', u.id).maybeSingle();
    if (!p.data) { var nm = (u.email || 'user').split('@')[0]; p = await sb.from('profiles').upsert({ id: u.id, name: nm, handle: (nm.replace(/\W/g, '_') + '_' + u.id.slice(0, 4)).toLowerCase().slice(0, 20) }).select().single(); }
    me = p.data; S.names[me.id] = me.name; S.avs[me.id] = me.avatar || null; await syncMe(); shell(); await refresh();
  }
  async function syncMe() { var s = readSite(), ch = {}; if (s.name !== me.name) ch.name = s.name; if (s.avatar !== (me.avatar || null)) ch.avatar = s.avatar; if (!Object.keys(ch).length) return; var r = await sb.from('profiles').update(ch).eq('id', me.id).select().single(); if (!r.error && r.data) me = r.data; S.names[me.id] = me.name; S.avs[me.id] = me.avatar || null; }
  function shell() {
    root.innerHTML = '<div class="ch" id="chR"><aside class="ch-list"><div class="ch-hd"><h2>' + L.title + '</h2><div style="display:flex;gap:4px"><button class="ch-rb on" id="chNew" title="' + L.newRoom + '">' + ic('plus') + '</button><button class="ch-rb" id="chOut" title="' + L.out + '">' + ic('out') + '</button></div></div><input class="ch-search" id="chQ" placeholder="' + L.search + '"><div class="ch-tabs" id="chTabs"></div><div class="ch-items" id="chIt"></div></aside><section class="ch-main" id="chMain"></section></div>';
    $('#chNew').onclick = newRoomModal; $('#chOut').onclick = function () { sb.auth.signOut(); };
    $('#chQ').oninput = async function (e) { S.filter = e.target.value.trim(); S.found = []; if (S.filter.length >= 2) { var q = await sb.from('profiles').select('id,name,handle,avatar').or('name.ilike.%' + S.filter.replace(/[%,()]/g, '') + '%,handle.ilike.%' + S.filter.replace(/[%,()]/g, '') + '%').neq('id', me.id).limit(8); S.found = q.data || []; } drawList(); };
    drawMain();
  }
  async function refresh() {
    var m = await sb.from('members').select('room_id').eq('user_id', me.id), ids = (m.data || []).map(function (x) { return x.room_id; });
    var r = await sb.from('rooms').select('id,kind,name,description,has_password,owner,dm_key,created_at'), all = r.data || [];
    S.all = all; S.rooms = all.filter(function (x) { return ids.indexOf(x.id) > -1; });
    var dms = S.rooms.filter(function (x) { return x.kind === 'dm'; });
    if (dms.length) { var mm = await sb.from('members').select('room_id,user_id,profiles(name,avatar)').in('room_id', dms.map(function (x) { return x.id; })).neq('user_id', me.id); (mm.data || []).forEach(function (x) { var d = S.rooms.find(function (z) { return z.id === x.room_id; }); if (d) { d.name = x.profiles && x.profiles.name; d.peer = x.user_id; d.peerAvatar = x.profiles && x.profiles.avatar; } }); }
    drawList();
  }
  function drawList() {
    var t = $('#chTabs'); t.innerHTML = [['all', L.all], ['dm', L.dm], ['room', L.rooms]].map(function (x) { return '<button data-t="' + x[0] + '" class="' + (S.tab === x[0] ? 'on' : '') + '">' + x[1] + '</button>'; }).join('');
    t.onclick = function (e) { var b = e.target.closest('button'); if (b) { S.tab = b.dataset.t; drawList(); } };
    var f = S.filter.toLowerCase(), h = '';
    if (S.found.length) h += '<div style="padding:6px 12px;font-size:12px;color:var(--muted)">' + L.found + '</div>' + S.found.map(function (p) { return '<button class="ch-it" data-u="' + p.id + '">' + av(p.name, 46, p.avatar) + '<div class="m"><b>' + esc(p.name) + '</b><small dir="ltr">@' + esc(p.handle) + '</small></div></button>'; }).join('');
    var list = S.rooms.filter(function (x) { return (S.tab === 'all' || x.kind === S.tab) && (!f || (x.name || '').toLowerCase().indexOf(f) > -1); });
    h += list.map(function (x) { return '<button class="ch-it ' + (S.active && S.active.id === x.id ? 'on' : '') + '" data-r="' + x.id + '">' + av(x.name, 46, x.peerAvatar) + '<div class="m"><b>' + (x.kind === 'room' ? '<span style="color:' + (x.has_password ? '#e0a63a' : 'var(--acc)') + '">' + ic(x.has_password ? 'lock' : 'hash', 13) + '</span>' : '') + esc(x.name || '…') + '</b><small>' + (x.kind === 'dm' ? '' : esc(x.description || (x.has_password ? L.prot : L.pub))) + '</small></div></button>'; }).join('');
    var open = (S.all || []).filter(function (x) { return x.kind === 'room' && !S.rooms.some(function (y) { return y.id === x.id; }) && (!f || (x.name || '').toLowerCase().indexOf(f) > -1); });
    if (open.length && S.tab !== 'dm') h += '<div style="padding:10px 12px 4px;font-size:12px;color:var(--muted)">' + L.open + '</div>' + open.map(function (x) { return '<button class="ch-it" data-j="' + x.id + '">' + av(x.name) + '<div class="m"><b><span style="color:' + (x.has_password ? '#e0a63a' : 'var(--acc)') + '">' + ic(x.has_password ? 'lock' : 'hash', 13) + '</span>' + esc(x.name) + '</b><small>' + esc(x.description || '') + '</small></div></button>'; }).join('');
    var box = $('#chIt'); box.innerHTML = h || '<div class="ch-empty">' + L.none + '</div>';
    box.onclick = async function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.r) return openRoom(S.rooms.find(function (x) { return x.id === b.dataset.r; }));
      if (b.dataset.u) { var r = await sb.rpc('open_dm', { p_other: b.dataset.u }); if (!r.error) { S.filter = ''; S.found = []; $('#chQ').value = ''; await refresh(); openRoom(S.rooms.find(function (x) { return x.id === r.data; })); } return; }
      if (b.dataset.j) { var rm = S.all.find(function (x) { return x.id === b.dataset.j; }); if (rm.has_password) passModal(rm); else { await sb.rpc('join_room', { p_room: rm.id, p_pass: '' }); await refresh(); openRoom(S.rooms.find(function (x) { return x.id === rm.id; })); } }
    };
  }
  function modal(html) { var m = document.createElement('div'); m.className = 'ch-modal'; m.innerHTML = '<div class="ch-box">' + html + '</div>'; m.onclick = function (e) { if (e.target === m) m.remove(); }; $('#chR').appendChild(m); return m; }
  function newRoomModal() {
    var m = modal('<h3>' + L.newRoom + '</h3><label>' + L.name + '</label><input id="rn" maxlength="40"><label>' + L.desc + '</label><input id="rd" maxlength="120"><label>' + L.pass + '</label><input id="rp" type="password" autocomplete="new-password"><div class="ch-err" id="re"></div><button class="ch-btn" id="rg">' + L.create + '</button><button id="rc" style="color:var(--muted)">' + L.cancel + '</button>');
    m.querySelector('#rc').onclick = function () { m.remove(); };
    m.querySelector('#rg').onclick = async function () {
      var r = await sb.rpc('create_room', { p_name: m.querySelector('#rn').value, p_desc: m.querySelector('#rd').value, p_pass: m.querySelector('#rp').value });
      if (r.error) return m.querySelector('#re').textContent = r.error.message; m.remove(); await refresh(); openRoom(S.rooms.find(function (x) { return x.id === r.data; }));
    };
  }
  function passModal(rm) {
    var m = modal('<h3>' + esc(rm.name) + '</h3><label>' + L.enterPass + '</label><input id="pp" type="password"><div class="ch-err" id="pe"></div><button class="ch-btn" id="pg">' + L.join + '</button>');
    m.querySelector('#pg').onclick = async function () { var r = await sb.rpc('join_room', { p_room: rm.id, p_pass: m.querySelector('#pp').value }); if (!r.data) return m.querySelector('#pe').textContent = L.wrongPass; m.remove(); await refresh(); openRoom(S.rooms.find(function (x) { return x.id === rm.id; })); };
  }
  async function openRoom(r) {
    if (!r) return; await syncMe(); S.active = r; S.pop = null; $('#chR').classList.add('open'); drawList();
    var q = await sb.from('messages').select('*').eq('room_id', r.id).order('id', { ascending: false }).limit(80); S.msgs = (q.data || []).reverse();
    var ids = S.msgs.map(function (m) { return m.sender; }).filter(function (v, i, a) { return a.indexOf(v) === i && !S.names[v]; });
    if (ids.length) { var p = await sb.from('profiles').select('id,name,avatar').in('id', ids); (p.data || []).forEach(function (x) { S.names[x.id] = x.name; S.avs[x.id] = x.avatar || null; }); }
    drawMain(); if (S.ch) sb.removeChannel(S.ch);
    S.ch = sb.channel('room-' + r.id).on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages', filter: 'room_id=eq.' + r.id }, async function (p) {
      var m = p.new; if (!S.names[m.sender]) { var x = await sb.from('profiles').select('id,name,avatar').eq('id', m.sender).maybeSingle(); if (x.data) { S.names[x.data.id] = x.data.name; S.avs[x.data.id] = x.data.avatar || null; } }
      if (!S.msgs.some(function (z) { return z.id === m.id; })) { S.msgs.push(m); drawMsgs(); }
    }).subscribe();
  }
  function drawMain() {
    var r = S.active, M = $('#chMain'); if (!r) { M.innerHTML = '<div class="ch-empty">' + L.pick + '</div>'; return; }
    M.innerHTML = '<div class="ch-top"><button class="ch-rb ch-back" id="chBk">' + ic('back') + '</button>' + av(r.name, 42, r.peerAvatar) + '<div class="t"><b>' + esc(r.name) + '</b><small>' + (r.kind === 'dm' ? '' : r.has_password ? L.prot : L.pub) + '</small></div></div><div class="ch-msgs" id="chM"></div><div class="ch-in"><textarea id="chT2" rows="1" placeholder="' + L.msg + '"></textarea><button class="ch-rb" id="chG"><span class="gifb">GIF</span></button><button class="ch-rb" id="chE2">' + ic('smile', 26) + '</button><button class="ch-send" id="chS">' + ic('send', 21) + '</button></div>';
    $('#chBk').onclick = function () { $('#chR').classList.remove('open'); };
    var T = $('#chT2'); T.onkeydown = function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendText(); } };
    $('#chS').onclick = sendText; $('#chE2').onclick = function () { pop('emoji'); }; $('#chG').onclick = function () { pop('gif'); }; drawMsgs();
  }
  function drawMsgs() {
    var box = $('#chM'); if (!box) return; var last = '', h = '', grp = S.active.kind === 'room';
    S.msgs.forEach(function (m) {
      var d = new Date(m.created_at).toDateString(); if (d !== last) { last = d; h += '<div class="ch-day">' + (d === new Date().toDateString() ? L.today : new Date(m.created_at).toLocaleDateString(AR ? 'ar-EG' : 'en')) + '</div>'; }
      var mine = m.sender === me.id, who = !mine && grp ? '<div class="ch-wh">' + av(S.names[m.sender] || '?', 22, S.avs[m.sender]) + '<b class="n">' + esc(S.names[m.sender] || '…') + '</b></div>' : '', tk = mine ? '<span class="tk">' + ic('ck', 14) + '</span>' : '';
      h += m.kind === 'gif' && safeGif(m.gif_url) ? '<div class="ch-m g ' + (mine ? 'me' : 'you') + '">' + who + '<img src="' + esc(m.gif_url) + '" alt="GIF" loading="lazy"><small>' + hm(m.created_at) + tk + '</small></div>' : '<div class="ch-m ' + (mine ? 'me' : 'you') + '">' + who + esc(m.body) + '<small>' + hm(m.created_at) + tk + '</small></div>';
    });
    box.innerHTML = h; box.scrollTop = box.scrollHeight;
  }
  async function post(row) { var r = await sb.from('messages').insert(Object.assign({ room_id: S.active.id }, row)).select().single(); if (r.data && !S.msgs.some(function (z) { return z.id === r.data.id; })) { S.msgs.push(r.data); drawMsgs(); } }
  function sendText() { var T = $('#chT2'), v = T.value.trim(); if (!v) return; T.value = ''; post({ kind: 'text', body: v.slice(0, 2000) }); }
  function pop(kind) {
    var old = $('.ch-pop'); if (old) old.remove(); if (S.pop === kind) { S.pop = null; return; } S.pop = kind;
    var p = document.createElement('div'); p.className = 'ch-pop';
    if (kind === 'emoji') { p.innerHTML = '<div class="ch-eg">' + EMO.map(function (e) { return '<button>' + e + '</button>'; }).join('') + '</div>'; p.onclick = function (e) { var b = e.target.closest('button'); if (b) { var T = $('#chT2'); T.value += b.textContent; T.focus(); } }; }
    else {
      p.innerHTML = '<input class="ch-search" style="margin:0;width:100%" id="gq" placeholder="' + L.gifq + '"><div class="ch-gg" id="gg"></div><div class="cr">POWERED BY KLIPY</div>';
      var tm, go = async function (q) { var g = p.querySelector('#gg'); g.innerHTML = ''; try { var r = await fetch((CFG.GIF_ENDPOINT || '/api/klipy') + '?q=' + encodeURIComponent(q) + '&cid=' + me.id + '&locale=' + (AR ? 'ar' : 'en')); var j = await r.json(); if (!r.ok) throw 0; g.innerHTML = j.items.length ? j.items.map(function (x) { return '<img loading="lazy" src="' + esc(x.preview) + '" data-u="' + esc(x.url) + '" alt="' + esc(x.title) + '">'; }).join('') : '<div class="ch-empty" style="grid-column:1/-1">' + L.noGif + '</div>'; } catch (e) { g.innerHTML = '<div class="ch-empty" style="grid-column:1/-1">' + L.gerr + '</div>'; } };
      p.querySelector('#gq').oninput = function (e) { clearTimeout(tm); tm = setTimeout(function () { go(e.target.value.trim()); }, 350); };
      p.onclick = function (e) { var i = e.target.closest('img'); if (i && safeGif(i.dataset.u)) { post({ kind: 'gif', gif_url: i.dataset.u }); p.remove(); S.pop = null; } }; go('');
    }
    $('#chMain').appendChild(p);
  }
  document.addEventListener('mousedown', function (e) { var p = $('.ch-pop'); if (p && !e.target.closest('.ch-pop,#chG,#chE2')) { p.remove(); S.pop = null; } });
  var started = false; function go() { if (location.hash === '#/chat' && !started) { started = true; init(); } }
  addEventListener('hashchange', go); go();
})();
