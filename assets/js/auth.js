(function () {
  'use strict';
  var CFG = window.NX_CHAT || {};
  var SKIP = 'nx.auth.skip.v1';
  var A = window.NXAuth = { enabled: !!(CFG.SUPABASE_URL && CFG.SUPABASE_ANON_KEY), failed: false, sb: null, session: null, profile: null, listeners: [] };
  var busy = false;
  var isAr = function () { return document.documentElement.lang === 'ar'; };
  var D = {
    ar: { tLogin: 'تسجيل الدخول', tSignup: 'إنشاء حساب', sLogin: 'سجّل الدخول لمتابعة رحلتك في NEXUS.', sSignup: 'أنشئ حسابك وابدأ رحلتك التعليمية وتواصل مع الآخرين.', dname: 'الاسم', handle: 'اسم المستخدم (إنجليزي)', password: 'كلمة المرور (6 أحرف فأكثر)', toS: 'ليس لديك حساب؟ أنشئ حساباً', toL: 'لديك حساب؟ سجّل الدخول', skip: 'تخطي والمتابعة بدون حساب', cancel: 'إلغاء', taken: 'اسم المستخدم مأخوذ', wrong: 'اسم المستخدم أو كلمة المرور غير صحيحة', fail: 'حدث خطأ، حاول مرة أخرى', show: 'إظهار كلمة المرور', note: 'الدردشة فقط تحتاج حساباً، وبقية الموقع يعمل بدونه.', accT: 'الحساب', accOn: 'أنت مسجّل الدخول', accOff: 'تصفّح بدون حساب', accHint: 'سجّل الدخول لتستخدم الدردشة', out: 'تسجيل الخروج' },
    en: { tLogin: 'Log in', tSignup: 'Sign up', sLogin: 'Log in to continue your journey with NEXUS.', sSignup: 'Create your account and start learning and connecting with others.', dname: 'Name', handle: 'Username (a-z, 0-9, _)', password: 'Password (6+ chars)', toS: 'No account? Sign up', toL: 'Have an account? Log in', skip: 'Skip and continue without an account', cancel: 'Cancel', taken: 'Username taken', wrong: 'Wrong username or password', fail: 'Something went wrong, try again', show: 'Show password', note: 'Only chat needs an account. The rest of the site works without one.', accT: 'Account', accOn: 'You are logged in', accOff: 'Browsing without an account', accHint: 'Log in to use chat', out: 'Log out' }
  };
  var tx = function (k) { return D[isAr() ? 'ar' : 'en'][k]; };
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  var siteName = function () { try { var j = JSON.parse(store.get('nexa.site.v1') || 'null') || {}; return String(j.name || '').trim().slice(0, 30); } catch (e) { return ''; } };
  var load = function (src) { return new Promise(function (ok, no) { var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); };

  A.onChange = function (fn) { A.listeners.push(fn); };
  function emit() {
    A.listeners.forEach(function (fn) { try { fn(A.session, A.profile); } catch (e) {} });
    renderAccount();
  }

  async function ensureProfile(u) {
    var p = await A.sb.from('profiles').select('*').eq('id', u.id).maybeSingle();
    if (p.data) return p.data;
    var nm = (u.email || 'user').split('@')[0];
    var q = await A.sb.from('profiles').upsert({ id: u.id, name: nm, handle: (nm.replace(/\W/g, '_') + '_' + u.id.slice(0, 4)).toLowerCase().slice(0, 20) }).select().single();
    return q.data;
  }

  A.signOut = async function () { if (A.sb) await A.sb.auth.signOut(); };

  A.ready = (async function () {
    if (!A.enabled) return;
    if (!window.supabase) await load('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js');
    A.sb = window.supabase.createClient(CFG.SUPABASE_URL, CFG.SUPABASE_ANON_KEY);
    var r = await A.sb.auth.getSession();
    if (r.data.session) { A.session = r.data.session; A.profile = await ensureProfile(r.data.session.user); }
    A.sb.auth.onAuthStateChange(async function (ev, s) {
      if (busy) return;
      if (ev === 'SIGNED_OUT') { A.session = null; A.profile = null; emit(); }
      else if (ev === 'SIGNED_IN' && s && !A.session) { A.session = s; A.profile = await ensureProfile(s.user); emit(); }
      else if (s) A.session = s;
    });
  })().catch(function () { A.failed = true; });

  function close() { var o = document.getElementById('nxAuth'); if (o) o.remove(); }

  A.open = function (o) {
    o = o || {};
    if (!A.enabled || A.failed) return;
    close();
    var state = { signup: o.mode === 'signup', first: o.from === 'first' };
    var el = document.createElement('div');
    el.id = 'nxAuth'; el.className = 'nxa';
    el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-labelledby', 'nxaT');
    document.body.appendChild(el);
    var leave = function () { if (state.first) store.set(SKIP, '1'); close(); };
    el.addEventListener('keydown', function (e) { if (e.key === 'Escape') leave(); });
    el.addEventListener('mousedown', function (e) { if (e.target === el) leave(); });

    function draw() {
      var s = state.signup;
      el.setAttribute('dir', isAr() ? 'rtl' : 'ltr');
      el.innerHTML = '<div class="nxa-card"><img class="nxa-logo" src="assets/img/emblem.webp?v=4" alt="NEXUS"><div class="nxa-wm">NEXUS</div><h2 id="nxaT">' + tx(s ? 'tSignup' : 'tLogin') + '</h2><p class="nxa-sub">' + tx(s ? 'sSignup' : 'sLogin') + '</p>' +
        '<form class="nxa-f" id="nxaF">' +
        (s ? '<label for="nxaN">' + tx('dname') + '</label><input id="nxaN" name="n" required minlength="2" maxlength="30" autocomplete="name" value="' + esc(siteName()) + '">' : '') +
        '<label for="nxaH">' + tx('handle') + '</label><input id="nxaH" name="h" required pattern="[a-zA-Z0-9_]{3,20}" dir="ltr" autocapitalize="none" autocomplete="username">' +
        '<label for="nxaP">' + tx('password') + '</label><div class="nxa-pw"><input id="nxaP" name="p" type="password" required minlength="6" dir="ltr" autocomplete="' + (s ? 'new-password' : 'current-password') + '"><button type="button" class="nxa-eye" id="nxaEye" aria-label="' + tx('show') + '"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg></button></div>' +
        '<div class="ch-err" id="nxaE" role="alert"></div><button class="ch-btn" id="nxaGo">' + tx(s ? 'tSignup' : 'tLogin') + '</button></form>' +
        '<button type="button" class="nxa-tg" id="nxaTg">' + tx(s ? 'toL' : 'toS') + '</button>' +
        (state.first ? '<p class="nxa-note">' + tx('note') + '</p>' : '') +
        '<button type="button" class="nxa-skip" id="nxaSk">' + tx(state.first ? 'skip' : 'cancel') + '</button></div>';
      var f = el.querySelector('#nxaF'), pw = el.querySelector('#nxaP');
      el.querySelector('#nxaEye').onclick = function () { pw.type = pw.type === 'password' ? 'text' : 'password'; };
      el.querySelector('#nxaTg').onclick = function () { state.signup = !state.signup; draw(); };
      el.querySelector('#nxaSk').onclick = leave;
      f.onsubmit = submit;
      var first = f.querySelector('input'); if (first) first.focus();
    }

    async function submit(ev) {
      ev.preventDefault();
      var f = ev.target, s = state.signup, h = f.h.value.trim().toLowerCase(), p = f.p.value, err = el.querySelector('#nxaE'), btn = el.querySelector('#nxaGo');
      err.textContent = ''; btn.disabled = true; busy = true;
      try {
        var email = h + '@nexus.app';
        if (s) {
          var t0 = await A.sb.from('profiles').select('id').eq('handle', h).maybeSingle();
          if (t0.data) throw new Error(tx('taken'));
          var r = await A.sb.auth.signUp({ email: email, password: p });
          if (r.error) throw r.error;
          var ses = r.data.session;
          if (!ses) {
            var l0 = await A.sb.auth.signInWithPassword({ email: email, password: p });
            if (l0.error) throw l0.error;
            ses = l0.data.session;
          }
          var q = await A.sb.from('profiles').insert({ id: ses.user.id, name: f.n.value.trim(), handle: h }).select().single();
          if (q.error) throw q.error;
          A.session = ses; A.profile = q.data;
        } else {
          var l = await A.sb.auth.signInWithPassword({ email: email, password: p });
          if (l.error) throw new Error(tx('wrong'));
          A.session = l.data.session; A.profile = await ensureProfile(l.data.user);
        }
        store.set(SKIP, '1');
        close();
        emit();
      } catch (e) {
        err.textContent = (e && e.message) || tx('fail');
      } finally {
        busy = false; btn.disabled = false;
      }
    }
    draw();
  };

  function renderAccount() {
    var c = document.getElementById('nxAccount'); if (!c) return;
    var p = A.profile, ok = !!(A.session && p);
    c.innerHTML = '<div class="set-hd"><span class="set-ic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg></span><div><h3>' + tx('accT') + '</h3><p>' + tx(ok ? 'accOn' : 'accOff') + '</p></div></div>' +
      (!A.enabled || A.failed ? '' : ok
        ? '<div class="fld"><span>' + esc(p.name) + ' <small dir="ltr">@' + esc(p.handle) + '</small></span><button class="btn ghost" type="button" id="nxaOut">' + tx('out') + '</button></div>'
        : '<div class="fld"><span>' + tx('accHint') + '</span><button class="btn ghost" type="button" id="nxaIn">' + tx('tLogin') + '</button></div>');
    var o = c.querySelector('#nxaOut'), i = c.querySelector('#nxaIn');
    if (o) o.onclick = function () { A.signOut(); };
    if (i) i.onclick = function () { A.open({ mode: 'login', from: 'settings' }); };
  }

  function firstEntry() {
    if (!A.enabled || A.failed || A.session || store.get(SKIP)) return;
    var go = function () { if (!A.session && !store.get(SKIP) && !document.getElementById('nxAuth')) A.open({ mode: 'signup', from: 'first' }); };
    if (!document.getElementById('nexa-opening')) return go();
    var mo = new MutationObserver(function () {
      if (!document.getElementById('nexa-opening')) { mo.disconnect(); setTimeout(go, 350); }
    });
    mo.observe(document.body, { childList: true });
  }

  new MutationObserver(function () { renderAccount(); var o = document.getElementById('nxAuth'); if (o) o.setAttribute('dir', isAr() ? 'rtl' : 'ltr'); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  renderAccount();
  A.ready.then(function () { renderAccount(); firstEntry(); });
})();
