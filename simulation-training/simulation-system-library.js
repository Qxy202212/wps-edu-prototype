(() => {
  const base = document.currentScript.src;
  const hash = '#system-library';
  const entry = document.querySelector('.nav-menu > a[href^="simulation-system-library.html"]');
  const host = document.querySelector('.layout > .main-wrapper, .layout > .main-area');
  const standalone = document.querySelector('[data-system-library-standalone]');
  if (!standalone && (!entry || !host)) return;

  const resolve = path => new URL(path, base).href;
  for (const path of ['assets/wps-theme.css', 'simulation-system-library.css']) {
    const url = resolve(path);
    if ([...document.styleSheets].some(sheet => sheet.href === url)) continue;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = url;
    document.head.append(link);
  }

  const jump = '<svg class="jump" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M7 3.5H3.5v9h9V9M9 3.5h3.5V7m0-3.5L7 9"/></svg>';
  const ai = [
    { name: 'Comate', href: 'https://comate.wps.cn/', desc: '访问 WPS Comate，了解 AI 助手、专家和技能。' },
    { name: 'Comate Studio', href: 'https://comate.wps.cn/studio', desc: '进入开发工作台，搭建和调试智能体与应用。' }
  ];

  function load(path, globalName) {
    if (window[globalName]) return Promise.resolve();
    return new Promise((resolveLoad, reject) => {
      const script = document.createElement('script');
      script.src = resolve(path);
      script.onload = () => window[globalName] ? resolveLoad() : reject(new Error(path));
      script.onerror = reject;
      document.head.append(script);
    });
  }

  function card({ name, href, desc, letter, tone }, logo) {
    const li = document.createElement('li');
    li.innerHTML = `<a class="edu-card edu-card--bordered system-card" target="_blank" rel="noopener noreferrer">
      <span class="system-mark" aria-hidden="true"></span>
      <div class="system-copy"><h3></h3><p></p></div>${jump}</a>`;
    const link = li.querySelector('a');
    link.href = resolve(href);
    link.setAttribute('aria-label', `${name}（新标签页打开）`);
    const mark = li.querySelector('.system-mark');
    if (logo) {
      const img = document.createElement('img');
      img.src = resolve('assets/comate-icon.png');
      img.alt = '';
      mark.classList.add('logo');
      mark.append(img);
    } else {
      mark.dataset.tone = tone;
      mark.textContent = letter;
    }
    li.querySelector('h3').textContent = name;
    li.querySelector('p').textContent = desc;
    return li;
  }

  function render(panel) {
    panel.innerHTML = `<div class="sim-library-content">
      <header class="page-heading">
        <div><h1 id="systemLibraryTitle" tabindex="-1">仿真系统库</h1><p>集中打开实训常用的 AI 应用和业务系统。</p></div>
        <span class="open-note">${jump}系统卡片在新标签页打开</span>
      </header>
      <section class="group" aria-labelledby="aiHeading">
        <header class="section-heading"><h2 id="aiHeading">AI 应用</h2><p>进入 WPS Comate 应用及开发平台</p></header>
        <ul class="card-grid ai-grid"></ul>
      </section>
      <section class="group" aria-labelledby="systemsHeading">
        <header class="section-heading"><h2 id="systemsHeading">业务系统</h2><p>打开各系统的独立仿真环境</p></header>
        <ul class="card-grid" id="systems"></ul>
        <p class="edu-card load-error" id="loadError" role="status">正在加载业务系统…</p>
      </section>
    </div>`;
    panel.setAttribute('aria-labelledby', 'systemLibraryTitle');
    panel.querySelector('.ai-grid').append(...ai.map(item => card(item, true)));
    const status = panel.querySelector('#loadError');
    Promise.all([
      load('training-simulation-systems.js', 'TrainingSimulationSystems'),
      load('simulation-case-library.js', 'WPSSimulationCase')
    ]).then(() => {
      const directory = window.TrainingSimulationSystems;
      const contract = window.WPSSimulationCase.getPracticeContent('contract-extraction');
      const cards = directory.forCase(contract).map(system =>
        card({ ...system, href: directory.href(system.id), desc: system.nav.join(' · ') }));
      panel.querySelector('#systems').append(...cards);
      status.hidden = true;
    }).catch(() => {
      status.textContent = '暂未加载业务系统，请刷新页面重试。';
    });
  }

  if (standalone) {
    render(standalone);
    return;
  }

  host.classList.add('sim-library-host');
  entry.setAttribute('href', hash);
  let panel;
  let previous;
  const menu = entry.closest('.nav-menu');

  function sync() {
    const open = location.hash === hash;
    if (open === Boolean(previous)) return;
    if (open) {
      const currentItems = [...menu.querySelectorAll('.nav-item.active, .nav-item[aria-current="page"]')]
        .map(item => ({ item, active: item.classList.contains('active'), current: item.getAttribute('aria-current') }));
      previous = { title: document.title, x: scrollX, y: scrollY, currentItems };
      for (const { item } of currentItems) {
        item.classList.remove('active');
        item.removeAttribute('aria-current');
      }
      if (!panel) {
        panel = document.createElement('main');
        panel.className = 'sim-library-panel edu-root';
        host.append(panel);
        render(panel);
      }
      host.classList.add('is-showing-system-library');
      panel.hidden = false;
      entry.classList.add('active');
      entry.setAttribute('aria-current', 'page');
      document.title = '仿真系统库 · WPS 教学平台';
      panel.querySelector('h1').focus({ preventScroll: true });
      scrollTo(0, 0);
    } else {
      const { title, x, y, currentItems } = previous;
      previous = null;
      host.classList.remove('is-showing-system-library');
      panel.hidden = true;
      entry.classList.remove('active');
      entry.removeAttribute('aria-current');
      for (const { item, active, current } of currentItems) {
        if (active) item.classList.add('active');
        if (current !== null) item.setAttribute('aria-current', current);
      }
      document.title = title;
      if (panel.contains(document.activeElement)) entry.focus({ preventScroll: true });
      scrollTo(x, y);
    }
  }

  menu.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a');
    if (link === entry) {
      event.preventDefault();
      if (location.hash !== hash) history.pushState(null, '', hash);
      sync();
    } else if (previous && link && link.href.split('#')[0] === location.href.split('#')[0]) {
      event.preventDefault();
      history.pushState(null, '', location.href.split('#')[0]);
      sync();
    }
  });
  window.addEventListener('popstate', sync);
  window.addEventListener('hashchange', sync);
  sync();
})();
