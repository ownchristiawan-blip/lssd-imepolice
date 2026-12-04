(() => {
  const S = window.SITE, H = S.home, A = S.author || {}, Dn = S.donate;
  const x = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ext = (h) => (/^https?:/.test(h) ? ' target="_blank" rel="noopener noreferrer"' : "");
  const sec = (t, sub, body) => `<section><h2>${x(t)}</h2>${sub ? `<p class="sub">${x(sub)}</p>` : ""}${body}</section>`;
  document.title = S.name + " — " + S.full;

  // Pengumuman: operasi aktif / pinned selalu di atas, sisanya sesuai urutan di site.js
  const news = H.news.map((n, i) => ({ n, i, pin: n.type === "operasi" || !!n.pinned })).sort((a, b) => b.pin - a.pin || a.i - b.i);
  const newsHtml = news.map(({ n, pin }) => `<article class="nitem${pin ? " pin" : ""}"><div class="nmeta">${pin ? `<span class="pinb">Disematkan${n.tag ? " · " + x(n.tag) : ""}</span>` : ""}<time>${n.type === "operasi" ? "Efektif " : ""}${x(n.date)}</time></div><h3>${x(n.title)}</h3><p>${x(n.text)}</p>${n.cta ? `<a class="btn" href="${x(n.cta.href)}"${ext(n.cta.href)}>${x(n.cta.label)}</a>` : ""}</article>`).join("");

  // Kartu pembuat
  const c = A.contact || {};
  const meta = [A.rank, A.badge ? "Badge #" + A.badge : "", A.office, A.division].filter(Boolean).map(x).join(" · ");
  const authorHtml = A.name ? sec("Tentang pembuat", "", `<div class="officer"><i>${star()}</i><div><h3>${x(A.name)}</h3><p class="meta">${meta}</p><p>${x(A.bio)}</p><p class="sub" style="margin:8px 0 0">${x(A.since)}</p>
    ${c.discordName || c.forumPmUrl ? `<h4 class="hub">Hubungi saya</h4>` : ""}<div class="chips">${c.discordName ? `<button class="chip" data-copy="${x(c.discordName)}">Salin Discord: ${x(c.discordName)}</button>` : ""}${c.discordUrl ? `<a class="chip" href="${x(c.discordUrl)}"${ext(c.discordUrl)}>Profil Discord ↗</a>` : ""}${c.forumPmUrl ? `<a class="chip" href="${x(c.forumPmUrl)}"${ext(c.forumPmUrl)}>PM via Forum ↗</a>` : ""}${(A.links || []).map((l) => `<a class="chip" href="${x(l.href)}"${ext(l.href)}>${x(l.label)}</a>`).join("")}</div></div></div>`) : "";

  // Donasi
  const donors = Dn && Dn.donors && Dn.donors.length ? `<div class="donors"><span class="dl">Top donatur</span>${Dn.donors.map((d, i) => `<span class="dn"><i>${i + 1}</i>${x(d.name)}<em>Rp ${Number(d.amount).toLocaleString("id-ID")}</em></span>`).join("")}</div>` : "";
  const donateHtml = Dn ? sec(Dn.title, "", `<div class="donate"><div><p>${x(Dn.text)}</p>${donors}</div><a class="btn" href="${x(Dn.href)}"${ext(Dn.href)}>${x(Dn.label)} ↗</a></div>`) : "";

  document.getElementById("home").innerHTML =
    `<section class="hero"><div class="hero-in"><h1 class="hero-t">${x(H.headline)}</h1><p>${x(H.welcome)}</p>${H.cta.map((b) => `<a class="btn${b.pri ? " pri" : ""}" href="${x(b.href)}">${x(b.label)}</a>`).join("")}</div><div class="hero-star">${star()}</div></section>
    <div class="pg">` +
    (H.news.length ? sec(H.newsTitle, "", `<div class="nlist">${newsHtml}</div>`) : "") +
    sec(H.cardsTitle, H.cardsSub, `<div class="cards">${H.cards.map((k) => `<a class="big" href="${x(k.href)}"><b>${x(k.title)}</b><span>${x(k.desc)}</span></a>`).join("")}</div>`) +
    sec(H.pathTitle, H.pathSub, `<ol class="path">${H.path.map((s) => `<li><a href="${x(s.href)}">${x(s.t)}</a><p>${x(s.d)}</p></li>`).join("")}</ol>`) +
    sec(H.quickTitle, "", `<div class="chips">${H.quick.map((k) => `<a class="chip" href="${x(k.href)}">${x(k.label)}</a>`).join("")}</div>`) +
    sec(H.tipsTitle, "", `<ul class="bullets">${H.tips.map((t) => `<li>${x(t)}</li>`).join("")}</ul>`) +
    authorHtml + donateHtml +
    sec(H.faqTitle, "", H.faq.map((f) => `<details><summary>${x(f.q)}</summary><p>${x(f.a)}</p></details>`).join("")) +
    `<section><div class="band"><p>${x(H.closing.text)}</p><a class="btn pri" href="${x(H.closing.href)}">${x(H.closing.label)}</a></div></section></div>`;

  document.querySelectorAll("[data-copy]").forEach((b) => (b.onclick = () => {
    const t = b.dataset.copy, o = b.textContent, done = () => { b.textContent = "Tersalin ✓"; setTimeout(() => (b.textContent = o), 1400); };
    try { navigator.clipboard.writeText(t).then(done, () => (b.textContent = t)); } catch (_) { b.textContent = t; }
  }));
})();
