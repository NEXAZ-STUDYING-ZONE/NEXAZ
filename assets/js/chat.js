(function () {
  'use strict';

  var CFG = window.NX_CHAT || {},
    root = document.getElementById('chatRoot'),
    A = window.NXAuth;
  if (!root || !A) return;
  var isAr = function () {
    return document.documentElement.lang === 'ar';
  };
  var EDIT_MS = 15 * 60 * 1000;
  var QUICK = ['👍', '❤️', '😂', '😮', '😢', '🙏'];
  var FALLBACK_EMOJI = '😀😂🥹😍😎🤔😭😡👍👏🙏💪🔥✨🎉❤️💯📚✏️☕🌙🚀🧠😴🤝👀🙌😅🥳😇🤩😬🤣😊😉😘😢😤😱🤗🙄😏🥰😋🤤🤓🫡🫶👌✌️🤞👋🙈💔💙💚💛🧡💜🖤🎯🏆⭐🌟🍕🍫🎧🎮⚽📱💡✅❌⚠️'.match(/\p{Extended_Pictographic}(\uFE0F|\u200D\p{Extended_Pictographic})*/gu);
  var GIFCATS = [['', 'Trending', 'رائج'], ['lol', 'LOL', 'ضحك'], ['love', 'Love', 'حب'], ['thanks', 'Thanks', 'شكراً'], ['wow', 'Wow', 'واو'], ['sad', 'Sad', 'حزين'], ['good luck', 'Good luck', 'حظاً سعيداً'], ['study', 'Study', 'مذاكرة'], ['party', 'Party', 'احتفال']];
  var D = {
    ar: {
      title: 'الدردشة',
      all: 'الكل',
      dm: 'محادثات',
      rooms: 'مجموعات',
      tagC: 'محادثة',
      tagG: 'مجموعة',
      search: 'ابحث أو ابدأ محادثة…',
      msg: 'اكتب رسالة…',
      newRoom: 'إنشاء مجموعة',
      name: 'اسم المجموعة',
      desc: 'الوصف (اختياري)',
      pass: 'كلمة المرور (اتركها فارغة لمجموعة عامة)',
      create: 'إنشاء',
      join: 'دخول',
      cancel: 'إلغاء',
      wrongPass: 'كلمة المرور غير صحيحة',
      enterPass: 'أدخل كلمة مرور المجموعة',
      out: 'إعدادات الدردشة',
      reacted: '{n} تفاعل بـ {e} على «{t}»',
      setTitle: 'إعدادات الدردشة',
      setRead: 'مؤشر القراءة',
      setReadD: 'عند إيقافه لن يرى الآخرون أنك قرأت رسائلهم، ولن ترى أنت قراءتهم لرسائلك.',
      setOnline: 'مؤشر «متصل الآن»',
      setOnlineD: 'عند إيقافه لن يظهر أنك متصل أو آخر ظهور لك، ولن ترى ذلك عند الآخرين.',
      done: 'تم',
      stickers: 'ملصقات',
      stq: 'ابحث في الملصقات…',
      setup: 'لم يتم ضبط الخادم بعد. أضف بيانات Supabase في assets/js/chat-config.js',
      offline: 'تعذّر الاتصال بالخادم. تحقق من الإنترنت ثم حاول مرة أخرى.',
      chatOffline: 'أنت تعمل الآن بنسخة بدون اتصال بالإنترنت، لذلك الدردشة غير متاحة.',
      none: 'لا توجد محادثات بعد. أنشئ مجموعة أو ابحث عن مستخدم.',
      pick: 'اختر محادثة للبدء',
      today: 'اليوم',
      yesterday: 'أمس',
      gifq: 'ابحث في GIF…',
      gerr: 'تعذّر تحميل الـ GIF',
      found: 'مستخدمون',
      pub: 'مجموعة عامة',
      prot: 'مجموعة بكلمة مرور',
      noGif: 'لا نتائج',
      open: 'المجموعات المتاحة',
      gateT: 'الدردشة تحتاج حساباً',
      gateD: 'سجّل الدخول لتتحدث مع الآخرين وتنضم إلى المجموعات. بقية أقسام الموقع تعمل بدون حساب.',
      login: 'تسجيل الدخول',
      signup: 'إنشاء حساب',
      copy: 'نسخ',
      edit: 'تعديل',
      del: 'حذف',
      sxMore: 'المزيد',
      sxSelect: 'تحديد',
      sxSelectMsgs: 'تحديد الرسائل',
      sxCount: '{n} محددة',
      sxDelQ: 'حذف {n} من الرسائل؟',
      sxDelMe: 'حذف لدي فقط',
      sxDelAll: 'حذف للجميع',
      sxDone: 'تم الحذف',
      sxClear: 'مسح الدردشة',
      sxClearQ: 'ستُمسح كل رسائل هذه الدردشة من عندك أنت فقط، ولن يتأثر الطرف الآخر.',
      sxClearGo: 'مسح',
      sxCleared: 'تم مسح الدردشة',
      delQ: 'حذف هذه الرسالة للجميع؟',
      gone: 'تم حذف هذه الرسالة',
      edited: 'تم التعديل',
      editing: 'تعديل الرسالة',
      expired: 'انتهت مهلة تعديل الرسالة',
      copied: 'تم النسخ',
      sent: 'تم الإرسال',
      dlv: 'تم الاستلام',
      read: 'تمت القراءة',
      more: 'خيارات الرسالة',
      back: 'رجوع',
      fail: 'تعذّر تنفيذ العملية',
      sendL: 'إرسال',
      reply: 'رد',
      replyTo: 'الرد على {n}',
      you: 'أنت',
      retry: 'إعادة المحاولة',
      online: 'متصل الآن',
      lastToday: 'آخر ظهور اليوم عند {t}',
      lastYest: 'آخر ظهور أمس عند {t}',
      lastOn: 'آخر ظهور {d} عند {t}',
      members: '{n} أعضاء',
      emojiQ: 'ابحث عن إيموجي…',
      recent: 'المستخدمة مؤخراً',
      noEmoji: 'لا نتائج',
      msgFallback: 'رسالة',
      react: 'تفاعل',
      loading: 'جارٍ التحميل…',
      back2: 'رجوع',
      cn: {
        smileys: 'الوجوه والمشاعر',
        people: 'الأشخاص والإيماءات',
        nature: 'الحيوانات والطبيعة',
        food: 'الطعام والشراب',
        activities: 'الأنشطة',
        travel: 'السفر والأماكن',
        objects: 'الأشياء',
        symbols: 'الرموز'
      }
    },
    en: {
      title: 'Chat',
      all: 'All',
      dm: 'Chat',
      rooms: 'Groups',
      tagC: 'Chat',
      tagG: 'Group',
      search: 'Search or start a chat…',
      msg: 'Type a message…',
      newRoom: 'New group',
      name: 'Group name',
      desc: 'Description (optional)',
      pass: 'Password (empty = public group)',
      create: 'Create',
      join: 'Join',
      cancel: 'Cancel',
      wrongPass: 'Wrong password',
      enterPass: 'Enter the group password',
      out: 'Chat settings',
      reacted: '{n} reacted {e} to “{t}”',
      setTitle: 'Chat settings',
      setRead: 'Read receipts',
      setReadD: 'When off, others will not see that you read their messages, and you will not see theirs.',
      setOnline: 'Online status',
      setOnlineD: 'When off, your online status and last seen are hidden, and you will not see them for others.',
      done: 'Done',
      stickers: 'Stickers',
      stq: 'Search stickers…',
      setup: 'Server not configured. Add Supabase keys in assets/js/chat-config.js',
      offline: 'Could not reach the server. Check your connection and try again.',
      chatOffline: "You're using the offline version right now, so chat isn't available.",
      none: 'No chats yet. Create a group or find a user.',
      pick: 'Pick a chat to start',
      today: 'Today',
      yesterday: 'Yesterday',
      gifq: 'Search GIFs…',
      gerr: 'Could not load GIFs',
      found: 'People',
      pub: 'Public group',
      prot: 'Password group',
      noGif: 'No results',
      open: 'Available groups',
      gateT: 'Chat needs an account',
      gateD: 'Log in to talk with others and join groups. The rest of the site works without an account.',
      login: 'Log in',
      signup: 'Sign up',
      copy: 'Copy',
      edit: 'Edit',
      del: 'Delete',
      sxMore: 'More',
      sxSelect: 'Select',
      sxSelectMsgs: 'Select messages',
      sxCount: '{n} selected',
      sxDelQ: 'Delete {n} message(s)?',
      sxDelMe: 'Delete for me',
      sxDelAll: 'Delete for everyone',
      sxDone: 'Deleted',
      sxClear: 'Clear chat',
      sxClearQ: 'All messages in this chat will be cleared for you only. Others are not affected.',
      sxClearGo: 'Clear',
      sxCleared: 'Chat cleared',
      delQ: 'Delete this message for everyone?',
      gone: 'This message was deleted',
      edited: 'Edited',
      editing: 'Edit message',
      expired: 'The edit window has expired',
      copied: 'Copied',
      sent: 'Sent',
      dlv: 'Delivered',
      read: 'Read',
      more: 'Message options',
      back: 'Back',
      fail: 'Action failed',
      sendL: 'Send',
      reply: 'Reply',
      replyTo: 'Replying to {n}',
      you: 'You',
      retry: 'Retry',
      online: 'online',
      lastToday: 'last seen today at {t}',
      lastYest: 'last seen yesterday at {t}',
      lastOn: 'last seen {d} at {t}',
      members: '{n} members',
      emojiQ: 'Search emoji…',
      recent: 'Recently used',
      noEmoji: 'No results',
      msgFallback: 'Message',
      react: 'React',
      loading: 'Loading…',
      back2: 'Back',
      cn: {
        smileys: 'Smileys & Emotion',
        people: 'People & Gestures',
        nature: 'Animals & Nature',
        food: 'Food & Drink',
        activities: 'Activities',
        travel: 'Travel & Places',
        objects: 'Objects',
        symbols: 'Symbols'
      }
    }
  };
  var L = {};
  Object.keys(D.en).forEach(function (k) {
    Object.defineProperty(L, k, {
      get: function () {
        return D[isAr() ? 'ar' : 'en'][k];
      }
    });
  });
  var fresh = function () {
    return {
      rooms: [],
      all: [],
      active: null,
      tab: 'all',
      msgs: [],
      recs: {},
      rx: {},
      others: 1,
      names: {},
      avs: {},
      pop: null,
      filter: '',
      found: [],
      unread: {},
      edit: null,
      reply: null,
      last: {},
      online: {},
      seen: {},
      flags: {},
      fresh: {},
      rxNote: {},
      mem: []
    };
  };
  var nxmSelected = false,
    S = fresh(),
    sb,
    me,
    chan = null,
    pres = null,
    mode = 'plain',
    booted = false,
    hooked = false;
  var timers = [],
    failRetry = null,
    tmpN = 0,
    raf = 0,
    lastTouch = 0,
    lastTap = {
      id: 0,
      t: 0
    },
    menuAt = 0,
    pollN = 0;
  var PK = 'nx.chat.prefs';
  var prefs = function () {
    var p = {
      read: true,
      online: true
    };
    try {
      var j = JSON.parse(localStorage.getItem(PK) || 'null');
      if (j) {
        p.read = j.read !== false;
        p.online = j.online !== false;
      }
    } catch (e) {}
    return p;
  }();
  var savePrefs = function () {
    try {
      localStorage.setItem(PK, JSON.stringify(prefs));
    } catch (e) {}
  };
  var hideRead = function (id) {
    return !!(S.flags[id] && S.flags[id].hide_read);
  };
  var isOn = function (id) {
    return !!(id && prefs.online && S.online[id] && !(S.flags[id] && S.flags[id].hide_online));
  };
  var canSeen = function (id) {
    return prefs.online && !(S.flags[id] && S.flags[id].hide_online);
  };
  var $ = function (s, r) {
    return (r || root).querySelector(s);
  };
  var esc = function (t) {
    return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) {
      return {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      }[c];
    });
  };
  var COL = ['#2fa68a', '#e07a5f', '#6c8ef5', '#c77dd6', '#e0a63a', '#4aa3c7', '#d9648a'];
  var av = function (s, sz, img) {
    var n = String(s || '?'),
      c = COL[(n.charCodeAt(0) || 0) % 7],
      z = (sz || 46) + 'px';
    var bg = img ? "background-image:url('" + esc(img) + "');background-size:cover;background-position:center" : 'background:linear-gradient(135deg,' + c + ',' + COL[(COL.indexOf(c) + 3) % 7] + ')';
    return '<div class="ch-av" style="width:' + z + ';height:' + z + ';' + bg + '">' + (img ? '' : esc(n[0])) + '</div>';
  };
  var readSite = function () {
    var j = {};
    try {
      j = JSON.parse(localStorage.getItem('nexa.site.v1') || 'null') || {};
    } catch (e) {}
    var n = String(j.name || '').trim().slice(0, 30);
    var a = typeof j.avatar === 'string' && j.avatar.indexOf('data:image/') === 0 && j.avatar.length <= 180000 ? j.avatar : null;
    return {
      name: n.length >= 2 ? n : me.name,
      avatar: a
    };
  };
  var I = {
    send: '<path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/>',
    smile: '<circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9.5h.01M15 9.5h.01"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    hash: '<path d="M5 9h15M4 15h15M10 3L8 21M16 3l-2 18"/>',
    back: '<path d="M9 5l7 7-7 7"/>',
    out: '<path d="M10 4H5v16h5M16 8l4 4-4 4M20 12H9"/>',
    down: '<path d="M6 9l6 6 6-6"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/>',
    edit: '<path d="M4 20l1-4L16 5l3 3L8 19z"/><path d="M14 7l3 3"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
    ban: '<circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    dots: '<circle cx="12" cy="5" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="12" cy="19" r="1.3"/>',
    ok: '<path d="M5 12l5 5 9-10"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
    reply: '<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 6 6v3"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    refresh: '<path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4v5h-5"/>',
    cog: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'
  };
  var ic = function (n, s) {
    return '<svg width="' + (s || 20) + '" height="' + (s || 20) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + I[n] + '</svg>';
  };
  var TK = {
    pd: '<circle cx="9" cy="9" r="6.3"/><path d="M9 5.4V9l2.5 1.6"/>',
    st: '<path d="M3.5 9.6l3.4 3.4L14.5 5.4"/>',
    dl: '<path d="M1.5 9.6l3.4 3.4L12 5.8M7.4 11.6l1.4 1.4 7.7-7.6"/>'
  };
  TK.rd = TK.dl;
  var hm = function (d) {
    return new Date(d).toLocaleTimeString(isAr() ? 'ar-EG' : 'en', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };
  var dayKey = function (d) {
    return new Date(d).toDateString();
  };
  var yday = function () {
    return new Date(Date.now() - 864e5).toDateString();
  };
  var dayLabel = function (d) {
    var k = dayKey(d);
    if (k === new Date().toDateString()) return L.today;
    if (k === yday()) return L.yesterday;
    return new Date(d).toLocaleDateString(isAr() ? 'ar-EG' : 'en', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };
  var listTime = function (d) {
    var k = dayKey(d);
    if (k === new Date().toDateString()) return hm(d);
    if (k === yday()) return L.yesterday;
    return new Date(d).toLocaleDateString(isAr() ? 'ar-EG' : 'en', {
      month: 'short',
      day: 'numeric'
    });
  };
  var seenText = function (ts) {
    if (!ts) return '';
    var k = dayKey(ts);
    if (k === new Date().toDateString()) return L.lastToday.replace('{t}', hm(ts));
    if (k === yday()) return L.lastYest.replace('{t}', hm(ts));
    return L.lastOn.replace('{d}', new Date(ts).toLocaleDateString(isAr() ? 'ar-EG' : 'en', {
      month: 'short',
      day: 'numeric'
    })).replace('{t}', hm(ts));
  };
  var safeGif = function (u) {
    try {
      var x = new URL(u);
      return x.protocol === 'https:' && /(^|\.)klipy\.com$/.test(x.hostname);
    } catch (e) {
      return false;
    }
  };
  var soon = function () {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(function () {
      drawMsgs();
    });
  };
  function fit() {
    var tp = document.querySelector('.top'),
      h = tp ? Math.round(tp.getBoundingClientRect().height) : 62;
    root.style.setProperty('--chh', h + 'px');
    var vv = window.visualViewport;
    root.style.setProperty('--vvh', (vv ? Math.round(vv.height) : window.innerHeight) + 'px');
  }
  fit();
  addEventListener('resize', fit);
  addEventListener('orientationchange', fit);
  if (window.visualViewport) window.visualViewport.addEventListener('resize', fit);
  function toast(t) {
    var host = $('#chR') || root,
      o = document.createElement('div');
    o.className = 'ch-toast';
    o.setAttribute('role', 'status');
    o.textContent = t;
    host.appendChild(o);
    setTimeout(function () {
      o.remove();
    }, 2200);
  }
  function plain(t) {
    mode = 'plain';
    root.innerHTML = '<div class="ch ch-empty">' + t + '</div>';
  }
  function loading() {
    mode = 'plain';
    root.innerHTML = '<div class="ch"><div class="ch-fail"><div class="ch-spin"></div></div></div>';
  }
  function failBox(msg) {
    return '<div class="ch-fail"><div class="ch-fic">' + ic('refresh', 30) + '</div><p>' + esc(msg) + '</p><button class="ch-neon" id="chRt" type="button">' + ic('refresh', 20) + '<span>' + L.retry + '</span></button></div>';
  }
  function bindRetry(host, fn) {
    var b = host.querySelector('#chRt');
    if (!b) return;
    b.onclick = async function () {
      b.disabled = true;
      b.classList.add('is-load');
      try {
        await fn();
      } catch (e) {}
    };
  }
  function showFail(retry, msg) {
    mode = 'fail';
    failRetry = retry;
    root.innerHTML = '<div class="ch">' + failBox(msg || L.offline) + '</div>';
    bindRetry(root, retry);
  }
  function offlineBox() {
    return '<div class="ch-fail"><div class="ch-fic">' + ic('ban', 30) + '</div><p>' + esc(L.chatOffline) + '</p><button class="ch-neon" id="chRt" type="button">' + ic('refresh', 20) + '<span>' + L.retry + '</span></button></div>';
  }
  function offlineNotice() {
    mode = 'fail';
    failRetry = init;
    root.innerHTML = '<div class="ch">' + offlineBox() + '</div>';
    bindRetry(root, init);
  }
  function failMain(msg, retry) {
    var M = $('#chMain');
    if (!M) return;
    M.innerHTML = failBox(msg || L.offline);
    bindRetry(M, retry);
  }
  function gate() {
    mode = 'gate';
    root.innerHTML = '<div class="ch"><div class="ch-gate"><div class="nxa-wm">NEXUS</div><div class="ch-gic">' + ic('chat', 34) + '</div><h2>' + L.gateT + '</h2><p>' + L.gateD + '</p><button class="ch-btn" id="chGi">' + L.login + '</button><button class="ch-lnk" id="chGs">' + L.signup + '</button></div></div>';
    $('#chGi').onclick = function () {
      A.open({
        mode: 'login',
        from: 'chat'
      });
    };
    $('#chGs').onclick = function () {
      A.open({
        mode: 'signup',
        from: 'chat'
      });
    };
  }
  async function reconnect() {
    loading();
    var ok = false;
    try {
      ok = A.reconnect ? await A.reconnect() : false;
    } catch (e) {
      ok = false;
    }
    if (!ok) return showFail(reconnect);
    init();
  }
  var inited = false;
  function chatOn() {
    try {
      return localStorage.getItem('nx.chat.on') === '1';
    } catch (e) {
      return false;
    }
  }
  window.NXCHAT = {
    set: function (on) {
      if (on) {
        if (!inited) {
          inited = true;
          init();
        }
      } else if (inited) {
        inited = false;
        teardown();
        mode = 'plain';
        if (root) root.innerHTML = '';
      }
    }
  };
  async function init() {
    if (!CFG.SUPABASE_URL || !CFG.SUPABASE_ANON_KEY) return plain(L.setup);
    await A.ready;
    if (A.failed || !A.sb) return navigator.onLine ? showFail(reconnect) : offlineNotice();
    sb = A.sb;
    if (!hooked) {
      hooked = true;
      A.onChange(function (s) {
        if (!inited) return;
        if (s) boot();else {
          teardown();
          gate();
        }
      });
    }
    if (A.session) boot();else gate();
  }
  function teardown() {
    timers.forEach(clearInterval);
    timers = [];
    if (sb) {
      if (chan) sb.removeChannel(chan);
      if (pres) sb.removeChannel(pres);
    }
    chan = null;
    pres = null;
    me = null;
    booted = false;
    S = fresh();
  }
  async function boot() {
    if (booted || !A.profile) return;
    booted = true;
    me = A.profile;
    S = fresh();
    hid = {
      ids: {},
      clr: {}
    };
    S.names[me.id] = me.name;
    S.avs[me.id] = me.avatar || null;
    try {
      await syncMe();
      saveFlags();
      shell();
      var ok = await refresh();
      if (!ok) throw new Error('refresh');
      listen();
      track();
      await sb.rpc('mark_delivered', {});
      await loadUnread();
    } catch (e) {
      timers.forEach(clearInterval);
      timers = [];
      if (chan) sb.removeChannel(chan);
      if (pres) sb.removeChannel(pres);
      chan = null;
      pres = null;
      booted = false;
      showFail(function () {
        loading();
        return boot();
      });
    }
  }
  async function syncMe() {
    var s = readSite(),
      ch = {};
    if (s.name !== me.name) ch.name = s.name;
    if (s.avatar !== (me.avatar || null)) ch.avatar = s.avatar;
    if (!Object.keys(ch).length) return;
    var r = await sb.from('profiles').update(ch).eq('id', me.id).select().single();
    if (!r.error && r.data) {
      me = r.data;
      A.profile = me;
    }
    S.names[me.id] = me.name;
    S.avs[me.id] = me.avatar || null;
  }
  function shell() {
    mode = 'app';
    root.innerHTML = '<div class="ch" id="chR"><aside class="ch-list"><div class="ch-hd"><h2>' + L.title + '</h2><div class="ch-hb"><button class="ch-rb on" id="chNew" title="' + L.newRoom + '" aria-label="' + L.newRoom + '">' + ic('plus') + '</button><button class="ch-rb" id="chCfg" title="' + L.out + '" aria-label="' + L.out + '">' + ic('cog') + '</button></div></div><label class="ch-sf">' + ic('search', 17) + '<input class="ch-search" id="chQ" placeholder="' + L.search + '" aria-label="' + L.search + '" autocomplete="off" enterkeyhint="search"></label><div class="ch-tabs" id="chTabs"></div><div class="ch-items" id="chIt"></div></aside><section class="ch-main" id="chMain"></section></div>';
    $('#chNew').onclick = newRoomModal;
    $('#chCfg').onclick = settingsModal;
    $('#chQ').oninput = async function (e) {
      S.filter = e.target.value.trim();
      S.found = [];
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
    if (!me) return false;
    var m = await sb.from('members').select('room_id').eq('user_id', me.id);
    var r = await sb.from('rooms').select('id,kind,name,description,has_password,owner,dm_key,created_at');
    if (m.error || r.error) return false;
    var ids = (m.data || []).map(function (x) {
        return x.room_id;
      }),
      all = r.data || [];
    S.all = all;
    S.rooms = all.filter(function (x) {
      return ids.indexOf(x.id) > -1;
    });
    var dms = S.rooms.filter(function (x) {
      return x.kind === 'dm';
    });
    if (dms.length) {
      var mm = await sb.from('members').select('room_id,user_id,profiles(name,avatar)').in('room_id', dms.map(function (x) {
        return x.id;
      })).neq('user_id', me.id);
      (mm.data || []).forEach(function (x) {
        var d = S.rooms.find(function (z) {
          return z.id === x.room_id;
        });
        if (d) {
          d.name = x.profiles && x.profiles.name;
          d.peer = x.user_id;
          d.peerAvatar = x.profiles && x.profiles.avatar;
        }
      });
    }
    if (S.active) S.active = S.rooms.find(function (x) {
      return x.id === S.active.id;
    }) || S.active;
    await loadFlags(dms.map(function (x) {
      return x.peer;
    }));
    await loadLast();
    drawList();
    return true;
  }
  async function loadLast() {
    var q = await sb.from('messages').select('id,room_id,kind,body,sender,created_at,deleted_at').order('id', {
      ascending: false
    }).limit(400);
    if (q.error) return;
    (q.data || []).forEach(function (x) {
      if (!S.last[x.room_id]) S.last[x.room_id] = x;
    });
    await loadClears();
    await loadHides(Object.keys(S.last).map(function (k) {
      return S.last[k].id;
    }));
    await loadNames((q.data || []).map(function (x) {
      return x.sender;
    }));
  }
  async function loadUnread() {
    if (!me) return;
    var ok = false;
    try {
      var c = await sb.rpc('unread_counts');
      if (!c.error && Array.isArray(c.data)) {
        S.unread = {};
        c.data.forEach(function (x) {
          S.unread[x.room_id] = Number(x.n) || 0;
        });
        ok = true;
      }
    } catch (e) {}
    if (!ok) {
      var r = await sb.from('receipts').select('message_id,messages(room_id)').eq('user_id', me.id).is('read_at', null).limit(1000);
      S.unread = {};
      (r.data || []).forEach(function (x) {
        var id = x.messages && x.messages.room_id;
        if (id) S.unread[id] = (S.unread[id] || 0) + 1;
      });
    }
    if (S.active && visible()) S.unread[S.active.id] = 0;
    drawList();
    markRead();
  }
  async function loadNames(ids) {
    ids = ids.filter(function (v, i, a) {
      return v && a.indexOf(v) === i && !S.names[v];
    });
    if (!ids.length) return;
    var p = await sb.from('profiles').select('id,name,avatar').in('id', ids);
    (p.data || []).forEach(function (x) {
      S.names[x.id] = x.name;
      S.avs[x.id] = x.avatar || null;
    });
  }
  function visible() {
    var wide = window.matchMedia('(min-width:821px)').matches,
      r = $('#chR');
    return !!(S.active && r && document.body.dataset.view === 'chat' && !document.hidden && (wide || r.classList.contains('open')));
  }
  function markRead() {
    if (!me || !visible()) return;
    var id = S.active.id;
    if (S.unread[id]) {
      S.unread[id] = 0;
      drawList();
    }
    sendRead(id);
  }
  async function sendRead(id) {
    try {
      var r = await sb.rpc('mark_read', {
        p_room: id,
        p_receipt: prefs.read
      });
      if (r.error && prefs.read) r = await sb.rpc('mark_read', {
        p_room: id
      });
      if (r.error) console.warn('[chat] mark_read failed:', r.error.message);
    } catch (e) {}
  }
  document.addEventListener('visibilitychange', function () {
    markRead();
    if (document.hidden) touchSeen();
  });
  addEventListener('pagehide', touchSeen);
  addEventListener('hashchange', function () {
    fit();
    setTimeout(markRead, 80);
  });
  function bump(id) {
    S.unread[id] = (S.unread[id] || 0) + 1;
    drawList();
  }
  function touchSeen() {
    if (!me || !sb || !prefs.online) return;
    try {
      sb.from('profiles').update({
        last_seen: new Date().toISOString()
      }).eq('id', me.id).then(function () {}, function () {});
    } catch (e) {}
  }
  async function loadSeen(id) {
    if (!id || !sb) return;
    var q = await sb.from('profiles').select('last_seen').eq('id', id).maybeSingle();
    if (q.data) {
      S.seen[id] = q.data.last_seen;
      drawHead();
    }
  }
  function track() {
    if (pres) sb.removeChannel(pres);
    pres = sb.channel('nx-online', {
      config: {
        presence: {
          key: me.id
        }
      }
    });
    pres.on('presence', {
      event: 'sync'
    }, function () {
      S.online = pres.presenceState();
      drawList();
      drawHead();
      if (S.active && S.active.kind === 'dm' && S.active.peer && !isOn(S.active.peer)) loadSeen(S.active.peer);
    }).subscribe(function (st) {
      if (st === 'SUBSCRIBED') applyPresence();
    });
    touchSeen();
    timers.push(setInterval(function () {
      if (!document.hidden) touchSeen();
    }, 45000));
  }
  function listen() {
    if (chan) sb.removeChannel(chan);
    chan = sb.channel('nx-chat-' + me.id).on('postgres_changes', {
      event: 'INSERT',
      schema: 'public',
      table: 'messages'
    }, onIns).on('postgres_changes', {
      event: 'UPDATE',
      schema: 'public',
      table: 'messages'
    }, onUpd).on('postgres_changes', {
      event: '*',
      schema: 'public',
      table: 'receipts'
    }, onRec).on('postgres_changes', {
      event: '*',
      schema: 'public',
      table: 'reactions'
    }, onRx).subscribe();
    timers.push(setInterval(pollRecs, 4000));
  }
  async function onIns(p) {
    if (!me) return;
    var m = p.new,
      mine = m.sender === me.id;
    if (!S.rooms.some(function (x) {
      return x.id === m.room_id;
    })) await refresh();
    if (!S.names[m.sender]) await loadNames([m.sender]);
    S.last[m.room_id] = m;
    if (!mine) sb.rpc('mark_delivered', {
      p_room: m.room_id
    });
    if (S.active && S.active.id === m.room_id) {
      if (!S.msgs.some(function (z) {
        return z.id === m.id;
      })) {
        S.msgs.push(m);
        drawMsgs(mine);
      }
      if (!mine) {
        if (visible()) markRead();else bump(m.room_id);
      }
    } else if (!mine) bump(m.room_id);
    drawList();
  }
  function onUpd(p) {
    var m = p.new,
      i = S.msgs.findIndex(function (z) {
        return z.id === m.id;
      });
    if (i > -1) {
      S.msgs[i] = m;
      drawMsgs();
    }
    if (S.last[m.room_id] && S.last[m.room_id].id === m.id) {
      S.last[m.room_id] = m;
      drawList();
    }
  }
  function onRec(p) {
    var r = p.new;
    if (!r || !r.message_id) return;
    var a = S.recs[r.message_id] || (S.recs[r.message_id] = []);
    var i = a.findIndex(function (x) {
      return x.user_id === r.user_id;
    });
    if (i > -1) a[i] = r;else a.push(r);
    if (S.msgs.some(function (m) {
      return m.id === r.message_id && m.sender === me.id;
    })) soon();
  }
  async function onRx(p) {
    var r = p.eventType === 'DELETE' ? p.old : p.new;
    if (!r || !r.message_id) return;
    var m = S.msgs.find(function (z) {
      return z.id === r.message_id;
    });
    if (m) {
      var o = S.rx[r.message_id] || (S.rx[r.message_id] = {}),
        prev = o[r.user_id];
      if (p.eventType === 'DELETE') delete o[r.user_id];else o[r.user_id] = r.emoji;
      if (p.eventType !== 'DELETE' && r.user_id !== me.id && prev !== r.emoji) await notifyRx(m, r);
      soon();
      return;
    }
    if (p.eventType === 'DELETE' || r.user_id === me.id || !r.emoji) return;
    try {
      var q = await sb.from('messages').select('id,room_id,sender,kind,body,deleted_at,created_at').eq('id', r.message_id).maybeSingle();
      if (q.data && q.data.sender === me.id) await notifyRx(q.data, r);
    } catch (e) {}
  }
  async function notifyRx(m, r) {
    if (!S.names[r.user_id]) await loadNames([r.user_id]);
    var here = S.active && S.active.id === m.room_id;
    if (here) {
      S.fresh[m.id] = Date.now();
      setTimeout(function () {
        delete S.fresh[m.id];
      }, 1600);
    }
    if (m.sender !== me.id) return;
    S.rxNote[m.room_id] = {
      name: S.names[r.user_id] || '…',
      emoji: r.emoji,
      text: snippet(m),
      t: Date.now()
    };
    if (!(here && visible())) bump(m.room_id);
    drawList();
  }
  async function pollRecs() {
    if (!me || !S.active || document.hidden) return;
    if (++pollN % 8 === 0) {
      var fl = Object.keys(S.names).filter(function (u) {
        return S.msgs.some(function (m) {
          return m.sender === u;
        });
      });
      if (S.active.peer) fl.push(S.active.peer);
      loadFlags(fl);
    }
    var ids = S.msgs.filter(function (m) {
      return m.sender === me.id && typeof m.id === 'number' && !m.deleted_at && stat(m) !== 'rd';
    }).slice(-40).map(function (m) {
      return m.id;
    });
    if (!ids.length) return;
    var q = await sb.from('receipts').select('message_id,user_id,delivered_at,read_at').in('message_id', ids);
    if (q.error) return;
    var next = {},
      changed = false;
    (q.data || []).forEach(function (x) {
      (next[x.message_id] = next[x.message_id] || []).push(x);
    });
    ids.forEach(function (id) {
      var a = JSON.stringify(next[id] || []),
        b = JSON.stringify(S.recs[id] || []);
      if (a !== b) {
        S.recs[id] = next[id] || [];
        changed = true;
      }
    });
    if (changed) drawMsgs();
  }
  function previewText(x) {
    var l = visLast(x.id),
      n = S.rxNote[x.id];
    if (n && (!l || n.t > +new Date(l.created_at))) return L.reacted.replace('{n}', n.name).replace('{e}', n.emoji).replace('{t}', n.text);
    if (!l) return x.kind === 'dm' ? '' : x.description || (x.has_password ? L.prot : L.pub);
    var body = l.deleted_at ? L.gone : l.kind === 'gif' ? 'GIF' : l.body || '';
    if (l.deleted_at) return body;
    if (l.sender === me.id) return L.you + ': ' + body;
    return x.kind === 'room' ? (S.names[l.sender] || '…') + ': ' + body : body;
  }
  function avWrap(name, sz, img, on) {
    return '<span class="avw">' + av(name, sz, img) + (on ? '<i class="dot"></i>' : '') + '</span>';
  }
  function rowHtml(x) {
    var l = visLast(x.id),
      on = x.kind === 'dm' && isOn(x.peer),
      nt = S.rxNote[x.id],
      tm = l ? l.created_at : null;
    if (nt && (!l || nt.t > +new Date(l.created_at))) tm = new Date(nt.t).toISOString();
    var u = S.unread[x.id] ? '<span class="ch-bd">' + (S.unread[x.id] > 99 ? '99+' : S.unread[x.id]) + '</span>' : '';
    var ico = x.kind === 'room' ? '<span class="ti" style="color:' + (x.has_password ? '#e0a63a' : '#2cf3ea') + '">' + ic(x.has_password ? 'lock' : 'hash', 13) + '</span>' : '';
    return '<button class="ch-it ' + (S.active && S.active.id === x.id ? 'on' : '') + '" data-r="' + x.id + '">' + avWrap(x.name, 46, x.peerAvatar, on) + '<div class="m"><div class="r1"><b>' + ico + '<span>' + esc(x.name || '…') + '</span></b><i class="tag">' + (x.kind === 'room' ? L.tagG : L.tagC) + '</i></div><small>' + esc(previewText(x)) + '</small></div>' + '<div class="rt">' + (tm ? '<time class="' + (S.unread[x.id] ? 'nw' : '') + '">' + listTime(tm) + '</time>' : '') + u + '</div></button>';
  }
  function drawList() {
    var t = $('#chTabs');
    if (!t) return;
    t.innerHTML = [['all', L.all], ['dm', L.dm], ['room', L.rooms]].map(function (x) {
      return '<button data-t="' + x[0] + '" class="' + (S.tab === x[0] ? 'on' : '') + '">' + x[1] + '</button>';
    }).join('');
    t.onclick = function (e) {
      var b = e.target.closest('button');
      if (b) {
        S.tab = b.dataset.t;
        drawList();
      }
    };
    var f = S.filter.toLowerCase(),
      h = '';
    if (S.found.length) {
      h += '<div class="ch-sec">' + L.found + '</div>' + S.found.map(function (p) {
        return '<button class="ch-it" data-u="' + p.id + '">' + avWrap(p.name, 46, p.avatar, isOn(p.id)) + '<div class="m"><div class="r1"><b><span>' + esc(p.name) + '</span></b></div><small dir="ltr">@' + esc(p.handle) + '</small></div></button>';
      }).join('');
    }
    var list = S.rooms.filter(function (x) {
      return (S.tab === 'all' || x.kind === S.tab) && (!f || (x.name || '').toLowerCase().indexOf(f) > -1);
    }).sort(function (a, b) {
      var ta = Math.max(S.last[a.id] ? +new Date(S.last[a.id].created_at) : +new Date(a.created_at || 0), S.rxNote[a.id] ? S.rxNote[a.id].t : 0);
      var tb = Math.max(S.last[b.id] ? +new Date(S.last[b.id].created_at) : +new Date(b.created_at || 0), S.rxNote[b.id] ? S.rxNote[b.id].t : 0);
      return tb - ta;
    });
    h += list.map(rowHtml).join('');
    var open = (S.all || []).filter(function (x) {
      return x.kind === 'room' && !S.rooms.some(function (y) {
        return y.id === x.id;
      }) && (!f || (x.name || '').toLowerCase().indexOf(f) > -1);
    });
    if (open.length && S.tab !== 'dm') {
      h += '<div class="ch-sec">' + L.open + '</div>' + open.map(function (x) {
        return '<button class="ch-it" data-j="' + x.id + '">' + avWrap(x.name, 46) + '<div class="m"><div class="r1"><b><span class="ti" style="color:' + (x.has_password ? '#e0a63a' : '#2cf3ea') + '">' + ic(x.has_password ? 'lock' : 'hash', 13) + '</span><span>' + esc(x.name) + '</span></b></div><small>' + esc(x.description || '') + '</small></div></button>';
      }).join('');
    }
    var box = $('#chIt');
    box.innerHTML = '<button type="button" class="ch-it nxm-chat-row" data-nxm="1">' + '<span class="avw"><span class="ch-av" style="width:46px;height:46px;background-image:url(\'assets/img/nexus-motivator.png\');background-size:cover;background-position:center"></span></span>' + '<div class="m"><div class="r1"><b><span>NEXUS_MOTIVATOR</span></b><i class="tag">NEXUS</i></div><small>✦ ' + (document.documentElement.lang === 'ar' ? 'رفيقك للتحفيز' : 'Your motivation companion') + '</small></div>' + '<div class="rt"></div></button>' + (h || '<div class="ch-empty">' + L.none + '</div>');
    if (nxmSelected) {
      box.querySelectorAll('.ch-it').forEach(function (row) {
        row.classList.remove('on');
      });
      var nxmRow = box.querySelector('[data-nxm="1"]');
      if (nxmRow) nxmRow.classList.add('on');
    }
    box.onclick = async function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.nxm) {
        nxmSelected = true;
        box.querySelectorAll('.ch-it').forEach(function (row) {
          row.classList.remove('on');
        });
        b.classList.add('on');
        if (window.NXM_MOTIVATOR && typeof window.NXM_MOTIVATOR.open === 'function') window.NXM_MOTIVATOR.open();
        return;
      }
      if (b.dataset.r) return openRoom(S.rooms.find(function (x) {
        return x.id === b.dataset.r;
      }));
      if (b.dataset.u) {
        var r = await sb.rpc('open_dm', {
          p_other: b.dataset.u
        });
        if (!r.error) {
          S.filter = '';
          S.found = [];
          $('#chQ').value = '';
          await refresh();
          openRoom(S.rooms.find(function (x) {
            return x.id === r.data;
          }));
        }
        return;
      }
      if (b.dataset.j) {
        var rm = S.all.find(function (x) {
          return x.id === b.dataset.j;
        });
        if (rm.has_password) passModal(rm);else {
          await sb.rpc('join_room', {
            p_room: rm.id,
            p_pass: ''
          });
          await refresh();
          openRoom(S.rooms.find(function (x) {
            return x.id === rm.id;
          }));
        }
      }
    };
  }
  async function loadFlags(ids) {
    ids = ids.filter(function (v, i, a) {
      return v && a.indexOf(v) === i && v !== (me && me.id);
    });
    if (!ids.length || !sb) return;
    try {
      var q = await sb.from('profiles').select('id,hide_read,hide_online').in('id', ids);
      if (q.error) return;
      (q.data || []).forEach(function (x) {
        S.flags[x.id] = {
          hide_read: !!x.hide_read,
          hide_online: !!x.hide_online
        };
      });
    } catch (e) {}
  }
  function saveFlags() {
    if (!me || !sb) return;
    try {
      sb.from('profiles').update({
        hide_read: !prefs.read,
        hide_online: !prefs.online
      }).eq('id', me.id).then(function () {}, function () {});
    } catch (e) {}
  }
  function applyPresence() {
    if (!pres) return;
    try {
      if (prefs.online) pres.track({
        at: Date.now()
      });else pres.untrack();
    } catch (e) {}
  }
  function settingsModal() {
    var row = function (k, t, d) {
      return '<div class="ch-set"><div class="tx"><b>' + t + '</b><small>' + d + '</small></div><button type="button" class="ch-tg" role="switch" data-k="' + k + '" aria-checked="' + (prefs[k] ? 'true' : 'false') + '" aria-label="' + esc(t) + '"></button></div>';
    };
    var m = modal('<h3>' + L.setTitle + '</h3>' + row('read', L.setRead, L.setReadD) + row('online', L.setOnline, L.setOnlineD) + '<button class="ch-btn" id="sd" type="button">' + L.done + '</button>');
    m.querySelector('#sd').onclick = function () {
      m.remove();
    };
    m.addEventListener('click', function (e) {
      var b = e.target.closest('.ch-tg');
      if (!b) return;
      var k = b.dataset.k;
      prefs[k] = !prefs[k];
      b.setAttribute('aria-checked', prefs[k] ? 'true' : 'false');
      savePrefs();
      saveFlags();
      if (k === 'online') {
        applyPresence();
        if (prefs.online) touchSeen();
        drawList();
        drawHead();
      } else {
        if (prefs.read) markRead();
        drawMsgs();
      }
    });
  }
  function modal(html) {
    var m = document.createElement('div');
    m.className = 'ch-modal';
    m.innerHTML = '<div class="ch-box" role="dialog" aria-modal="true">' + html + '</div>';
    m.onclick = function (e) {
      if (e.target === m) m.remove();
    };
    $('#chR').appendChild(m);
    return m;
  }
  function newRoomModal() {
    var m = modal('<h3>' + L.newRoom + '</h3><label>' + L.name + '</label><input id="rn" maxlength="40"><label>' + L.desc + '</label><input id="rd" maxlength="120"><label>' + L.pass + '</label><input id="rp" type="password" autocomplete="new-password"><div class="ch-err" id="re"></div><button class="ch-btn" id="rg">' + L.create + '</button><button id="rc" class="ch-cx">' + L.cancel + '</button>');
    m.querySelector('#rc').onclick = function () {
      m.remove();
    };
    m.querySelector('#rg').onclick = async function () {
      var r = await sb.rpc('create_room', {
        p_name: m.querySelector('#rn').value,
        p_desc: m.querySelector('#rd').value,
        p_pass: m.querySelector('#rp').value
      });
      if (r.error) return m.querySelector('#re').textContent = r.error.message;
      m.remove();
      await refresh();
      openRoom(S.rooms.find(function (x) {
        return x.id === r.data;
      }));
    };
  }
  function passModal(rm) {
    var m = modal('<h3>' + esc(rm.name) + '</h3><label>' + L.enterPass + '</label><input id="pp" type="password"><div class="ch-err" id="pe"></div><button class="ch-btn" id="pg">' + L.join + '</button>');
    m.querySelector('#pg').onclick = async function () {
      var r = await sb.rpc('join_room', {
        p_room: rm.id,
        p_pass: m.querySelector('#pp').value
      });
      if (!r.data) return m.querySelector('#pe').textContent = L.wrongPass;
      m.remove();
      await refresh();
      openRoom(S.rooms.find(function (x) {
        return x.id === rm.id;
      }));
    };
  }
  async function openRoom(r) {
    if (!r) return;
    nxmSelected = false;
    await syncMe();
    S.active = r;
    S.pop = null;
    S.edit = null;
    S.reply = null;
    S.msgs = [];
    S.recs = {};
    S.rx = {};
    $('#chR').classList.remove('editing');
    $('#chR').classList.remove('replying');
    $('#chR').classList.add('open');
    drawMain();
    drawList();
    var M = $('#chM');
    if (M) M.innerHTML = '<div class="ch-fail"><div class="ch-spin"></div></div>';
    try {
      var q = await sb.from('messages').select('*').eq('room_id', r.id).order('id', {
        ascending: false
      }).limit(80);
      if (q.error) throw q.error;
      if (S.active !== r) return;
      S.msgs = (q.data || []).reverse();
      await loadHides(S.msgs.map(function (m) {
        return m.id;
      }));
      var mem = await sb.from('members').select('user_id').eq('room_id', r.id);
      S.others = Math.max(1, (mem.data || []).length - 1);
      S.mem = (mem.data || []).map(function (x) {
        return x.user_id;
      });
      await loadFlags((mem.data || []).map(function (x) {
        return x.user_id;
      }));
      await loadNames(S.msgs.map(function (m) {
        return m.sender;
      }));
      await loadRecs();
      await loadRx();
    } catch (e) {
      if (S.active !== r) return;
      return failMain(L.offline, function () {
        return openRoom(r);
      });
    }
    if (S.active !== r) return;
    drawHead();
    drawMsgs(true);
    markRead();
    if (r.kind === 'dm' && r.peer && !isOn(r.peer)) loadSeen(r.peer);
  }
  async function loadRecs() {
    var ids = S.msgs.filter(function (m) {
      return m.sender === me.id;
    }).map(function (m) {
      return m.id;
    });
    S.recs = {};
    if (!ids.length) return;
    var q = await sb.from('receipts').select('message_id,user_id,delivered_at,read_at').in('message_id', ids);
    (q.data || []).forEach(function (x) {
      (S.recs[x.message_id] = S.recs[x.message_id] || []).push(x);
    });
  }
  async function loadRx() {
    var ids = S.msgs.map(function (m) {
      return m.id;
    });
    S.rx = {};
    if (!ids.length) return;
    var q = await sb.from('reactions').select('message_id,user_id,emoji').in('message_id', ids);
    if (q.error) return;
    (q.data || []).forEach(function (x) {
      (S.rx[x.message_id] = S.rx[x.message_id] || {})[x.user_id] = x.emoji;
    });
  }
  function stat(m) {
    var need = Math.max(1, S.others),
      dl = {},
      rd = {};
    (S.recs[m.id] || []).forEach(function (x) {
      dl[x.user_id] = 1;
      if (x.read_at && prefs.read && !hideRead(x.user_id)) rd[x.user_id] = 1;
    });
    if (typeof m.id === 'number') {
      S.msgs.forEach(function (z) {
        if (typeof z.id === 'number' && z.id > m.id && z.sender !== me.id) {
          dl[z.sender] = 1;
          if (prefs.read && !hideRead(z.sender)) rd[z.sender] = 1;
        }
      });
    }
    (S.mem || []).forEach(function (u) {
      if (u !== me.id && isOn(u)) dl[u] = 1;
    });
    if (Object.keys(rd).length >= need) return 'rd';
    return Object.keys(dl).length >= need ? 'dl' : 'st';
  }
  function tick(m) {
    var s = m._pending ? 'pd' : stat(m);
    var title = s === 'rd' ? L.read : s === 'dl' ? L.dlv : L.sent;
    return '<span class="tk ' + s + '" title="' + title + '"><svg width="17" height="17" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + TK[s] + '</svg></span>';
  }
  function subInfo(r) {
    if (r.kind === 'dm') {
      if (isOn(r.peer)) return {
        on: true,
        t: L.online
      };
      return {
        on: false,
        t: canSeen(r.peer) ? seenText(S.seen[r.peer]) : ''
      };
    }
    return {
      on: false,
      t: (r.has_password ? L.prot : L.pub) + ' · ' + L.members.replace('{n}', S.others + 1)
    };
  }
  function drawHead() {
    var r = S.active,
      el = $('#chSub');
    if (!r || !el) return;
    var s = subInfo(r);
    el.textContent = s.t;
    el.className = s.on ? 'on' : '';
    var d = $('#chDot');
    if (d) d.hidden = !(r.kind === 'dm' && s.on);
  }
  function drawMain() {
    var r = S.active,
      M = $('#chMain');
    if (!M) return;
    S.selOn = false;
    S.sel = {};
    if (!r) {
      M.innerHTML = '<div class="ch-empty">' + L.pick + '</div>';
      return;
    }
    M.innerHTML = '<div class="ch-top"><button class="ch-rb ch-back" id="chBk" aria-label="' + L.back + '">' + ic('back') + '</button><span class="avw">' + av(r.name, 42, r.peerAvatar) + '<i class="dot" id="chDot" hidden></i></span><div class="t"><b>' + esc(r.name) + '</b><small id="chSub"></small></div><button class="ch-rb" id="chMore" aria-label="' + L.sxMore + '">' + ic('dots', 22) + '</button><div class="ch-selbar" id="chSelBar" hidden><button class="ch-rb" id="chSx" aria-label="' + L.cancel + '">' + ic('x', 20) + '</button><b id="chSn"></b><button class="ch-rb" id="chSc" aria-label="' + L.copy + '">' + ic('copy', 20) + '</button><button class="ch-rb" id="chSd" aria-label="' + L.del + '">' + ic('trash', 20) + '</button></div></div>' + '<div class="ch-msgs" id="chM"></div>' + '<div class="ch-eb" id="chEb" hidden><span class="ico">' + ic('edit', 18) + '</span><div class="tx"><b>' + L.editing + '</b><small id="chEt"></small></div><button class="ch-rb" id="chEx" aria-label="' + L.cancel + '">' + ic('x', 18) + '</button></div>' + '<div class="ch-eb" id="chRb" hidden><span class="ico">' + ic('reply', 18) + '</span><div class="tx"><b id="chRn"></b><small id="chRt2"></small></div><button class="ch-rb" id="chRx" aria-label="' + L.cancel + '">' + ic('x', 18) + '</button></div>' + '<div class="ch-in"><textarea id="chT2" rows="1" placeholder="' + L.msg + '" aria-label="' + L.msg + '"></textarea><button class="ch-rb" id="chG" aria-label="GIF"><span class="gifb">GIF</span></button><button class="ch-rb" id="chE2" aria-label="emoji">' + ic('smile', 26) + '</button><button class="ch-send" id="chS" aria-label="' + L.sendL + '">' + ic('send', 21) + '</button></div>';
    $('#chBk').onclick = function () {
      $('#chR').classList.remove('open');
    };
    $('#chMore').onclick = function () {
      moreMenu(this);
    };
    $('#chSx').onclick = selEnd;
    $('#chSc').onclick = selCopy;
    $('#chSd').onclick = selDelete;
    var T = $('#chT2');
    T.oninput = function () {
      grow(T);
    };
    T.onkeydown = function (e) {
      if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
        e.preventDefault();
        sendText();
      } else if (e.key === 'Escape') {
        if (S.selOn) selEnd();else if (S.edit) cancelEdit();else if (S.reply) cancelReply();
      }
    };
    $('#chS').onclick = sendText;
    $('#chEx').onclick = cancelEdit;
    $('#chRx').onclick = cancelReply;
    $('#chE2').onclick = function () {
      pop('emoji');
    };
    $('#chG').onclick = function () {
      pop('gif');
    };
    var B = $('#chM');
    B.onclick = function (e) {
      if (S.selOn) {
        var se = e.target.closest('.ch-m[data-i]');
        if (se) selToggle(se.dataset.i);
        return;
      }
      var q = e.target.closest('.ch-qt');
      if (q) return jumpTo(+q.dataset.q);
      var x = e.target.closest('.ch-rxs');
      if (x) return openMenu(+x.dataset.i, x.closest('.ch-m'), true);
    };
    B.onmousedown = function (e) {
      if (e.detail > 1 && e.target.closest('.ch-m')) e.preventDefault();
    };
    B.ondblclick = function (e) {
      if (S.selOn) return;
      if (Date.now() - lastTouch < 700) return;
      var el = e.target.closest('.ch-m[data-i]');
      if (!el || el.classList.contains('del') || e.target.closest('.ch-qt,.ch-rxs')) return;
      openMenu(+el.dataset.i, el, true);
    };
    B.oncontextmenu = function (e) {
      if (S.selOn) {
        e.preventDefault();
        return;
      }
      var el = e.target.closest('.ch-m[data-i]');
      if (el && !el.classList.contains('del')) {
        e.preventDefault();
        openMenu(+el.dataset.i, el);
      }
    };
    var lp = 0,
      sw = null;
    B.ontouchstart = function (e) {
      if (S.selOn) return;
      var el = e.target.closest('.ch-m[data-i]');
      if (!el || el.classList.contains('del')) return;
      var t = e.touches[0];
      sw = {
        el: el,
        x: t.clientX,
        y: t.clientY,
        on: false,
        p: 0
      };
      clearTimeout(lp);
      lp = setTimeout(function () {
        sw = null;
        openMenu(+el.dataset.i, el);
      }, 450);
    };
    B.ontouchmove = function (e) {
      if (!sw) return clearTimeout(lp);
      var t = e.touches[0],
        dx = t.clientX - sw.x,
        dy = t.clientY - sw.y,
        dir = isAr() ? -1 : 1,
        mv = dx * dir;
      if (Math.abs(dx) > 8 || Math.abs(dy) > 8) {
        clearTimeout(lp);
        sw.moved = true;
      }
      if (!sw.on && mv > 12 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        sw.on = true;
        sw.el.style.transition = 'none';
      }
      if (sw.on) {
        sw.p = Math.max(0, Math.min(mv, 70));
        sw.el.style.transform = 'translateX(' + sw.p * dir + 'px)';
      }
    };
    B.ontouchend = B.ontouchcancel = function (e) {
      clearTimeout(lp);
      if (sw && !sw.on && !sw.moved && e.type === 'touchend') {
        var tid = +sw.el.dataset.i,
          now = Date.now();
        lastTouch = now;
        if (lastTap.id === tid && now - lastTap.t < 320 && !e.target.closest('.ch-qt,.ch-rxs')) {
          lastTap = {
            id: 0,
            t: 0
          };
          openMenu(tid, sw.el, true);
        } else lastTap = {
          id: tid,
          t: now
        };
      }
      if (sw && sw.on) {
        var el = sw.el,
          p = sw.p;
        el.style.transition = '';
        el.style.transform = '';
        if (p >= 56) {
          var m = S.msgs.find(function (z) {
            return z.id === +el.dataset.i;
          });
          if (m && !m.deleted_at) startReply(m);
        }
      }
      sw = null;
    };
    B.onscroll = function () {
      if (Date.now() - menuAt > 500) closeMenu();
    };
    drawHead();
    drawMsgs(true);
  }
  function grow(T) {
    T.style.height = 'auto';
    T.style.height = Math.max(44, Math.min(T.scrollHeight, 120)) + 'px';
    T.style.overflowY = T.scrollHeight > 120 ? 'auto' : 'hidden';
  }
  var hid = {
    ids: {},
    clr: {}
  };
  function hidden(m) {
    if (!me || !m || typeof m.id !== 'number') return false;
    var c = hid.clr[m.room_id || S.active && S.active.id];
    return !!(hid.ids[m.id] || c && m.id <= c);
  }
  function visLast(rid) {
    var l = S.last[rid];
    return l && hidden(l) ? null : l;
  }
  async function loadClears() {
    var r = await sb.from('chat_clears').select('room_id,upto');
    if (r.error) return;
    hid.clr = {};
    (r.data || []).forEach(function (x) {
      hid.clr[x.room_id] = x.upto;
    });
  }
  async function loadHides(ids) {
    ids = ids.filter(function (id) {
      return typeof id === 'number';
    });
    if (!ids.length) return;
    var r = await sb.from('message_hides').select('message_id').in('message_id', ids);
    if (r.error) return;
    (r.data || []).forEach(function (x) {
      hid.ids[x.message_id] = 1;
    });
  }
  function selMark() {
    var box = $('#chM'),
      bar = $('#chSelBar');
    if (box) {
      box.classList.toggle('selmode', !!S.selOn);
      box.querySelectorAll('.ch-m[data-i]').forEach(function (el) {
        el.classList.toggle('sel', !!(S.sel && S.sel[el.dataset.i]));
      });
    }
    if (bar) {
      var n = Object.keys(S.sel || {}).length,
        c = $('#chSn');
      bar.hidden = !S.selOn;
      if (c) c.textContent = n ? L.sxCount.replace('{n}', n) : L.sxSelect;
      ['chSc', 'chSd'].forEach(function (k) {
        var b = $('#' + k);
        if (b) b.disabled = !n;
      });
    }
  }
  function selStart(id) {
    S.selOn = true;
    S.sel = {};
    if (id) S.sel[id] = 1;
    closeMenu();
    selMark();
  }
  function selEnd() {
    S.selOn = false;
    S.sel = {};
    selMark();
  }
  function selToggle(id) {
    if (!S.sel) S.sel = {};
    var m = S.msgs.find(function (z) {
      return String(z.id) === String(id);
    });
    if (!m || typeof m.id !== 'number') return;
    if (S.sel[id]) delete S.sel[id];else S.sel[id] = 1;
    if (!Object.keys(S.sel).length) return selEnd();
    selMark();
  }
  function selList() {
    return S.msgs.filter(function (m) {
      return S.sel && S.sel[m.id];
    });
  }
  function selCopy() {
    var t = selList().filter(function (m) {
      return m.kind === 'text' && !m.deleted_at && m.body;
    }).map(function (m) {
      return m.body;
    }).join('\n');
    if (!t) return;
    copyMsg({
      body: t
    });
    selEnd();
  }
  function selDelete() {
    var list = selList();
    if (!list.length) return;
    var mine = list.every(function (m) {
      return m.sender === me.id && !m.deleted_at && typeof m.id === 'number';
    });
    var md = modal('<h3>' + L.sxDelQ.replace('{n}', list.length) + '</h3>' + (mine ? '<button class="ch-btn ch-dg" id="da">' + L.sxDelAll + '</button>' : '') + '<button class="ch-btn ch-dg" id="dm">' + L.sxDelMe + '</button><button id="dn" class="ch-cx">' + L.cancel + '</button>');
    md.querySelector('#dn').onclick = function () {
      md.remove();
    };
    md.querySelector('#dm').onclick = async function () {
      md.remove();
      var ids = list.map(function (m) {
        return m.id;
      }).filter(function (x) {
        return typeof x === 'number';
      });
      ids.forEach(function (id) {
        hid.ids[id] = 1;
      });
      selEnd();
      drawMsgs();
      drawList();
      var r = await sb.rpc('hide_messages', {
        p_ids: ids
      });
      if (r.error) {
        ids.forEach(function (id) {
          delete hid.ids[id];
        });
        drawMsgs();
        drawList();
        toast(L.fail);
      } else toast(L.sxDone);
    };
    var da = md.querySelector('#da');
    if (da) da.onclick = async function () {
      md.remove();
      var bad = 0;
      for (var i = 0; i < list.length; i++) {
        var m = list[i];
        var r = await sb.rpc('delete_message', {
          p_id: m.id
        });
        if (r.error || !r.data) {
          bad++;
          continue;
        }
        var cur = S.msgs.find(function (z) {
          return z.id === m.id;
        }) || m;
        cur.deleted_at = new Date().toISOString();
        cur.body = null;
        cur.gif_url = null;
        if (S.edit && S.edit.id === m.id) cancelEdit();
        if (S.reply && S.reply.id === m.id) cancelReply();
      }
      selEnd();
      drawMsgs();
      drawList();
      if (bad) toast(L.fail);
    };
  }
  function clearChat() {
    var r = S.active;
    if (!r) return;
    var md = modal('<h3>' + L.sxClear + '</h3><p class="ch-q">' + L.sxClearQ + '</p><button class="ch-btn ch-dg" id="cy">' + L.sxClearGo + '</button><button id="cn" class="ch-cx">' + L.cancel + '</button>');
    md.querySelector('#cn').onclick = function () {
      md.remove();
    };
    md.querySelector('#cy').onclick = async function () {
      md.remove();
      var r2 = await sb.rpc('clear_chat', {
        p_room: r.id
      });
      if (r2.error) return toast(L.fail);
      await loadClears();
      selEnd();
      drawMsgs();
      drawList();
      toast(L.sxCleared);
    };
  }
  function moreMenu(anchor) {
    closeMenu();
    var mn = document.createElement('div');
    mn.className = 'ch-menu';
    mn.id = 'chMenu';
    mn.setAttribute('role', 'menu');
    mn.innerHTML = '<button role="menuitem" data-a="select">' + ic('ok', 18) + '<span>' + L.sxSelectMsgs + '</span></button><button role="menuitem" data-a="clear" class="dg">' + ic('trash', 18) + '<span>' + L.sxClear + '</span></button>';
    var main = $('#chMain');
    main.appendChild(mn);
    var a = anchor.getBoundingClientRect(),
      b = main.getBoundingClientRect();
    mn.style.top = a.bottom - b.top + 4 + 'px';
    mn.style.left = Math.max(8, Math.min(a.left - b.left + a.width / 2 - mn.offsetWidth / 2, b.width - mn.offsetWidth - 8)) + 'px';
    menuAt = Date.now();
    mn.onclick = function (e) {
      var bt = e.target.closest('button');
      if (!bt) return;
      closeMenu();
      if (bt.dataset.a === 'select') selStart();else clearChat();
    };
    setTimeout(function () {
      document.addEventListener('click', function f(e) {
        document.removeEventListener('click', f, true);
        if (!e.target.closest('#chMenu')) closeMenu();
      }, true);
    }, 0);
  }
  function snippet(m) {
    if (!m) return L.msgFallback;
    if (m.deleted_at) return L.gone;
    return m.kind === 'gif' ? 'GIF' : m.body || '';
  }
  function quoteHtml(m) {
    if (!m.reply_to) return '';
    var o = S.msgs.find(function (z) {
      return z.id === m.reply_to;
    });
    var who = o ? o.sender === me.id ? L.you : S.names[o.sender] || '…' : '';
    return '<div class="ch-qt" data-q="' + m.reply_to + '"><b>' + esc(who) + '</b><span>' + esc(snippet(o)) + '</span></div>';
  }
  function rxHtml(m) {
    var o = S.rx[m.id];
    if (!o) return '';
    var g = {},
      order = [],
      n = 0,
      mine = false;
    Object.keys(o).forEach(function (u) {
      var e = o[u];
      if (!g[e]) {
        g[e] = 0;
        order.push(e);
      }
      g[e]++;
      n++;
      if (u === me.id) mine = true;
    });
    if (!n) return '';
    order.sort(function (a, b) {
      return g[b] - g[a];
    });
    var fresh = S.fresh[m.id] && Date.now() - S.fresh[m.id] < 1500 ? ' ch-new' : '';
    return '<button type="button" class="ch-rxs' + (mine ? ' mine' : '') + fresh + '" data-i="' + m.id + '" aria-label="' + L.react + '">' + order.slice(0, 3).join('') + (n > 1 ? '<b>' + n + '</b>' : '') + '</button>';
  }
  function drawMsgs(stick) {
    var box = $('#chM');
    if (!box || !S.active) return;
    if (box.querySelector('.ch-spin') && !S.msgs.length) box.innerHTML = '';
    var near = box.scrollHeight - box.scrollTop - box.clientHeight < 140,
      st = box.scrollTop,
      last = '',
      h = '',
      grp = S.active.kind === 'room';
    S.msgs.filter(function (m) {
      return !hidden(m);
    }).forEach(function (m) {
      var d = dayKey(m.created_at);
      if (d !== last) {
        last = d;
        h += '<div class="ch-day">' + dayLabel(m.created_at) + '</div>';
      }
      var mine = m.sender === me.id,
        gone = !!m.deleted_at,
        cls = 'ch-m ' + (mine ? 'me' : 'you');
      var who = !mine && grp ? '<div class="ch-wh">' + av(S.names[m.sender] || '?', 22, S.avs[m.sender]) + '<b class="n">' + esc(S.names[m.sender] || '…') + '</b></div>' : '';
      var meta = '<small>' + (m.edited_at && !gone ? '<i>' + L.edited + '</i>' : '') + '<time>' + hm(m.created_at) + '</time>' + (mine && !gone ? tick(m) : '') + '</small>';
      var more = '',
        rx = gone ? '' : rxHtml(m);
      if (rx) cls += ' hasrx';
      if (gone) h += '<div class="' + cls + ' del" data-i="' + m.id + '">' + who + '<span class="gn">' + ic('ban', 15) + L.gone + '</span>' + meta + '</div>';else if (m.kind === 'gif' && safeGif(m.gif_url)) h += '<div class="' + cls + ' g" data-i="' + m.id + '">' + who + more + quoteHtml(m) + '<img src="' + esc(m.gif_url) + '" alt="GIF" loading="lazy" draggable="false">' + rx + meta + '</div>';else h += '<div class="' + cls + (m._pending ? ' pd' : '') + '" data-i="' + m.id + '">' + who + more + quoteHtml(m) + '<span class="ch-tx">' + esc(m.body) + '</span>' + rx + meta + '</div>';
    });
    box.innerHTML = h;
    selMark();
    if (stick || near) box.scrollTop = box.scrollHeight;else box.scrollTop = st;
    box.querySelectorAll('.g img').forEach(function (im) {
      im.onload = function () {
        if (stick || near) box.scrollTop = box.scrollHeight;
      };
    });
  }
  function jumpTo(id) {
    var box = $('#chM'),
      el = box && box.querySelector('.ch-m[data-i="' + id + '"]');
    if (!el) return;
    el.scrollIntoView({
      block: 'center',
      behavior: 'smooth'
    });
    el.classList.add('hl');
    setTimeout(function () {
      el.classList.remove('hl');
    }, 1500);
  }
  function closeMenu() {
    var m = $('#chMenu');
    if (m) m.remove();
  }
  function openMenu(id, anchor, only) {
    closeMenu();
    var m = S.msgs.find(function (z) {
      return z.id === id;
    });
    if (!m || m.deleted_at) return;
    menuAt = Date.now();
    var mine = m.sender === me.id,
      items = [];
    items.push(['reply', L.reply, 'reply']);
    if (m.kind === 'text') items.push(['copy', L.copy, 'copy']);
    items.push(['select', L.sxSelect, 'ok']);
    if (mine && m.kind === 'text' && Date.now() - new Date(m.created_at) < EDIT_MS) items.push(['edit', L.edit, 'edit']);
    if (mine) items.push(['del', L.del, 'trash']);
    var cur = (S.rx[id] || {})[me.id];
    var mn = document.createElement('div');
    mn.className = 'ch-menu' + (only ? ' eo' : '');
    mn.id = 'chMenu';
    mn.setAttribute('role', 'menu');
    mn.innerHTML = '<div class="ch-qr">' + QUICK.map(function (e) {
      return '<button type="button" data-x="' + e + '" class="' + (cur === e ? 'on' : '') + '" aria-label="' + e + '">' + e + '</button>';
    }).join('') + '<button type="button" data-a="more" aria-label="' + L.react + '">' + ic('plus', 20) + '</button></div>' + (only ? '' : items.map(function (i) {
      return '<button role="menuitem" data-a="' + i[0] + '" class="' + (i[0] === 'del' ? 'dg' : '') + '">' + ic(i[2], 18) + '<span>' + i[1] + '</span></button>';
    }).join(''));
    var main = $('#chMain');
    main.appendChild(mn);
    var a = anchor.getBoundingClientRect(),
      b = main.getBoundingClientRect(),
      w = mn.offsetWidth,
      hh = mn.offsetHeight;
    var x = a.left - b.left + a.width / 2 - w / 2,
      y = a.bottom - b.top + 4;
    x = Math.max(8, Math.min(x, b.width - w - 8));
    if (y + hh > b.height - 8) y = a.top - b.top - hh - 4;
    y = Math.max(8, y);
    mn.style.left = x + 'px';
    mn.style.top = y + 'px';
    var first = mn.querySelector('.ch-qr button');
    if (first) first.focus({
      preventScroll: true
    });
    mn.onclick = function (e) {
      if (Date.now() - menuAt < 450) return;
      var bt = e.target.closest('button');
      if (!bt) return;
      closeMenu();
      if (bt.dataset.x) return react(id, bt.dataset.x);
      var act = bt.dataset.a;
      if (act === 'more') pop('emoji', function (c) {
        react(id, c);
      });else if (act === 'reply') startReply(m);else if (act === 'copy') copyMsg(m);else if (act === 'select') selStart(String(id));else if (act === 'edit') startEdit(m);else if (act === 'del') delAsk(m);
    };
    mn.onkeydown = function (e) {
      if (e.key === 'Escape') closeMenu();
    };
  }
  async function react(id, emoji) {
    var o = S.rx[id] || (S.rx[id] = {}),
      cur = o[me.id];
    if (cur === emoji) delete o[me.id];else o[me.id] = emoji;
    drawMsgs();
    var r = await sb.rpc('react', {
      p_id: id,
      p_emoji: emoji
    });
    if (r.error) {
      if (cur) o[me.id] = cur;else delete o[me.id];
      drawMsgs();
      toast(L.fail);
    }
  }
  function copyMsg(m) {
    var done = function () {
      toast(L.copied);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(m.body || '').then(done, fallback);else fallback();
    function fallback() {
      var t = document.createElement('textarea');
      t.value = m.body || '';
      t.style.position = 'fixed';
      t.style.opacity = '0';
      document.body.appendChild(t);
      t.select();
      try {
        document.execCommand('copy');
        done();
      } catch (e) {}
      t.remove();
    }
  }
  function startReply(m) {
    if (S.edit) cancelEdit();
    S.reply = m;
    closePop();
    $('#chRn').textContent = L.replyTo.replace('{n}', m.sender === me.id ? L.you : S.names[m.sender] || '…');
    $('#chRt2').textContent = snippet(m);
    $('#chRb').hidden = false;
    $('#chR').classList.add('replying');
    var T = $('#chT2');
    T.focus();
  }
  function cancelReply() {
    S.reply = null;
    var b = $('#chRb');
    if (b) b.hidden = true;
    var r = $('#chR');
    if (r) r.classList.remove('replying');
  }
  function startEdit(m) {
    cancelReply();
    S.edit = m;
    closePop();
    var T = $('#chT2');
    T.value = m.body || '';
    grow(T);
    $('#chEt').textContent = m.body || '';
    $('#chEb').hidden = false;
    $('#chR').classList.add('editing');
    $('#chS').innerHTML = ic('ok', 22);
    T.focus();
    T.setSelectionRange(T.value.length, T.value.length);
  }
  function cancelEdit() {
    S.edit = null;
    var T = $('#chT2');
    if (!T) return;
    T.value = '';
    grow(T);
    $('#chEb').hidden = true;
    $('#chR').classList.remove('editing');
    $('#chS').innerHTML = ic('send', 21);
  }
  async function saveEdit() {
    var m = S.edit,
      T = $('#chT2'),
      v = T.value.trim().slice(0, 2000);
    if (!m || !v) return;
    if (v === m.body) return cancelEdit();
    var r = await sb.rpc('edit_message', {
      p_id: m.id,
      p_body: v
    });
    if (r.error || !r.data) {
      toast(r.error ? L.fail : L.expired);
      return cancelEdit();
    }
    var cur = S.msgs.find(function (z) {
      return z.id === m.id;
    }) || m;
    cur.body = v;
    cur.edited_at = new Date().toISOString();
    cancelEdit();
    drawMsgs();
  }
  function delAsk(m) {
    var md = modal('<h3>' + L.del + '</h3><p class="ch-q">' + L.delQ + '</p><button class="ch-btn ch-dg" id="dy">' + L.del + '</button><button id="dn" class="ch-cx">' + L.cancel + '</button>');
    md.querySelector('#dn').onclick = function () {
      md.remove();
    };
    md.querySelector('#dy').onclick = async function () {
      md.remove();
      var r = await sb.rpc('delete_message', {
        p_id: m.id
      });
      if (r.error || !r.data) return toast(L.fail);
      var cur = S.msgs.find(function (z) {
        return z.id === m.id;
      }) || m;
      cur.deleted_at = new Date().toISOString();
      cur.body = null;
      cur.gif_url = null;
      if (S.edit && S.edit.id === m.id) cancelEdit();
      if (S.reply && S.reply.id === m.id) cancelReply();
      drawMsgs();
    };
  }
  async function post(row) {
    var rid = S.active.id;
    var t = Object.assign({
      id: 't' + ++tmpN,
      room_id: rid,
      sender: me.id,
      created_at: new Date().toISOString(),
      _pending: true
    }, row);
    S.msgs.push(t);
    drawMsgs(true);
    var r = await sb.from('messages').insert(Object.assign({
      room_id: rid
    }, row)).select().single();
    S.msgs = S.msgs.filter(function (z) {
      return z !== t;
    });
    if (r.error) {
      drawMsgs();
      return toast(L.fail);
    }
    S.last[rid] = r.data;
    if (S.active && S.active.id === rid && !S.msgs.some(function (z) {
      return z.id === r.data.id;
    })) S.msgs.push(r.data);
    drawMsgs(true);
    drawList();
  }
  function sendText() {
    if (S.edit) return saveEdit();
    var T = $('#chT2'),
      v = T.value.trim();
    if (!v) return;
    var row = {
      kind: 'text',
      body: v.slice(0, 2000)
    };
    if (S.reply) row.reply_to = S.reply.id;
    T.value = '';
    grow(T);
    cancelReply();
    post(row);
  }
  function closePop() {
    var p = $('.ch-pop');
    if (p) p.remove();
    S.pop = null;
  }
  var recentGet = function () {
    try {
      return JSON.parse(localStorage.getItem('nx.chat.recent') || '[]').slice(0, 24);
    } catch (e) {
      return [];
    }
  };
  var recentAdd = function (c) {
    var a = recentGet().filter(function (x) {
      return x !== c;
    });
    a.unshift(c);
    try {
      localStorage.setItem('nx.chat.recent', JSON.stringify(a.slice(0, 24)));
    } catch (e) {}
  };
  function loadEmojiData() {
    if (window.NX_EMOJI) return Promise.resolve(window.NX_EMOJI);
    return new Promise(function (ok) {
      var s = document.createElement('script');
      s.src = 'assets/js/emoji-data.js?v=1';
      s.onload = function () {
        ok(window.NX_EMOJI);
      };
      s.onerror = function () {
        ok({
          cats: [['smileys', FALLBACK_EMOJI]],
          names: {}
        });
      };
      document.head.appendChild(s);
    });
  }
  function buildEmoji(p, pick) {
    p.innerHTML = '<div class="ch-ph"><label class="ch-ps">' + ic('search', 16) + '<input id="eq" placeholder="' + L.emojiQ + '" aria-label="' + L.emojiQ + '" autocomplete="off"></label></div><div class="ch-ect" id="ect"></div><div class="ch-eg" id="eg"><div class="ch-spin"></div></div>';
    loadEmojiData().then(function (data) {
      if (!p.isConnected) return;
      var cats = data.cats.map(function (c) {
        return {
          k: c[0],
          list: c[1]
        };
      });
      var rec = recentGet();
      if (rec.length) cats.unshift({
        k: 'recent',
        list: rec
      });
      var label = function (k) {
        return k === 'recent' ? L.recent : L.cn[k];
      };
      var btn = function (e) {
        var nm = data.names && data.names[e] || '';
        return '<button type="button" data-e="' + e + '" title="' + esc(nm) + '">' + e + '</button>';
      };
      var eg = p.querySelector('#eg'),
        ect = p.querySelector('#ect');
      var full = function () {
        eg.innerHTML = cats.map(function (c) {
          return '<section data-k="' + c.k + '"><h4>' + label(c.k) + '</h4><div class="gr">' + c.list.map(btn).join('') + '</div></section>';
        }).join('');
        ect.hidden = false;
        ect.innerHTML = cats.map(function (c) {
          return '<button type="button" data-k="' + c.k + '" title="' + label(c.k) + '">' + (c.k === 'recent' ? ic('smile', 20) : c.list[0]) + '</button>';
        }).join('');
        spy();
      };
      var spy = function () {
        var top = eg.getBoundingClientRect().top,
          cur = null;
        eg.querySelectorAll('section').forEach(function (s) {
          if (s.getBoundingClientRect().top - top <= 24) cur = s.dataset.k;
        });
        ect.querySelectorAll('button').forEach(function (b) {
          b.classList.toggle('on', b.dataset.k === cur);
        });
      };
      full();
      eg.onscroll = spy;
      ect.onclick = function (e) {
        var b = e.target.closest('button');
        if (!b) return;
        var s = eg.querySelector('section[data-k="' + b.dataset.k + '"]');
        if (s) eg.scrollTop = s.offsetTop;
      };
      p.querySelector('#eq').oninput = function (e) {
        var q = e.target.value.trim().toLowerCase();
        if (!q) return full();
        var hits = [];
        data.cats.forEach(function (c) {
          c[1].forEach(function (em) {
            var nm = data.names && data.names[em] || '';
            if (nm.indexOf(q) > -1) hits.push(em);
          });
        });
        ect.hidden = true;
        eg.innerHTML = hits.length ? '<div class="gr">' + hits.map(btn).join('') + '</div>' : '<div class="ch-empty">' + L.noEmoji + '</div>';
      };
      eg.onclick = function (e) {
        var b = e.target.closest('button[data-e]');
        if (!b) return;
        var c = b.dataset.e;
        recentAdd(c);
        pick(c);
      };
    });
  }
  function buildGif(p) {
    p.innerHTML = '<div class="ch-gt" id="gt"><button type="button" class="on" data-ty="gifs">GIF</button><button type="button" data-ty="stickers">' + L.stickers + '</button></div><div class="ch-ph"><button type="button" class="ch-rb ch-gb" id="gb" hidden aria-label="' + L.back2 + '">' + ic('back', 18) + '</button><label class="ch-ps">' + ic('search', 16) + '<input id="gq" placeholder="' + L.gifq + '" aria-label="' + L.gifq + '" autocomplete="off"></label></div><div class="ch-gc" id="gc"></div><div class="ch-gr" id="gr" hidden></div><div class="cr">POWERED BY KLIPY</div>';
    var gc = p.querySelector('#gc'),
      gr = p.querySelector('#gr'),
      gq = p.querySelector('#gq'),
      gb = p.querySelector('#gb');
    var st = {
      q: null,
      page: 1,
      busy: false,
      done: false,
      seen: {},
      type: 'gifs'
    };
    var fetchGifs = async function (q, page) {
      var r = await fetch((CFG.GIF_ENDPOINT || '/api/klipy') + '?q=' + encodeURIComponent(q) + '&page=' + page + '&cid=' + me.id + '&locale=' + (isAr() ? 'ar' : 'en') + '&type=' + st.type);
      var j = await r.json();
      if (!r.ok || !j.items) throw new Error('gif');
      return j.items;
    };
    var gifFail = function (host, again) {
      host.insertAdjacentHTML('beforeend', '<div class="ch-gf"><p>' + L.gerr + '</p><button type="button" class="ch-neon sm"><span>' + L.retry + '</span></button></div>');
      host.querySelector('.ch-gf button').onclick = function () {
        var f = host.querySelector('.ch-gf');
        if (f) f.remove();
        again();
      };
    };
    var tiles = function () {
      st.q = null;
      gr.hidden = true;
      gr.innerHTML = '';
      gb.hidden = true;
      gc.hidden = false;
      gc.innerHTML = GIFCATS.map(function (c, i) {
        return '<button type="button" class="ch-ct" data-q="' + esc(c[0]) + '" data-i="' + i + '"><span>' + (isAr() ? c[2] : c[1]) + '</span></button>';
      }).join('');
      var ty = st.type;
      GIFCATS.forEach(function (c, i) {
        fetchGifs(c[0], 1).then(function (items) {
          if (st.type !== ty) return;
          var el = gc.querySelector('[data-i="' + i + '"]');
          if (el && items[0]) el.style.backgroundImage = "url('" + items[0].preview.replace(/'/g, '%27') + "')";
        }, function () {});
      });
    };
    var results = function (q) {
      st.q = q;
      st.page = 1;
      st.done = false;
      st.seen = {};
      st.busy = false;
      gc.hidden = true;
      gr.hidden = false;
      gb.hidden = false;
      gr.innerHTML = '<div class="gcols"><div></div><div></div></div>';
      gr.scrollTop = 0;
      more();
    };
    var more = async function () {
      if (st.busy || st.done || st.q === null) return;
      st.busy = true;
      var q = st.q;
      var cols = gr.querySelectorAll('.gcols > div');
      var lo = function () {
        return cols[0].offsetHeight <= cols[1].offsetHeight ? cols[0] : cols[1];
      };
      try {
        var items = await fetchGifs(q, st.page);
        if (st.q !== q) return;
        var add = items.filter(function (x) {
          return !st.seen[x.id] && safeGif(x.url);
        });
        add.forEach(function (x) {
          st.seen[x.id] = 1;
          var im = document.createElement('img');
          im.loading = 'lazy';
          im.src = x.preview;
          im.alt = x.title || 'GIF';
          im.dataset.u = x.url;
          lo().appendChild(im);
        });
        if (!items.length) st.done = true;
        if (!add.length && !gr.querySelector('img')) gr.insertAdjacentHTML('beforeend', '<div class="ch-empty">' + L.noGif + '</div>');
        st.page++;
      } catch (e) {
        gifFail(gr, function () {
          st.busy = false;
          more();
        });
      } finally {
        st.busy = false;
      }
    };
    var tabs = p.querySelector('#gt');
    tabs.onclick = function (e) {
      var b = e.target.closest('button');
      if (!b || b.dataset.ty === st.type) return;
      st.type = b.dataset.ty;
      tabs.querySelectorAll('button').forEach(function (x) {
        x.classList.toggle('on', x === b);
      });
      gq.value = '';
      gq.placeholder = st.type === 'stickers' ? L.stq : L.gifq;
      tiles();
    };
    gc.onclick = function (e) {
      var b = e.target.closest('.ch-ct');
      if (!b) return;
      gq.value = b.dataset.q;
      results(b.dataset.q);
    };
    gb.onclick = function () {
      gq.value = '';
      tiles();
    };
    var tm;
    gq.oninput = function (e) {
      clearTimeout(tm);
      var v = e.target.value.trim();
      tm = setTimeout(function () {
        if (v) results(v);else tiles();
      }, 350);
    };
    gr.onscroll = function () {
      if (gr.scrollHeight - gr.scrollTop - gr.clientHeight < 240) more();
    };
    gr.onclick = function (e) {
      var i = e.target.closest('img');
      if (i && safeGif(i.dataset.u)) {
        var row = {
          kind: 'gif',
          gif_url: i.dataset.u
        };
        if (S.reply) row.reply_to = S.reply.id;
        cancelReply();
        post(row);
        closePop();
      }
    };
    tiles();
  }
  function pop(kind, cb) {
    var old = $('.ch-pop');
    if (old) old.remove();
    if (S.pop === kind && !cb) {
      S.pop = null;
      return;
    }
    S.pop = kind;
    var p = document.createElement('div');
    p.className = 'ch-pop ' + (kind === 'emoji' ? 'ch-ep' : 'ch-gp');
    if (kind === 'emoji') {
      buildEmoji(p, function (c) {
        if (cb) {
          closePop();
          return cb(c);
        }
        var T = $('#chT2'),
          s = T.selectionStart == null ? T.value.length : T.selectionStart,
          en = T.selectionEnd == null ? s : T.selectionEnd;
        T.value = T.value.slice(0, s) + c + T.value.slice(en);
        T.focus();
        T.selectionStart = T.selectionEnd = s + c.length;
        grow(T);
      });
    } else buildGif(p);
    var main = $('#chMain'),
      inp = $('.ch-in'),
      eb = $('#chEb'),
      rb = $('#chRb');
    var extra = (eb && !eb.hidden ? eb.offsetHeight : 0) + (rb && !rb.hidden ? rb.offsetHeight : 0);
    main.style.setProperty('--inH', inp.offsetHeight + extra + 'px');
    main.appendChild(p);
  }
  document.addEventListener('mousedown', function (e) {
    var p = $('.ch-pop');
    if (p && !e.target.closest('.ch-pop,#chG,#chE2,#chMenu')) closePop();
    if ($('#chMenu') && Date.now() - menuAt > 600 && !e.target.closest('#chMenu')) closeMenu();
  });
  document.addEventListener('touchstart', function (e) {
    if ($('#chMenu') && Date.now() - menuAt > 600 && !e.target.closest('#chMenu')) closeMenu();
  }, {
    passive: true
  });
  new MutationObserver(function () {
    if (!inited) return;
    if (mode === 'gate') return gate();
    if (mode === 'fail') return showFail(failRetry);
    if (mode !== 'app' || !me) return;
    var a = S.active,
      wasOpen = $('#chR') && $('#chR').classList.contains('open');
    shell();
    S.active = a;
    drawList();
    if (a) {
      drawMain();
      if (wasOpen) $('#chR').classList.add('open');
    }
  }).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['lang']
  });
  if (chatOn()) {
    inited = true;
    init();
  }
})();
