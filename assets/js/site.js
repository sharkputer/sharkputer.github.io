/* CodeReal — 화면 동작
   - 밝음·어두움 바꾸기(고른 값은 이 기기에 저장, 안 골랐으면 기기 설정을 따름)
   - 840px 아래 '메뉴' 버튼
   - 글 목차: 본문 제목(h2·h3)으로 만들고 지금 읽는 곳을 표시. 1200px 아래는 떠 있는 '목차' 버튼과 아래에서 올라오는 목차
   - 코드 블록 위 띠: 언어 이름과 '복사' 버튼(명령 상자는 앞머리·결과 줄을 빼고 친 명령만)
   - 글 구조 안내: 접거나 펼친 상태를 쿠키 cr_guide에 저장(처음 상태는 _includes/post-guide.html이 그리기 전에 맞춰요)
   - 조회수(GoatCounter)와 댓글(giscus): _config.yml에 값이 있을 때만 자리가 생기고, 그때만 불러와요 */
(function () {
  'use strict';
  var root = document.documentElement;

  /* ---- 밝음·어두움 ---- */
  function modeLabel(btn) {
    btn.setAttribute('aria-label', root.dataset.theme === 'dark' ? '밝은 모드로 바꾸기' : '어두운 모드로 바꾸기');
  }
  function setupMode() {
    var btn = document.querySelector('.mode-toggle');
    if (!btn) return;
    modeLabel(btn);
    btn.addEventListener('click', function () {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('theme', root.dataset.theme); } catch (e) { /* 저장 못 해도 이번 화면은 바뀜 */ }
      modeLabel(btn);
    });
    // 직접 고른 적이 없으면 기기 설정이 바뀔 때 따라감
    if (window.matchMedia) {
      var mq = matchMedia('(prefers-color-scheme: dark)');
      var follow = function (e) {
        var saved = null;
        try { saved = localStorage.getItem('theme'); } catch (err) { /* 무시 */ }
        if (saved !== 'light' && saved !== 'dark') { root.dataset.theme = e.matches ? 'dark' : 'light'; modeLabel(btn); }
      };
      if (mq.addEventListener) mq.addEventListener('change', follow); else if (mq.addListener) mq.addListener(follow);
    }
  }

  /* ---- 메뉴 버튼 ---- */
  function setupMenu() {
    var btn = document.querySelector('.burger'), top = document.querySelector('.top');
    if (!btn || !top) return;
    function set(open) {
      top.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    }
    btn.addEventListener('click', function () { set(!top.classList.contains('open')); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && top.classList.contains('open')) { set(false); btn.focus(); }
    });
  }

  /* ---- 목차 ---- */
  function setupToc() {
    var prose = document.querySelector('.post2 .prose');
    if (!prose) return;
    var heads = [].filter.call(prose.querySelectorAll('h2[id], h3[id]'), function (h) { return h.textContent.trim(); });
    var navs = document.querySelectorAll('.toc-links');
    var aside = document.querySelector('.toc2'), fab = document.querySelector('.toc-fab'), sheet = document.querySelector('.toc-sheet');
    if (!heads.length) { if (aside) aside.classList.add('empty'); return; }

    navs.forEach(function (nav) {
      heads.forEach(function (h) {
        var a = document.createElement('a');
        a.href = '#' + encodeURIComponent(h.id);
        a.textContent = h.textContent.trim();
        a.dataset.id = h.id;
        if (h.tagName === 'H3') a.className = 'sub';
        nav.appendChild(a);
      });
    });

    function openSheet(open) {
      if (!sheet || !fab) return;
      sheet.classList.toggle('open', open);
      fab.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) { var cur = sheet.querySelector('a.on') || sheet.querySelector('a'); if (cur) cur.focus(); }
    }
    if (fab && sheet) {
      fab.hidden = false;
      document.body.classList.add('has-fab'); // 바닥글이 떠 있는 버튼에 가리지 않게 아래 여백
      fab.addEventListener('click', function () { openSheet(!sheet.classList.contains('open')); });
      sheet.querySelector('.toc-close').addEventListener('click', function () { openSheet(false); fab.focus(); });
      sheet.addEventListener('click', function (e) { if (e.target.closest('a')) openSheet(false); });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && sheet.classList.contains('open')) { openSheet(false); fab.focus(); }
      });
    }

    // 지금 읽는 곳: 화면 위쪽 1/4 선을 지난 마지막 제목
    var links = document.querySelectorAll('.toc-links a'), current = null, ticking = false;
    function mark() {
      ticking = false;
      var line = window.innerHeight * 0.25, id = heads[0].id;
      for (var i = 0; i < heads.length; i++) {
        if (heads[i].getBoundingClientRect().top <= line) id = heads[i].id; else break;
      }
      if (id === current) return;
      current = id;
      links.forEach(function (a) { a.classList.toggle('on', a.dataset.id === id); });
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(mark); } }, {passive: true});
    window.addEventListener('resize', mark);
    mark();
  }

  /* ---- 코드 블록: 언어 이름 + 복사 버튼 ---- */
  // 명령 상자(console)에서 프롬프트로 보는 앞머리: PowerShell "PS C:\폴더> "·"PS> ", 명령 프롬프트 "> ", bash "$ "
  var PROMPT = /^(?:PS(?: [^>]*)?> |> |\$ )(.*)$/;
  function commandsOf(text) {
    var cmds = [];
    text.split('\n').forEach(function (line) { var m = line.match(PROMPT); if (m && m[1].trim()) cmds.push(m[1]); });
    return cmds;
  }
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (ok, fail) {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.top = '-1000px';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy') ? ok() : fail(); } catch (e) { fail(e); }
      document.body.removeChild(ta);
    });
  }
  function setupCode() {
    var live = document.createElement('p');
    live.className = 'sr-only'; live.setAttribute('aria-live', 'polite');
    document.body.appendChild(live);
    document.querySelectorAll('.prose div.highlighter-rouge').forEach(function (box) {
      var m = box.className.match(/language-([\w+#-]+)/), pre = box.querySelector('pre.highlight');
      if (!pre) return;
      var lang = m ? m[1] : '', code = pre.querySelector('code') || pre;
      var text = code.textContent.replace(/\n$/, '');
      var cmds = lang === 'console' ? commandsOf(text) : [];
      var payload = cmds.length ? cmds.join('\n') : text;
      var label = cmds.length ? '명령 복사' : '복사';

      var bar = document.createElement('div');
      bar.className = 'code-bar';
      var name = document.createElement('span');
      name.className = 'code-lang';
      name.textContent = (lang && lang !== 'plaintext' && lang !== 'text') ? lang : '';
      var btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'copy-btn'; btn.textContent = label;
      btn.setAttribute('aria-label', cmds.length ? '이 상자의 명령 ' + cmds.length + '줄 복사' : '이 상자의 코드 복사');
      btn.addEventListener('click', function () {
        copyText(payload).then(function () {
          btn.textContent = '복사했어요'; btn.classList.add('done'); live.textContent = '복사했어요';
        }, function () {
          btn.textContent = '복사 실패'; live.textContent = '복사하지 못했어요. 직접 골라서 복사해 주세요';
        });
        clearTimeout(btn._t);
        btn._t = setTimeout(function () { btn.textContent = label; btn.classList.remove('done'); }, 1800);
      });
      bar.appendChild(name); bar.appendChild(btn);
      box.insertBefore(bar, box.firstChild);
      box.classList.add('has-bar');
    });
  }

  /* ---- 글 구조 안내: 접힘 상태 저장 ---- */
  function setupGuide() {
    var d = document.getElementById('post-guide');
    if (!d) return;
    // 처음부터 열려 있는 상자에도 브라우저가 toggle을 한 번 보내요. 상태가 실제로 바뀔 때만 저장해요.
    var last = d.open;
    d.addEventListener('toggle', function () {
      if (d.open === last) return;
      last = d.open;
      var v = d.open ? 'open' : 'closed';
      document.cookie = 'cr_guide=' + v + '; max-age=31536000; path=/; SameSite=Lax' + (location.protocol === 'https:' ? '; Secure' : '');
    });
  }

  /* ---- 2안(format: brief)의 '자세히' 상자와 3안(format: steps)의 단계 그림 모두 펼치기·접기 ----
     버튼은 .bar-here 자리(4안) 또는 '한눈에 보기'(.recap) 바로 아래에 붙여요. 누른 상태는 쿠키 cr_more(open·closed, 1년)에 남고,
     펼침으로 둔 사람에게는 layouts/post.html의 한 줄 스크립트가 그림 전에 펼쳐 둬요. */
  function setupMore() {
    var groups = [
      { sel: '.prose details.pic', key: 'cr_pic', open: '단계 그림 모두 펼치기', close: '단계 그림 모두 접기' },
      { sel: '.prose details.more', key: 'cr_more', open: '자세한 설명 모두 펼치기', close: '자세한 설명 모두 접기' }
    ].filter(function (g) { g.boxes = [].slice.call(document.querySelectorAll(g.sel)); return g.boxes.length; });
    if (!groups.length) return;
    var recap = document.querySelector('.prose .bar-here') || document.querySelector('.prose .recap');
    if (!recap && document.querySelector('.prose .art')) return; // 4안(story)은 자리(.bar-here)를 정한 글에서만
    var bar = document.createElement('div');
    bar.className = 'more-bar';
    var note = document.createElement('span');
    note.textContent = '처음 따라 하는 분은';
    bar.appendChild(note);
    if (recap) recap.parentNode.insertBefore(bar, recap.nextSibling);
    else document.querySelector('.prose').insertBefore(bar, document.querySelector('.prose').firstChild);
    function allOpen(g) { return g.boxes.every(function (d) { return d.open; }); }
    function sync() {
      groups.forEach(function (g) { g.btn.textContent = allOpen(g) ? g.close : g.open; });
      note.hidden = groups.every(allOpen);
    }
    groups.forEach(function (g) {
      g.btn = document.createElement('button');
      g.btn.type = 'button'; g.btn.className = 'more-all';
      bar.appendChild(g.btn);
      g.btn.addEventListener('click', function () {
        var open = !allOpen(g);
        g.boxes.forEach(function (d) { d.open = open; });
        document.cookie = g.key + '=' + (open ? 'open' : 'closed') + '; max-age=31536000; path=/; SameSite=Lax' + (location.protocol === 'https:' ? '; Secure' : '');
        sync();
      });
      g.boxes.forEach(function (d) { d.addEventListener('toggle', sync); });
    });
    sync();
  }

  /* ---- 조회수: GoatCounter가 세어 둔 숫자를 글 머리에 보여 줌. 아직 기록이 없거나 막혀 있으면 아무것도 안 보여요 ---- */
  function setupViews() {
    var el = document.querySelector('.views');
    if (!el || !window.fetch) return;
    fetch('https://' + el.dataset.code + '.goatcounter.com/counter/' + encodeURIComponent(el.dataset.path) + '.json')
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (!d || !/^[\d\s.,\u2009\u202f\u00a0]+$/.test(String(d.count))) return;
        el.querySelector('b').textContent = String(d.count).replace(/[^\d]/g, '').replace(/\B(?=(\d{3})+$)/g, ',');
        el.hidden = false;
      })
      .catch(function () { /* 못 가져와도 글은 그대로 */ });
  }

  /* ---- 댓글: giscus. 밝음·어두움을 바꾸면 댓글 창도 같이 바뀌어요 ---- */
  function setupComments() {
    var box = document.querySelector('.comments');
    if (!box) return;
    function theme() { return root.dataset.theme === 'dark' ? 'transparent_dark' : 'light'; }
    var s = document.createElement('script'), set = {
      repo: box.dataset.repo, 'repo-id': box.dataset.repoId, category: box.dataset.category, 'category-id': box.dataset.categoryId,
      mapping: 'pathname', strict: '1', 'reactions-enabled': '1', 'emit-metadata': '0', 'input-position': 'top', theme: theme(), lang: 'ko', loading: 'lazy'
    };
    Object.keys(set).forEach(function (k) { s.setAttribute('data-' + k, set[k]); });
    s.src = 'https://giscus.app/client.js'; s.async = true; s.crossOrigin = 'anonymous';
    box.appendChild(s);
    new MutationObserver(function () {
      var f = box.querySelector('iframe.giscus-frame');
      if (f) f.contentWindow.postMessage({ giscus: { setConfig: { theme: theme() } } }, 'https://giscus.app');
    }).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  }

  function start() { setupMode(); setupMenu(); setupToc(); setupCode(); setupGuide(); setupMore(); setupViews(); setupComments(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
