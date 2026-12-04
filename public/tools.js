(() => {
  const T = window.TOOLS, x = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  document.title = T.title + " · LSSD";
  document.getElementById("tools").innerHTML = `<h1 class="ph">${x(T.title)}</h1><p class="sub" style="margin-top:14px">${x(T.intro)}</p><div class="tgrid">` +
    T.tools.map((t) => { const ext = /^https?:/.test(t.href); return `<article class="tool"><div><h3>${x(t.name)}</h3>${t.by ? `<span class="by">oleh ${x(t.by)}</span>` : ""}</div>${t.tag ? `<span class="tag sm">${x(t.tag)}</span>` : ""}<p>${x(t.desc)}</p><a class="btn" href="${x(t.href)}"${ext ? ' target="_blank" rel="noopener noreferrer"' : ""}>${x(t.label || "Buka")}${ext ? " ↗" : ""}</a></article>`; }).join("") + `</div>`;
})();
