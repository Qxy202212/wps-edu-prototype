(function () {
  "use strict";

  const app = document.getElementById("app");
  const workspace = app.querySelector(".body");
  const studioLink = document.querySelector('#dock > a[data-tool="comate-studio"]');
  if (!studioLink) return;

  const style = document.createElement("link");
  style.rel = "stylesheet";
  style.href = "training-studio-overlay.css";
  document.head.append(style);

  const dialog = document.createElement("dialog");
  dialog.className = "studio-preview";
  dialog.id = "studioOverlay";
  dialog.setAttribute("aria-labelledby", "studioOverlayTitle");
  dialog.innerHTML = `
    <header class="studio-preview__bar">
      <div class="studio-preview__brand">
        <img src="assets/comate-icon.png" alt="">
        <h2 id="studioOverlayTitle">Comate Studio</h2>
        <span class="edu-tag edu-tag--ai">覆盖式预览</span>
      </div>
      <div class="studio-preview__actions">
        <form method="dialog"><button type="submit" class="edu-btn edu-btn--default" autofocus>返回实训</button></form>
        <a class="edu-btn edu-btn--primary" data-studio-official target="_blank" rel="noopener noreferrer">
          打开正式 Studio
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h4v4m0-4L7 9m-1-5H4a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1v-2"/></svg>
        </a>
      </div>
    </header>
    <div class="studio-preview__workspace">
      <aside class="studio-preview__rail" aria-label="项目空间">
        <h3>项目空间</h3>
        <div class="studio-preview__project">
          <span>当前实训</span>
          <strong data-studio-case></strong>
        </div>
      </aside>
      <section class="studio-preview__main" aria-labelledby="studioPreviewHeading">
        <div class="edu-card edu-card--bordered">
          <h3 id="studioPreviewHeading">在 Comate Studio 完成实训</h3>
          <p>从准备素材到导出作品，回到实训后可将导出文件添加到「我的作品」。</p>
          <p class="studio-preview__note">此处仅预览覆盖后的布局。正式 Studio 不支持在本地原型内嵌，请点击「打开正式 Studio」继续操作。</p>
        </div>
        <ol class="studio-preview__steps" aria-label="实训流程">
          <li class="edu-card edu-card--bordered"><span class="edu-tag edu-tag--ai">01</span><strong>准备素材</strong><p>从原作答页查看任务要求和参考资料。</p></li>
          <li class="edu-card edu-card--bordered"><span class="edu-tag edu-tag--ai">02</span><strong>配置智能体</strong><p>在正式 Studio 中创建和调试智能体。</p></li>
          <li class="edu-card edu-card--bordered"><span class="edu-tag edu-tag--ai">03</span><strong>导出作品</strong><p>回到原作答页，导入从 Studio 导出的文件。</p></li>
        </ol>
      </section>
    </div>`;
  const officialLink = dialog.querySelector("[data-studio-official]");
  officialLink.href = studioLink.href;
  app.append(dialog);

  let returnTo = studioLink;
  function position() {
    if (!dialog.open) return;
    const rect = workspace.getBoundingClientRect();
    dialog.style.top = `${rect.top}px`;
    dialog.style.left = `${rect.left}px`;
    dialog.style.width = `${rect.width}px`;
    dialog.style.height = `${rect.height}px`;
  }

  const observer = new ResizeObserver(position);
  dialog.addEventListener("close", () => {
    observer.disconnect();
    const target = returnTo.getClientRects().length ? returnTo : document.getElementById("sysMoreBtn");
    target.focus({ preventScroll: true });
  });
  window.addEventListener("resize", position);

  document.addEventListener("click", event => {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest?.('a[data-tool="comate-studio"], a[data-recent-system="comate-studio"]');
    if (!link || dialog.open || typeof dialog.showModal !== "function") return;
    event.preventDefault();
    returnTo = link.closest("#sysMenu") ? document.getElementById("sysMoreBtn") :
      link.closest("#recentSystems") ? document.getElementById("btnRecentSystems") : link;
    dialog.querySelector("[data-studio-case]").textContent = document.getElementById("trainTitle").textContent;
    dialog.showModal();
    position();
    observer.observe(workspace);
  });
})();
