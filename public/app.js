(() => {
  const D = window.POCKETBOOK, S = D.sections, $ = (s) => document.querySelector(s);
  const e = (t, c, h) => { const n = document.createElement(t); if (c) n.className = c; if (h != null) n.innerHTML = h; return n; };
  const x = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const T = [["#3b82f6", "Sheriff|Undersheriff|Assistant Sheriff"], ["#22c55e", "Division Chief|Area Commander|Captain"], ["#ef4444", "Lieutenant|Sergeant"], ["#9ca3af", "Academy Recruit"]];
  const rc = (r) => (T.find((t) => t[1].split("|").includes(r)) || ["#eab308"])[0];
  const h4 = (b) => (b.title ? `<h4>${x(b.title)}</h4>` : "");
  const li = (a) => a.map((i) => `<li>${x(i)}</li>`).join("");
  const card = (k) => (b) => e("div", `card ${k}`, h4(b) + `<p>${x(b.text)}</p>`);

  const R = {
    intro: (b) => e("p", "intro", x(b.text)),
    callout: (b) => e("p", "callout", x(b.text)),
    note: card("note"), example: card("example"),
    quote: (b) => e("blockquote", "quote", h4(b) + `<p>“${x(b.text)}”</p>`),
    ranks: (b) => e("ol", "ranks", b.items.map((r, i) => `<li style="--c:${rc(r)};--w:${100 - i * 3}%"><span>${i + 1}</span>${x(r)}</li>`).join("")),
    legend: (b) => e("div", "legend", h4(b) + b.items.map((i) => `<p><i style="background:${x(i.color)}"></i><span><b>${x(i.label)}</b> — ${x(i.desc)}</span></p>`).join("")),
    tree: (b) => e("div", "tree", b.items.map((n) => `<section><h4>${x(n.name)}</h4><ul>${li(n.children)}</ul></section>`).join("")),
    table: (b) => e("div", "tbl", `<table><thead><tr>${b.head.map((h) => `<th>${x(h)}</th>`).join("")}</tr></thead><tbody>${b.rows.map((r) => `<tr>${r.map((c) => `<td>${x(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>`),
    deflist: (b) => e("div", "defs", h4(b) + b.items.map((i) => `<p${i.color ? ` style="--c:${x(i.color)}"` : ""}><b>${x(i.term)}</b><span>${x(i.desc)}</span></p>`).join("")),
    steps: (b) => e("div", "steps", h4(b) + `<ol>${li(b.items)}</ol>`),
    bullets: (b) => e("ul", "bullets", li(b.items)),
    radio: (b) => e("div", "radio", h4(b) + `<code>${x(b.format)}</code><p><em>EN</em>${x(b.example_en)}</p><p><em>ID</em>${x(b.example_id)}</p>`),
    weapons: (b) => e("div", "weapons" + (b.variant === "illegal" ? " illegal" : ""), b.classes.map((c) => `<section><h4>${x(c.name)}</h4><ol>${li(c.items)}</ol></section>`).join("")),
    penal: (b) => e("div", "penal", h4(b) + `<b>${x(b.main)}</b><ul>${li(b.charges)}</ul>`),
    // Diagram alur: start → step / decision (Ya/Tidak) → end. Cabang dengan end: true = alur berhenti di cabang itu.
    flow: (b) => e("div", "flow", h4(b) + b.items.map((n) => {
      if (n.kind !== "decision") return `<div class="fl-n fl-${x(n.kind || "step")}">${x(n.text)}</div>`;
      const br = (k, lbl) => { const o = n[k] || {}; return `<div class="fl-br fl-${k}"><b>${lbl}</b><p>${x(o.text || "")}</p><small>${o.end ? "■ Alur selesai di sini" : "↓ Lanjut"}</small></div>`; };
      return `<div class="fl-n fl-q"><span>?</span>${x(n.text)}</div><div class="fl-brs">${br("yes", "Ya")}${br("no", "Tidak")}</div>`;
    }).join("")),
    _: (b) => e("p", "todo", `Blok "${x(b.type)}" belum didukung di UI ini.`)
  };

  const nav = $("#nav"), main = $("#page"), side = $("#side"), ov = $("#ov"), q = $("#q"), hits = $("#hits");
  const groups = [...new Set(S.map((s) => s.group))];
  nav.innerHTML = groups.map((g) => `<div class="ng"><div class="ng-t">${x(g)}</div>${S.filter((s) => s.group === g).map((s) => `<a class="nl" href="#${s.id}" data-id="${s.id}">${x(s.title)}</a>`).join("")}</div>`).join("");
  const shut = () => { side.classList.remove("open"); ov.classList.remove("show"); };

  function route() {
    const i = Math.max(0, S.findIndex((s) => s.id === location.hash.slice(1))), s = S[i], p = S[i - 1], n = S[i + 1];
    main.innerHTML = ""; main.appendChild(e("h1", null, x(s.title)));
    s.blocks.forEach((b) => main.appendChild((R[b.type] || R._)(b)));
    main.appendChild(e("div", "turn", (p ? `<a href="#${p.id}"><small>← Sebelumnya</small><strong>${x(p.title)}</strong></a>` : "<span></span>") + (n ? `<a href="#${n.id}"><small>Berikutnya →</small><strong>${x(n.title)}</strong></a>` : "")));
    const OH = window.SITE && window.SITE.originalHandbook;
    if (OH) main.appendChild(e("div", "srcbar", `<span>${x(OH.note)}</span><a class="btn" href="${x(OH.href)}" target="_blank" rel="noopener noreferrer">${x(OH.label)} ↗</a>`));
    nav.querySelectorAll(".nl").forEach((a) => a.classList.toggle("on", a.dataset.id === s.id));
    document.title = s.title + " · Handbook LSSD"; hits.hidden = true; q.value = ""; shut(); scrollTo(0, 0);
  }
  addEventListener("hashchange", route); route();
  $("#menu").onclick = () => { side.classList.toggle("open"); ov.classList.toggle("show"); }; ov.onclick = shut;

  const idx = S.map((s) => JSON.stringify(s).toLowerCase());
  q.addEventListener("input", () => {
    const t = q.value.trim().toLowerCase(); hits.hidden = !t; if (!t) return;
    const r = S.map((s, i) => ({ i, sc: (s.title.toLowerCase().includes(t) ? 2 : 0) + (idx[i].includes(t) ? 1 : 0) })).filter((o) => o.sc).sort((a, b) => b.sc - a.sc).slice(0, 8);
    hits.innerHTML = r.length ? r.map((o) => `<li><a href="#${S[o.i].id}"><b>${x(S[o.i].title)}</b><span>${x(S[o.i].group)}</span></a></li>`).join("") : `<li class="none">Tidak ada hasil untuk “${x(t)}”</li>`;
  });
  addEventListener("keydown", (ev) => {
    const typing = document.activeElement === q;
    if (ev.key === "/" && !typing) { ev.preventDefault(); if (innerWidth <= 900) side.classList.add("open"); q.focus(); }
    else if (ev.key === "Escape" && typing) { q.value = ""; hits.hidden = true; q.blur(); }
    else if (ev.key === "Enter" && typing) { const a = hits.querySelector("a"); if (a) a.click(); }
  });
})();
