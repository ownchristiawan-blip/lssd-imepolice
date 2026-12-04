(() => {
  const B = window.BARANG, x = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const el = document.getElementById("brg"); let cat = "Semua", q = "";
  document.title = B.title + " · LSSD";
  const color = (c) => (B.categories.find((k) => k.name === c) || {}).color || "#1b4d34";
  const ini = (n) => n.split(/\s+/).map((w) => w[0]).join("").slice(0, 3).toUpperCase();
  const icon = (i) => `<div class="brg-ic" style="--c:${x(color(i.cat))}">${i.img ? `<img src="${x(i.img)}" alt="" loading="lazy">` : ""}<b>${x(ini(i.name))}</b></div>`;
  const card = (i) => `<article class="brg">${icon(i)}<div class="brg-b"><div class="brg-h"><h3>${x(i.name)}</h3><span class="tag sm">${x(i.weight || "—")}</span></div>` +
    `<p>${x(i.desc)}</p><dl><dt>Penyitaan</dt><dd>${x(i.seize)}</dd><dt>Pasal / denda</dt><dd${i.charge ? "" : ' class="brg-empty"'}>${x(i.charge || "Belum diisi")}</dd></dl></div></article>`;
  el.innerHTML = `<h1 class="ph">${x(B.title)}</h1><p class="sub" style="margin-top:14px">${x(B.intro)}</p>` +
    (B.rules.length ? `<ul class="bullets">${B.rules.map((r) => `<li>${x(r)}</li>`).join("")}</ul>` : "") +
    `<div class="brg-q"><input type="search" placeholder="Cari barang… (mis. thermite, keycard, meth)" aria-label="Cari barang"></div>` +
    `<div class="ctl" id="brg-cat"></div><div id="brg-list"></div>`;
  const inp = el.querySelector("input"), cats = el.querySelector("#brg-cat"), out = el.querySelector("#brg-list");
  function draw() {
    const t = q.trim().toLowerCase();
    const hit = B.items.filter((i) => !t || [i.name, i.cat, i.desc].join(" ").toLowerCase().includes(t));
    cats.innerHTML = ["Semua", ...B.categories.map((k) => k.name)].map((c) => {
      const n = c === "Semua" ? hit.length : hit.filter((i) => i.cat === c).length;
      return `<button class="chip${c === cat ? " on" : ""}" data-c="${x(c)}">${x(c)} <small>${n}</small></button>`;
    }).join("");
    const groups = B.categories.filter((k) => cat === "Semua" || k.name === cat)
      .map((k) => [k, hit.filter((i) => i.cat === k.name)]).filter((g) => g[1].length);
    out.innerHTML = groups.length
      ? groups.map(([k, list]) => `<section class="brg-g"><h2 style="--c:${x(k.color)}">${x(k.name)} <small>${list.length}</small></h2><div class="brg-grid">${list.map(card).join("")}</div></section>`).join("")
      : `<p class="sub brg-none">Tidak ada barang yang cocok dengan "${x(q)}".</p>`;
    cats.querySelectorAll("[data-c]").forEach((b) => (b.onclick = () => { cat = b.dataset.c; draw(); }));
    // Ikon gagal dimuat: sembunyikan gambar, inisial tetap tampil.
    out.querySelectorAll(".brg-ic img").forEach((im) => { im.onload = () => im.parentNode.classList.add("ok"); im.onerror = () => im.remove(); if (im.complete && im.naturalWidth) im.parentNode.classList.add("ok"); });
  }
  inp.oninput = () => { q = inp.value; draw(); };
  draw();
})();
