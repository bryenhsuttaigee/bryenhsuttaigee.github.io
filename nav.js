/* ============================================================
   臺語學習網 —— 全站側邊目錄
   nav.js  v1.0

   用法：在每個頁面 </body> 前加這一行就好，其他都不用改
       <script src="/phonics/nav.js" defer><\/script>

   它會自動做四件事：
   1. 產生左側常駐目錄（上：全站目錄／下：本頁目錄）
   2. 本頁目錄從內文的 h1（章）、h2（節）自動抓，不必手動維護
   3. 捲動時高亮當前章節（scrollspy）
   4. 手機自動收合成漢堡鈕；底部自動加「上一篇／下一篇」

   不會動到您任何既有內容，也不需要編譯或安裝任何東西。
   ============================================================ */
(function () {
  'use strict';

  /* ---------- ① 全站樹：日後新增文件，只改這一份 ----------
     第一層＝主題（label；有 href 的主題名本身可點）；
     第二層＝分組（group，可省）；第三層＝頁面（items）。
     d＝首頁樹上的一行說明（左側目錄不顯示）。ext＝站外連結。 */
  var TREE = [
    { label: '閩南語（臺語）的各種注音法', href: '/phonics/',
      d: '**以下各套都是135拼音法，只是換穿不同的外衣。**台語難，多半難在音標；135拼音法不另學新符號——**會哪一套拼音，就從那一套進來**：會ㄅㄆㄇ看注音，會漢語拼音看漢語拼音法，學過臺羅看臺羅拼音法的修正，會五十音看日文拼音法，英語母語看美語拼音法。七個聲調交給音樂耳朵（低・中・高＝do・mi・so），一般鍵盤就打得出來。',
      kids: [
      { group: '導讀', homeHide: true, items: [
        { href: '/phonics/stuck.html',        label: '台語拼音，你是不是卡在這裡？' },
        { href: '/phonics/which.html',        label: '我應該學哪一套拼音？' }
      ]},
      { group: '注音拼音法', items: [
        { href: '/phonics/zhuyin.html',       label: '注音版', note: '會ㄅㄆㄇ就會', ver: 'v1.2.3' }
      ]},
      { group: '漢語拼音法', items: [
        { href: '/phonics/hanpin.html',       label: '漢拼版', note: '會漢語拼音就會' }
      ]},
      { group: '臺羅拼音法的修正', items: [
        { href: '/phonics/tailo.html',        label: '臺羅對照版', note: '學過臺羅的看這件' }
      ]},
      { group: '美語拼音法', d: '同一套，三種篇幅：**完整版**給想當老師的人，**一般版**是給一般人的簡化版，**精簡版**是查詢用的速查卡。', items: [
        { href: '/phonics/complete.html',     label: '完整版' },
        { href: '/phonics/standard.html',     label: '一般版' },
        { href: '/phonics/quick.html',        label: '精簡版・速查卡' }
      ]},
      { group: '日文拼音法', d: '日文版用中文寫，給會五十音的中文讀者；日本語版用日文寫，給日本讀者。各有速查卡（早見表）。', items: [
        { href: '/phonics/nippin.html',       label: '日文版（日拼）', note: '會五十音就會' },
        { href: '/phonics/nippin-ja.html',    label: '日本語版（日本語で読む）', note: '日文寫' },
        { href: '/phonics/nippin-quick.html', label: '精簡版・速查卡' },
        { href: '/phonics/nippin-quick-ja.html', label: '日本語版 · 早見表' },
        { href: '/phonics/nippin-songs.html', label: '台語歌 · 日拼示範句' }
      ]},
      { group: '美語拼音法英文版', d: '寫給英語讀者，一樣三種篇幅：**Complete** 給想當老師的人，**Standard** 是給一般人的簡化版，**Quick Reference** 是查詢用的精簡版。', items: [
        { href: '/phonics/en-complete.html',  label: 'Complete Edition' },
        { href: '/phonics/en-standard.html',  label: 'Standard Edition' },
        { href: '/phonics/en-quick.html',     label: 'Quick Reference' }
      ]},
      { group: 'IPA國際音標拼音法', d: '國際音標是那把尺：各套拼法換來換去，量出來的音必須一樣。', items: [
        { href: '/phonics/ipa.html',          label: '完整版', note: '一把尺' },
        { href: '/phonics/ipa-chart.html',    label: '對照表' }
      ]},
      { group: '裁定錄', d: '各套拼法裡，每一個音為什麼這樣定，逐條記下依據。', items: [
        { href: '/phonics/records.html',      label: '135拼音法 · 裁定錄' }
      ]},
      { group: '拼音轉換器', d: '兩個版本：**六合一版**打注音，六種拼法一次轉出來，逐字拆解；**純日拼版**只做日拼，片假名、羅馬字對照更細。', items: [
        { href: '/phonics/convert.html',        label: '135拼音轉換器（六合一版）', note: '注音・IPA・美拼・漢拼・臺羅・日拼' },
        { href: '/phonics/nippin-convert.html', label: '日拼轉換器（純日拼版）', note: 'カタカナ・ローマ字' }
      ]}
    ]},
    { label: '閩南語（臺語）的用字',
      d: '**會說，不一定會寫。**想學台語字，大多數人直接從教育部的寫法學起——因為是教育部啊！而我們，試著找出**更有「形、音、義」根據的台語字**。歡迎您一起參與、一起學。',
      kids: [
      { group: '檢索', d: 'YouTube 上做過的節目，字幕和畫面都整理成能快速查詢的「影片內容檢索」：輸入一個字、一個詞，**或中文的意思**（如「睡覺」「那裡」），就找得到講過它的節目，點時間直接跳到那一段。', items: [
        { href: '/search/',                   label: '影片內容檢索', note: '哪一集講過這個字？' }
      ]},
      { group: '用臺語學漢字（YouTube 節目）', d: '甲骨先生用字指導，許文製作：從字形說到口語，一集講幾個字。**全部節目都能用上面的「影片內容檢索」查**，點「節目全集」看整份清單；網站上另有兩篇專文。', items: [
        { href: '/oracle/',                   label: '專文・用字這一案' },
        { href: '/oracle/shihao.html',        label: '專文・上古帝王諡號' },
        { href: '/search/',                   label: '節目全集' }
      ]},
      { group: '閩南語基本用字', d: '天天用到的基本字，一集一組：彼此、遐䠍、早朝、夃晻、參差……', items: [
        { href: '/search/?list=閩南語基本用字', label: '節目全集' }
      ]}
    ]},
    { label: '聊一聊', href: '/views/',
      d: '不教唸、也不教寫，聊的是怎麼看：語言怎麼在沒有人負責的情況下被改掉，一個說法憑什麼算數，AI 給您的答案又是從哪裡來的。**想先弄懂「為什麼要另做一套」，從這裡聊起。**',
      kids: [
      { items: [
        { href: '/views/ai.html',             label: '一台 AI 想對你說的話' },
        { href: '/views/mislead.html',        label: '我（AI）被臺羅誤導了' },
        { href: '/views/google-ai-daming.html', label: '才結婚耶，哪來的二兒子？' },
        { href: '/views/tailo-1.html',        label: '臺羅之錯 · 從「伊」說起' },
        { href: '/views/tailo-2.html',        label: '臺羅之錯（二）· 入聲' },
        { href: '/views/transform.html',      label: '變形的存在', note: '近期', soon: true }
      ]}
    ]},
    { label: '玄鳥樂府｜臺語唱詩詞',
      d: '**用唱的學最快。**古典詩詞照著台語的聲調唱，韻腳自己會站出來；網頁附全詩注音與美拼，可以跟著唱。',
      kids: [
      { items: [
        { href: 'https://www.youtube.com/playlist?list=PLbxujOjktTFo', label: '臺語唱詩詞（YouTube 播放清單）', ext: true },
        { href: 'https://www.youtube.com/playlist?list=PLDjmDWa1gSYw', label: '臺語聲調歌（YouTube 播放清單）', ext: true },
        { href: '/songs/',                    label: '臺語唱詩詞（網頁）' },
        { href: '/songs/mulan.html',          label: '木蘭詩', note: '北朝民歌' }
      ]}
    ]}
  ];
  /* 舊名相容：把樹攤平成每頁一筆 */
  var SITE = [];
  TREE.forEach(function (t) {
    if (t.href) SITE.push({ href: t.href, label: t.label });
    (t.kids || []).forEach(function (g) { g.items.forEach(function (it) { SITE.push(it); }); });
  });
  if (typeof module !== 'undefined' && module.exports) module.exports = TREE;

  /* 上一篇／下一篇的閱讀順序 */
  var ORDER = [
    '/phonics/stuck.html',
    '/phonics/which.html',
    '/phonics/zhuyin.html',
    '/phonics/hanpin.html',
    '/phonics/tailo.html',
    '/phonics/nippin.html',
    '/phonics/nippin-ja.html',
    '/phonics/nippin-quick.html',
    '/phonics/nippin-quick-ja.html',
    '/phonics/nippin-songs.html',
    '/phonics/complete.html',
    '/phonics/standard.html',
    '/phonics/quick.html',
    '/phonics/en-complete.html',
    '/phonics/en-standard.html',
    '/phonics/en-quick.html',
    '/phonics/ipa.html',
    '/phonics/ipa-chart.html',
    '/phonics/records.html'
  ];

  /* 這些標題不放進本頁目錄（頁內既有的目錄區塊自己的標題） */
  var SKIP_TITLES = /^(目錄|總目|contents?|索引|index)$/i;

  /* ---------- ② 樣式（沿用您既有的 CSS 變數，沒有就用預設值） ---------- */
  var CSS = `
:root{
  --nav-w:274px;
  --nav-ink:var(--ink,#101C2B);
  --nav-bone:var(--bone,#F4EDDE);
  --nav-gold:var(--gold,#C9972B);
  --nav-cinnabar:var(--cinnabar,#C43A26);
  --nav-line:var(--line,#D8CCB4);
}
#sidenav{
  position:fixed;top:0;left:0;bottom:0;width:var(--nav-w);z-index:900;
  background:var(--nav-ink);color:#C8D6E4;overflow-y:auto;overscroll-behavior:contain;
  font:15px/1.6 "Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif;
  -webkit-overflow-scrolling:touch;
}
#sidenav::-webkit-scrollbar{width:8px}
#sidenav::-webkit-scrollbar-thumb{background:#2a3b4f;border-radius:4px}
#sidenav a{color:inherit;text-decoration:none;display:block}

/* 站名 */
.nav-brand{
  padding:1.05rem 1.15rem .9rem;border-bottom:1px solid #23344a;position:relative;overflow:hidden;
}
.nav-brand::before{content:"";position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(300px 120px at 85% -30%,rgba(201,151,43,.20),transparent 65%)}
.nav-brand b{
  font-family:"Noto Serif TC",serif;font-weight:900;font-size:1.02rem;letter-spacing:.06em;
  color:var(--nav-bone);display:block;line-height:1.4;position:relative}
.nav-brand span{display:block;margin-top:.3rem;font-size:.75rem;color:#8FA5BD;letter-spacing:.05em;position:relative}

/* 區塊標題 */
.nav-sect{
  padding:1.05rem 1.15rem .3rem;font-family:"Roboto Mono","Consolas",monospace;
  font-size:.68rem;font-weight:700;letter-spacing:.22em;color:var(--nav-gold);text-transform:uppercase}
.nav-group{
  padding:.75rem 1.15rem .18rem;font-size:.74rem;letter-spacing:.14em;color:#7d90a6}

/* 全站目錄項目 */
.nav-doc{
  padding:.42rem 1.15rem .42rem 1.5rem;font-size:.9rem;color:#C8D6E4;
  border-left:3px solid transparent;transition:background .15s,color .15s,border-color .15s}
.nav-doc:hover{background:#1a2a3d;color:#fff}
.nav-doc .n{font-family:"Roboto Mono",monospace;font-size:.68rem;color:#6f8299;margin-left:.4rem}
.nav-doc.here{background:#1a2a3d;color:#fff;border-left-color:var(--nav-gold);font-weight:700}
.nav-doc.soon{opacity:.45;cursor:default}


/* 樹 */
.nav-top{display:flex;align-items:baseline;gap:.35rem;padding:.55rem 1.15rem .55rem .9rem;
  color:#E6EDF4;font-weight:700;font-size:.95rem;cursor:pointer;border-left:3px solid transparent;
  transition:background .15s}
.nav-top:hover{background:#1a2a3d}
.nav-top .tw{flex:none;width:1rem;color:var(--nav-gold);font-size:.72rem}
.nav-top .lb{flex:1;min-width:0}
.nav-top a.lb:hover{color:#fff;text-decoration:underline}
.nav-top .lb.here{color:#fff}
.nav-top.in{border-left-color:var(--nav-gold);background:#16263a}
.nav-top .cnt{font-family:"Roboto Mono",monospace;font-size:.66rem;color:#6f8299;font-weight:500}
.nav-kids{display:none;padding-bottom:.4rem}
.nav-top.open + .nav-kids{display:block}
.nav-kids .nav-group{padding:.55rem 1.15rem .15rem 2.1rem}
.nav-kids .nav-doc{padding-left:2.1rem}
#navStrip{display:none}
@media (max-width:999px){
  #navStrip{display:block;width:100%;border:0;border-bottom:1px solid #23344a;cursor:pointer;
    background:var(--nav-ink);color:var(--nav-bone);font:700 .9rem/1 "Noto Sans TC",sans-serif;
    letter-spacing:.12em;padding:.7rem 1rem;text-align:left}
}

/* 本頁目錄 */
.nav-toc{padding-bottom:2.5rem}
.nav-h1{
  padding:.5rem 1.15rem .5rem 1.5rem;font-family:"Noto Serif TC",serif;font-weight:700;
  font-size:.93rem;color:#E6EDF4;border-left:3px solid transparent;line-height:1.45;
  transition:background .15s,border-color .15s}
.nav-h2{
  padding:.32rem 1.15rem .32rem 2.35rem;font-size:.84rem;color:#9FB2C6;
  border-left:3px solid transparent;line-height:1.5;
  transition:background .15s,color .15s,border-color .15s}
.nav-h1:hover,.nav-h2:hover{background:#1a2a3d;color:#fff}
.nav-h1.active,.nav-h2.active{
  background:#22364c;color:#fff;border-left-color:var(--nav-cinnabar);font-weight:700}
.nav-empty{padding:.5rem 1.5rem;font-size:.82rem;color:#6f8299}

/* 版面：寬螢幕時把內容往右推 */
@media (min-width:1000px){
  body.has-sidenav{padding-left:var(--nav-w)}
  #navToggle,#navMask{display:none}
}

/* 窄螢幕：抽屜 */
@media (max-width:999px){
  #sidenav{transform:translateX(-100%);transition:transform .25s ease;box-shadow:0 0 40px rgba(0,0,0,.4)}
  #sidenav.open{transform:none}
  #navToggle{
    position:fixed;left:.7rem;bottom:.7rem;z-index:902;
    width:52px;height:52px;border-radius:50%;border:none;cursor:pointer;
    background:var(--nav-ink);color:var(--nav-bone);font-size:1.35rem;line-height:1;
    box-shadow:0 6px 18px rgba(16,28,43,.34);display:flex;align-items:center;justify-content:center}
  #navToggle:active{transform:scale(.94)}
  #navMask{
    position:fixed;inset:0;z-index:899;background:rgba(16,28,43,.5);
    opacity:0;pointer-events:none;transition:opacity .25s}
  #navMask.on{opacity:1;pointer-events:auto}
}

/* 底部：上一篇／下一篇 */
.nav-updown{
  max-width:920px;margin:0 auto;padding:1.6rem 1.2rem 3rem;
  display:flex;gap:.8rem;flex-wrap:wrap;justify-content:space-between;
  border-top:1px solid var(--nav-line)}
.nav-updown a{
  flex:1 1 220px;text-decoration:none;color:var(--nav-ink);background:#fff;
  border:1px solid var(--nav-line);border-radius:12px;padding:.85rem 1.1rem;
  box-shadow:0 5px 14px rgba(16,28,43,.06);transition:box-shadow .2s,transform .2s,border-color .2s}
.nav-updown a:hover{box-shadow:0 12px 28px rgba(16,28,43,.13);transform:translateY(-2px);border-color:var(--nav-gold)}
.nav-updown .k{
  display:block;font-family:"Roboto Mono",monospace;font-size:.68rem;letter-spacing:.18em;
  color:var(--nav-cinnabar);margin-bottom:.25rem}
.nav-updown .t{font-family:"Noto Serif TC",serif;font-weight:700;font-size:.98rem}
.nav-updown .next{text-align:right}
:focus-visible{outline:3px solid var(--nav-gold);outline-offset:2px}
`;

  /* ---------- ③ 小工具 ---------- */
  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  /* 目前頁面路徑，正規化成 /phonics/xxx.html 或 /phonics/ */
  function here() {
    var p = location.pathname;
    if (p.endsWith('/index.html')) p = p.slice(0, -10);
    return p;
  }

  /* ---------- ④ 抓本頁標題，組出本頁目錄 ---------- */
  function collectHeadings() {
    var root = document.querySelector('main') || document.body;
    var nodes = root.querySelectorAll('h1, h2');
    var out = [], n = 0;

    Array.prototype.forEach.call(nodes, function (h) {
      /* 排除頁內既有目錄區塊裡的標題 */
      if (h.closest('#toc, .nav-toc, #sidenav')) return;

      var text = (h.textContent || '').replace(/\s+/g, ' ').trim();
      if (!text || SKIP_TITLES.test(text)) return;

      var level = h.tagName === 'H1' ? 1 : 2;

      /* h1 只有帶錨點的才算「章」；沒有錨點的通常是書名，跳過 */
      if (level === 1) {
        var hasAnchor = h.id || h.querySelector('[id]');
        if (!hasAnchor) return;
      }

      /* 沒有 id 就補一個，這樣才跳得過去 */
      var id = h.id || (h.querySelector('[id]') && h.querySelector('[id]').id);
      if (!id) { id = 'sec-' + (++n); h.id = id; }

      out.push({ id: id, text: text, level: level, node: h });
    });
    return out;
  }

  /* ---------- ⑤ 組出側邊欄 ---------- */
  function build() {
    var cur = here();
    if (cur === '/' || cur === '') return;   /* 首頁本身就是樹，不另放左側目錄 */

    document.head.appendChild(el('style', null, CSS));

    var nav = el('nav');
    nav.id = 'sidenav';
    nav.setAttribute('aria-label', '網站目錄');

    /* 站名 */
    var brand = el('a', 'nav-brand',
      '<b>臺語學習網</b><span>怪的從來不是台語，是音標</span>');
    brand.href = '/';
    nav.appendChild(brand);

    /* 全站目錄（樹）：只展開目前所在的那一枝，其他收成一行 */
    var qs = '';
    try { qs = decodeURIComponent(location.search); } catch (e) { qs = location.search; }
    function isHere(href) {
      if (!href || href.indexOf('http') === 0) return false;
      if (href.indexOf('?') > 0) return href === cur + qs;
      return href === cur && !(cur === '/search/' && /list=/.test(qs));
    }
    nav.appendChild(el('div', 'nav-sect', '全站目錄'));
    TREE.forEach(function (t) {
      var n = 0, inside = isHere(t.href);
      (t.kids || []).forEach(function (g) { g.items.forEach(function (it) { n++; if (isHere(it.href)) inside = true; }); });
      var top = el('div', 'nav-top' + (inside ? ' open in' : '') + (t.kids ? '' : ' leaf'));
      var tw = el('span', 'tw', t.kids ? (inside ? '▾' : '▸') : '•');
      top.appendChild(tw);
      var lab;
      if (t.href) { lab = el('a', 'lb' + (isHere(t.href) ? ' here' : ''), esc(t.label)); lab.href = t.href; }
      else lab = el('span', 'lb', esc(t.label));
      top.appendChild(lab);
      if (t.kids) top.appendChild(el('span', 'cnt', String(n)));
      nav.appendChild(top);
      if (!t.kids) return;
      var box = el('div', 'nav-kids');
      t.kids.forEach(function (g) {
        if (g.group) box.appendChild(el('div', 'nav-group', esc(g.group)));
        g.items.forEach(function (it) {
          var h = isHere(it.href);
          var cls = 'nav-doc' + (it.soon ? ' soon' : '') + (h ? ' here' : '');
          var html = esc(it.label) + (it.note ? '<span class="n">' + esc(it.note) + '</span>' : '') + (it.ext ? '<span class="n">↗</span>' : '');
          if (it.soon) { box.appendChild(el('div', cls, html)); return; }
          var a = el('a', cls, html);
          a.href = it.href;
          if (it.ext) { a.target = '_blank'; a.rel = 'noopener'; }
          if (h) a.setAttribute('aria-current', 'page');
          box.appendChild(a);
        });
      });
      nav.appendChild(box);
      function flip(e) {
        if (e && e.target.closest('a')) return;
        var on = !top.classList.contains('open');
        top.classList.toggle('open', on); tw.textContent = on ? '▾' : '▸';
      }
      top.addEventListener('click', flip);
    });

    /* 本頁目錄 */
    var heads = collectHeadings();
    var toc = el('div', 'nav-toc');
    /* 只有真的有分章才顯示「本頁目錄」，沒有就整段不出現 */
    if (heads.length) {
      nav.appendChild(el('div', 'nav-sect', '本頁目錄'));
      heads.forEach(function (h) {
        var a = el('a', h.level === 1 ? 'nav-h1' : 'nav-h2', esc(h.text));
        a.href = '#' + h.id;
        a.dataset.target = h.id;
        toc.appendChild(a);
      });
    }
    nav.appendChild(toc);
    document.body.appendChild(nav);
    document.body.classList.add('has-sidenav');

    /* 手機抽屜 */
    var mask = el('div'); mask.id = 'navMask';
    var btn = el('button', null, '☰');
    btn.id = 'navToggle';
    btn.setAttribute('aria-label', '開啟目錄');
    function toggle(on) {
      nav.classList.toggle('open', on);
      mask.classList.toggle('on', on);
      btn.innerHTML = on ? '✕' : '☰';
      btn.setAttribute('aria-label', on ? '關閉目錄' : '開啟目錄');
    }
    btn.addEventListener('click', function () { toggle(!nav.classList.contains('open')); });
    mask.addEventListener('click', function () { toggle(false); });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a') && window.innerWidth < 1000) toggle(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') toggle(false);
    });
    document.body.appendChild(mask);
    document.body.appendChild(btn);
    var strip = el('button', null, '☰　全站目錄');
    strip.id = 'navStrip';
    strip.addEventListener('click', function () { toggle(true); });
    document.body.insertBefore(strip, document.body.firstChild);

    /* 捲動高亮 */
    if (heads.length && 'IntersectionObserver' in window) {
      var links = {};
      toc.querySelectorAll('a').forEach(function (a) { links[a.dataset.target] = a; });
      var seen = new Set();
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) seen.add(en.target.id); else seen.delete(en.target.id);
        });
        /* 取文件順序中最靠前、目前可見的那個 */
        var active = null;
        for (var i = 0; i < heads.length; i++) {
          if (seen.has(heads[i].id)) { active = heads[i].id; break; }
        }
        if (!active) return;
        for (var k in links) links[k].classList.toggle('active', k === active);
        var a = links[active];
        if (a && a.offsetTop < nav.scrollTop) nav.scrollTop = a.offsetTop - 120;
        else if (a && a.offsetTop > nav.scrollTop + nav.clientHeight - 80)
          nav.scrollTop = a.offsetTop - nav.clientHeight + 160;
      }, { rootMargin: '-70px 0px -65% 0px', threshold: 0 });
      heads.forEach(function (h) { io.observe(h.node); });
    }

    /* 底部 上一篇／下一篇 */
    var i = ORDER.indexOf(cur);
    if (i !== -1) {
      var find = function (href) {
        var r = null;
        SITE.forEach(function (it) { if (it.href === href) r = it; });
        return r;
      };
      var box = el('div', 'nav-updown');
      var prev = i > 0 ? find(ORDER[i - 1]) : null;
      var next = i < ORDER.length - 1 ? find(ORDER[i + 1]) : null;
      if (prev) {
        var pa = el('a', 'prev', '<span class="k">← 上一篇</span><span class="t">' + esc(prev.label) + '</span>');
        pa.href = prev.href; box.appendChild(pa);
      }
      if (next) {
        var na = el('a', 'next', '<span class="k">下一篇 →</span><span class="t">' + esc(next.label) + '</span>');
        na.href = next.href; box.appendChild(na);
      }
      if (box.children.length) {
        var main = document.querySelector('main');
        (main && main.parentNode ? main.parentNode : document.body)
          .insertBefore(box, main ? main.nextSibling : null);
      }
    }
  }

  if (typeof document === 'undefined') return;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
