(function () {
  'use strict';

  if (window.NXM_MOTIVATOR) return;
  var LANG_KEY = 'nxm.lang';
  var FAV_KEY = 'nxm.favs';
  var DECK = 'nxm.deck.';
  var AVATAR = 'assets/img/nexus-motivator.png';
  var SETTINGS_TITLES = ['إعدادات الدردشة', 'Chat settings'];
  var ROW_SEL = '#chIt [data-nxm="1"]';
  var UI = {
    title: 'NEXUS_MOTIVATOR',
    sub: 'Your study motivation partner ✦',
    motivate: '⚡ Motivate me',
    today: "🌅 Today's quote",
    favs: '⭐ Favorites',
    fav: 'Add to favorites ★',
    unfav: 'Remove from favorites ☆',
    clear: 'Delete',
    favTitle: '⭐ My favorites',
    favEmpty: 'No favorites yet. Double-tap any message to add it.',
    remove: 'Remove',
    close: 'Close',
    langLabel: 'Motivational phrase library',
    langBtn: function (l) {
      return l === 'ar' ? 'Quote library: العربية' : 'Quote library: English';
    }
  };
  var T = {
    ar: {
      greet: '🌟 أهلاً يا بطل! 📚 هيا نذاكر معاً ونصنع فرقاً اليوم 🔥',
      loc: 'ar-EG',
      empty: 'تعذّر تحميل العبارات، حدّث الصفحة وحاول مرة أخرى.',
      stamps: ['🔥 لا تتوقف', '🚀 انطلق الآن', '💪 أنت قادر', '🌟 أنت مميز', '🏆 بطل حقيقي', '✨ استمر', '🎯 ركّز على هدفك', '🌱 خطوة بخطوة', '📚 ذاكر الآن', '✏️ قلم وورقة وابدأ', '🧠 عقلك يكبر بالمذاكرة', '⏰ الوقت الآن', '🔥 نار المذاكرة تشتعل', '💡 فهمك يقترب', '🏅 تقدّم يومك', '🌞 يوم جديد للنجاح', '🦁 كن أسداً في المذاكرة', '🧗 كل صفحة قمة', '📖 صفحة واحدة الآن', '🎓 مستقبلك يبدأ هنا', '🌙 نم مرتاحاً بعد جهد', '☕ كوب قهوة وتركيز', '🛡️ أنت تستطيع', '💎 جهدك ثمين', '🥇 اجعلها الأفضل', '🔑 المذاكرة هي المفتاح', '🌊 لا تتوقف عن الموج', '🎶 وضع التركيز مفعّل', '⭐ نجمتك تلمع', '🚦 أخضر: ابدأ', '🧩 قطعة بقطعة', '🗝️ النجاح بالممارسة', '🕯️ نور علمك يتسع', '🪜 درجة أعلى كل يوم', '🧭 حافظ على اتجاهك', '🔋 اشحن همتك الآن', '🦅 حلّق بعلمك', '🌈 بعد التعب نجاح', '🎖️ كل مذاكرة انتصار', '🙌 فخور بك', '🧘 هدوء وتركيز', '📝 دوّن وتذكّر', '🏁 اقترب من الخط', '🤝 رفيق مذاكرتك معك', '🥳 احتفل بكل تقدم', '💥 طاقتك بلا حدود', '🌠 حلمك يستحق', '👑 أنت الملك'],
      icons: ['✨', '💫', '🌟', '🔥', '💡', '🌈', '🙌', '🌞', '💎', '🎯', '🚀', '🏆', '📚', '✏️', '🧠', '⚡', '🎓', '💪']
    },
    en: {
      greet: '🌟 Hey champion! 📚 Let us study together and make today count 🔥',
      loc: 'en',
      empty: 'Quotes did not load. Refresh the page and try again.',
      stamps: ['🔥 Never stop', '🚀 Launch now', '💪 You can do it', '🌟 You are special', '🏆 True champion', '✨ Keep going', '🎯 Focus on your goal', '🌱 Step by step', '📚 Study now', '✏️ Pen, paper, start', '🧠 Your brain grows with study', '⏰ It is time', '🔥 Study fire is burning', '💡 Understanding is near', '🏅 Progress today', '🌞 A new day to win', '🦁 Be a lion in study', '🧗 Every page is a summit', '📖 One page right now', '🎓 Your future starts here', '🌙 Rest well after effort', '☕ Coffee and focus', '🛡️ You can handle it', '💎 Your effort is precious', '🥇 Make it the best', '🔑 Study is the key', '🌊 Ride the wave', '🎶 Focus mode on', '⭐ Your star is shining', '🚦 Green light: start', '🧩 Piece by piece', '🗝️ Success through practice', '🕯️ Your light grows', '🪜 One step higher daily', '🧭 Keep your direction', '🔋 Recharge your drive', '🦅 Soar with knowledge', '🌈 Success after effort', '🎖️ Every session is a win', '🙌 Proud of you', '🧘 Calm and focused', '📝 Write it down', '🏁 Almost at the finish', '🤝 Your study buddy is with you', '🥳 Celebrate each step', '💥 Your energy is limitless', '🌠 Your dream is worth it', '👑 You are the king'],
      icons: ['✨', '💫', '🌟', '🔥', '💡', '🌈', '🙌', '🌞', '💎', '🎯', '🚀', '🏆', '📚', '✏️', '🧠', '⚡', '🎓', '💪']
    }
  };
  var STYLE = ['.nxb{position:relative;display:flex;flex-direction:column;height:100%;min-height:0;color:inherit}', '.nxb-head{display:flex;align-items:center;gap:8px;padding:10px 12px;border-bottom:1px solid rgba(127,127,127,.2)}', '.nxb-av{width:42px;height:42px;flex:0 0 42px;border-radius:50%;background-size:cover;background-position:center;box-shadow:0 0 0 2px rgba(47,166,138,.45)}', '.nxb-tt{flex:1;min-width:0;display:flex;flex-direction:column}', '.nxb-tt b{font-size:15px}', '.nxb-tt small{opacity:.65;font-size:11px}', '.nxb-hb{padding:6px 10px;border-radius:999px;border:1px solid rgba(47,166,138,.55);background:transparent;color:inherit;font-weight:700;font-size:12px;cursor:pointer;white-space:nowrap}', '.nxb-msgs{flex:1;overflow:auto;padding:14px;display:flex;flex-direction:column;gap:12px}', '.nxb-day{align-self:center;font-size:12px;opacity:.6;padding:4px 10px;border-radius:10px;background:rgba(127,127,127,.12);text-align:center}', '.nxb-row{display:flex;flex-direction:column;align-items:flex-start;gap:4px;max-width:100%}', '.nxb-row.me{align-items:flex-end}', '.nxb-b{position:relative;max-width:82%;padding:12px 14px;border-radius:16px;line-height:1.8;font-weight:600;word-break:break-word;white-space:pre-wrap;background:rgba(47,166,138,.14);border:1px solid rgba(47,166,138,.28);-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}', '.nxb-b.me{background:rgba(127,127,127,.14);border-color:rgba(127,127,127,.25)}', '.nxb-b.fav::after{content:" \u2605";color:#e0a63a}', '.nxb-stamp{display:inline-block;transform:rotate(-2deg);padding:3px 9px;border:1.5px dashed #e0a63a;border-radius:8px;color:#e0a63a;font-size:11px;font-weight:800;margin-top:3px}', '.nxb-star{position:absolute;top:-14px;inset-inline-end:-10px;width:34px;height:34px;border-radius:50%;border:1px solid rgba(224,166,58,.6);background:#fff;color:#e0a63a;font-size:18px;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.18);display:flex;align-items:center;justify-content:center;padding:0;z-index:2}', '.nxb-bar{display:flex;flex-wrap:wrap;gap:8px;padding:10px;border-top:1px solid rgba(127,127,127,.2)}', '.nxb-bar button{flex:1 1 30%;min-width:0;padding:10px 6px;border-radius:12px;border:1px solid rgba(47,166,138,.5);background:rgba(47,166,138,.10);color:inherit;font-weight:700;font-size:12px;cursor:pointer}', '.nxb-bar button.on{background:rgba(47,166,138,.26)}', '.nxb-pov{position:absolute;inset:0;z-index:20;background:rgba(0,0,0,.4);display:flex;align-items:center;justify-content:center;padding:16px}', '.nxb-pcard{width:min(100%,380px);max-height:72%;overflow:auto;background:#fff;color:#1b2b2a;border-radius:18px;padding:14px;box-shadow:0 20px 50px rgba(0,0,0,.3)}', '.nxb-ph{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}', '.nxb-prow{display:flex;align-items:center;gap:8px;padding:10px;border-radius:12px;background:rgba(47,166,138,.10);margin-bottom:8px;line-height:1.7;font-weight:600}', '.nxb-prow span{flex:1}', '.nxb-rm{background:none;border:0;color:#e07a5f;cursor:pointer;font-size:12px;padding:2px 4px;white-space:nowrap}', '#nxm-set{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 14px;margin-top:10px;border-radius:12px;border:1px solid rgba(127,127,127,.25)}', '#nxm-set .nxm-lb{padding:8px 12px;border-radius:999px;border:1px solid rgba(47,166,138,.55);background:transparent;color:inherit;font-weight:700;font-size:12px;cursor:pointer;white-space:nowrap}', '@media (prefers-color-scheme: dark){.nxb-pcard{background:#14201f;color:#e8f4f2}}'].join('');
  var favs = read(FAV_KEY, []);
  var lang = localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'ar';
  function siteLang() {
    return document.documentElement.lang === 'ar' ? 'ar' : 'en';
  }
  var log = [];
  var popOpen = false;
  var typing = null;
  var lastStamp = {
    ar: null,
    en: null
  };
  var botActive = false;
  function read(k, d) {
    try {
      var v = JSON.parse(localStorage.getItem(k));
      return v == null ? d : v;
    } catch (e) {
      return d;
    }
  }
  function write(k, v) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {}
  }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function isFav(t) {
    return !!t && favs.indexOf(t) > -1;
  }
  function library() {
    var L = window.NXM_LIB || {};
    return Array.isArray(L[lang]) ? L[lang] : [];
  }
  function pick(list) {
    return list[Math.floor(Math.random() * list.length)];
  }
  function nextPhrase() {
    var items = library();
    if (!items.length) return '';
    var key = DECK + lang;
    var last = read(key + '.last', -1);
    var deck = read(key, null);
    var valid = Array.isArray(deck) && deck.length && deck.every(function (x) {
      return typeof x === 'number' && x >= 0 && x < items.length;
    });
    if (!valid) {
      deck = [];
      var i, j, t;
      for (i = 0; i < items.length; i++) deck.push(i);
      for (i = deck.length - 1; i > 0; i--) {
        j = Math.floor(Math.random() * (i + 1));
        t = deck[i];
        deck[i] = deck[j];
        deck[j] = t;
      }
      if (deck.length > 1 && deck[0] === last) {
        deck[0] = deck[1];
        deck[1] = last;
      }
    }
    var idx = deck.shift();
    write(key, deck);
    write(key + '.last', idx);
    return items[idx];
  }
  function todayPhrase() {
    var items = library();
    if (!items.length) return '';
    var d = new Date();
    var day = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
    return items[day % items.length];
  }
  function decorate(text) {
    var icons = T[lang].icons;
    var words = text.split(' ');
    if (words.length < 3) return text + ' ' + pick(icons);
    var third = Math.max(1, Math.floor(words.length / 3));
    var pos = third + Math.floor(Math.random() * third);
    words.splice(pos, 0, pick(icons));
    return words.join(' ') + ' ' + pick(icons);
  }
  function toggleFav(text) {
    var i = favs.indexOf(text);
    if (i > -1) favs.splice(i, 1);else favs.push(text);
    write(FAV_KEY, favs);
  }
  function finishTyping() {
    if (!typing) return;
    clearInterval(typing.timer);
    typing.n = typing.chars.length;
    typing = null;
  }
  function tick(e) {
    e.n++;
    if (e.node && e.node.isConnected) e.node.textContent = e.chars.slice(0, e.n).join('');
    if (e.list) e.list.scrollTop = e.list.scrollHeight;
    if (e.n >= e.chars.length) finishTyping();
  }
  function bindHold(node, fn) {
    var timer = 0;
    var cancel = function () {
      clearTimeout(timer);
      timer = 0;
    };
    node.addEventListener('pointerdown', function () {
      cancel();
      timer = setTimeout(function () {
        timer = 0;
        fn();
      }, 500);
    });
    ['pointerup', 'pointerleave', 'pointercancel', 'pointermove'].forEach(function (ev) {
      node.addEventListener(ev, cancel);
    });
  }
  function showStar(bubbleEl, e) {
    if (typing === e) return;
    var old = document.querySelector('#chMain .nxb-star');
    if (old) old.parentNode.removeChild(old);
    var on = isFav(e.text);
    var s = el('button', 'nxb-star', on ? '★' : '☆');
    s.type = 'button';
    s.title = on ? UI.unfav : UI.fav;
    s.setAttribute('aria-label', s.title);
    s.addEventListener('click', function (ev) {
      ev.stopPropagation();
      toggleFav(e.text);
      draw();
    });
    bubbleEl.appendChild(s);
    setTimeout(function () {
      if (s.parentNode) s.parentNode.removeChild(s);
    }, 3500);
  }
  function entryRow(e, list) {
    var r = el('div', 'nxb-row' + (e.me ? ' me' : ''));
    var shown = e.chars ? e.chars.slice(0, e.n).join('') : e.display;
    var b = el('div', 'nxb-b' + (e.me ? ' me' : '') + (!e.me && isFav(e.text) ? ' fav' : ''), shown);
    b.dir = document.documentElement.dir || (siteLang() === 'ar' ? 'rtl' : 'ltr');
    if (typing === e) {
      e.node = b;
      e.list = list;
    }
    r.appendChild(b);
    if (!e.me) {
      if (e.stamp) r.appendChild(el('span', 'nxb-stamp', e.stamp));
      b.addEventListener('dblclick', function () {
        showStar(b, e);
      });
      bindHold(b, function () {
        showStar(b, e);
      });
    }
    return r;
  }
  function btn(act, label, on) {
    var b = el('button', null, label);
    b.type = 'button';
    b.setAttribute('data-act', act);
    if (on) b.className = 'on';
    return b;
  }
  function popup() {
    var ov = el('div', 'nxb-pov');
    var card = el('div', 'nxb-pcard');
    var head = el('div', 'nxb-ph');
    head.appendChild(el('b', null, UI.favTitle));
    var x = el('button', 'nxb-hb', '✕');
    x.type = 'button';
    x.setAttribute('data-act', 'popclose');
    x.setAttribute('aria-label', UI.close);
    head.appendChild(x);
    card.appendChild(head);
    if (!favs.length) {
      card.appendChild(el('div', 'nxb-day', UI.favEmpty));
    } else {
      favs.forEach(function (f) {
        var row = el('div', 'nxb-prow');
        var sp = el('span', null, f);
        sp.dir = 'auto';
        row.appendChild(sp);
        var rm = el('button', 'nxb-rm', UI.remove);
        rm.type = 'button';
        rm.setAttribute('data-act', 'rm');
        rm.setAttribute('data-t', f);
        row.appendChild(rm);
        card.appendChild(row);
      });
    }
    ov.appendChild(card);
    return ov;
  }
  function draw() {
    var M = document.getElementById('chMain');
    if (!M) return;
    var t = T[siteLang()];
    M.innerHTML = '';
    var wrap = el('div', 'nxb');
    wrap.dir = document.documentElement.dir || (siteLang() === 'ar' ? 'rtl' : 'ltr');
    wrap.lang = siteLang();
    var head = el('div', 'nxb-head');
    var av = el('span', 'nxb-av');
    av.style.backgroundImage = "url('" + AVATAR + "')";
    var tt = el('div', 'nxb-tt');
    tt.appendChild(el('b', null, UI.title));
    tt.appendChild(el('small', null, UI.sub));
    var cl = el('button', 'nxb-hb', UI.clear);
    cl.type = 'button';
    cl.setAttribute('data-act', 'clear');
    head.appendChild(av);
    head.appendChild(tt);
    head.appendChild(cl);
    wrap.appendChild(head);
    var list = el('div', 'nxb-msgs');
    list.appendChild(el('div', 'nxb-day', new Date().toLocaleDateString(t.loc, {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })));
    var g = el('div', 'nxb-row');
    var gb = el('div', 'nxb-b', t.greet);
    gb.dir = document.documentElement.dir || (siteLang() === 'ar' ? 'rtl' : 'ltr');
    g.appendChild(gb);
    list.appendChild(g);
    log.forEach(function (e) {
      list.appendChild(entryRow(e, list));
    });
    wrap.appendChild(list);
    var bar = el('div', 'nxb-bar');
    bar.appendChild(btn('motivate', UI.motivate));
    bar.appendChild(btn('today', UI.today));
    bar.appendChild(btn('favs', UI.favs, popOpen));
    wrap.appendChild(bar);
    if (popOpen) wrap.appendChild(popup());
    M.appendChild(wrap);
    M.onclick = onClick;
    list.scrollTop = list.scrollHeight;
  }
  function send(label, reply) {
    finishTyping();
    log.push({
      me: true,
      text: label,
      display: '🙋 ' + label
    });
    var text = reply || T[siteLang()].empty;
    var display = reply ? decorate(text) : text;
    var library = T[lang].stamps;
    var choices = library.filter(function (phrase) {
      return phrase !== lastStamp[lang];
    });
    if (!choices.length) choices = library;
    var stamp = choices[Math.floor(Math.random() * choices.length)];
    lastStamp[lang] = stamp;
    var e = {
      me: false,
      text: text,
      display: display,
      stamp: stamp,
      chars: Array.from(display),
      n: 0
    };
    log.push(e);
    typing = e;
    e.timer = setInterval(function () {
      tick(e);
    }, 30);
    draw();
  }
  function act(a, b) {
    if (a === 'clear') {
      finishTyping();
      log = [];
      popOpen = false;
      return draw();
    }
    if (a === 'motivate') return send(UI.motivate, nextPhrase());
    if (a === 'today') return send(UI.today, todayPhrase());
    if (a === 'favs') {
      popOpen = !popOpen;
      return draw();
    }
    if (a === 'popclose') {
      popOpen = false;
      return draw();
    }
    if (a === 'rm') {
      var t = b.getAttribute('data-t');
      favs = favs.filter(function (x) {
        return x !== t;
      });
      write(FAV_KEY, favs);
      return draw();
    }
  }
  function onClick(e) {
    if (e.target && e.target.classList && e.target.classList.contains('nxb-pov')) {
      popOpen = false;
      return draw();
    }
    var b = e.target && e.target.closest ? e.target.closest('[data-act]') : null;
    if (b) act(b.getAttribute('data-act'), b);
  }
  function setLang(next) {
    lang = next;
    localStorage.setItem(LANG_KEY, lang);
    refreshSettingsRow();
  }
  function applyRowState() {
    document.querySelectorAll(ROW_SEL).forEach(function (r) {
      r.classList.toggle('on', botActive);
    });
  }
  function findSettingsHost() {
    var nodes = document.querySelectorAll('h1,h2,h3,h4,b,strong,span,div,p');
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      if (n.children.length === 0 && SETTINGS_TITLES.indexOf(n.textContent.trim()) > -1) {
        return n.closest('[role="dialog"]') || n.parentElement && n.parentElement.parentElement || n.parentElement;
      }
    }
    return null;
  }
  function refreshSettingsRow() {
    var b = document.querySelector('#nxm-set .nxm-lb');
    if (b) b.textContent = UI.langBtn(lang);
  }
  function ensureSettingsRow() {
    if (document.getElementById('nxm-set')) return;
    var host = findSettingsHost();
    if (!host) return;
    var row = el('div');
    row.id = 'nxm-set';
    row.appendChild(el('span', null, UI.langLabel));
    var lb = el('button', 'nxm-lb', UI.langBtn(lang));
    lb.type = 'button';
    lb.addEventListener('click', function () {
      setLang(lang === 'ar' ? 'en' : 'ar');
    });
    row.appendChild(lb);
    host.appendChild(row);
  }
  var pendingScan = 0;
  var observer = new MutationObserver(function () {
    clearTimeout(pendingScan);
    pendingScan = setTimeout(function () {
      ensureSettingsRow();
      applyRowState();
    }, 200);
  });
  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
  document.addEventListener('click', function (e) {
    var inList = e.target && e.target.closest ? e.target.closest('#chIt') : null;
    if (!inList) return;
    if (e.target.closest(ROW_SEL)) return;
    botActive = false;
    applyRowState();
  }, true);
  function open() {
    var R = document.getElementById('chR');
    var M = document.getElementById('chMain');
    if (!M) {
      console.error('[NEXUS_MOTIVATOR] chat pane is not ready');
      return false;
    }
    botActive = true;
    applyRowState();
    if (R) R.classList.add('open');
    draw();
    return true;
  }
  function close() {
    var R = document.getElementById('chR');
    if (R) R.classList.remove('open');
  }
  var s = document.createElement('style');
  s.textContent = STYLE;
  document.head.appendChild(s);
  window.NXM_MOTIVATOR = {
    open: open,
    close: close
  };
})();
