(() => {
  const S = window.SITE, page = document.body.dataset.page, root = document.documentElement;
  window.star = (n = 7) => {
    const p = [], c = [];
    for (let i = 0; i < n * 2; i++) {
      const r = i % 2 ? 19 : 43, a = (Math.PI * i) / n - Math.PI / 2, px = (50 + r * Math.cos(a)).toFixed(1), py = (50 + r * Math.sin(a)).toFixed(1);
      p.push(px + "," + py); if (!(i % 2)) c.push(`<circle cx="${px}" cy="${py}" r="4.6"/>`);
    }
    return `<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="currentColor"><polygon points="${p.join(" ")}"/>${c.join("")}</g><circle cx="50" cy="50" r="12" fill="none" stroke="var(--star-in)" stroke-width="2.6"/></svg>`;
  };
  const L = [["index.html", "Beranda", "home"], ["handbook.html", "Handbook", "handbook"], ["seragam.html", "Seragam", "seragam"], ["barang.html", "Barang Ilegal", "barang"], ["tools.html", "Tools", "tools"]];
  document.getElementById("nav-root").outerHTML = `<header class="nav"><a class="logo" href="index.html"><i>${star()}</i><span>${S.name}</span></a>${L.map((l) => `<a class="l${l[2] === page ? " on" : ""}" href="${l[0]}">${l[1]}</a>`).join("")}<button id="theme" aria-label="Ganti tema">◐</button></header>`;
  document.getElementById("foot-root").outerHTML = `<footer class="foot"><div class="foot-in"><div><b>${S.full}</b><br>${S.domain}</div><div>${S.credit}<br>v${S.version}${S.donate ? ` · <a href="${S.donate.href}" target="_blank" rel="noopener noreferrer">Donasi ↗</a>` : ""}</div></div></footer>`;
  if (S.favicon) { const ic = document.createElement("link"); ic.rel = "icon"; ic.href = S.favicon; document.head.appendChild(ic); }
  try { const t = localStorage.getItem("lssd-theme"); if (t) root.dataset.theme = t; } catch (_) {}
  document.getElementById("theme").onclick = () => { const n = root.dataset.theme === "dark" ? "light" : "dark"; root.dataset.theme = n; try { localStorage.setItem("lssd-theme", n); } catch (_) {} };
})();
