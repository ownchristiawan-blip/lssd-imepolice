(() => {
  const U = window.SERAGAM, x = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const el = document.getElementById("uni"); let g = "male", dv = "Semua";
  document.title = U.title + " · LSSD";
  // Foto: img = foto utama (dipakai Pria, dan Wanita kalau imgFemale kosong). imgFemale = foto khusus Wanita.
  const photo = (u) => (g === "female" && u.imgFemale) || u.img || "";
  const box = (u) => {
    const src = photo(u), label = `${u.name} (${g === "female" ? "Wanita" : "Pria"})`;
    return src
      ? `<button type="button" class="uni-img has" style="--c:${x(u.color)}" data-full="${x(src)}" data-cap="${x(label)}" aria-label="Perbesar foto ${x(label)}"><img src="${x(src)}" alt="Foto ${x(label)}" loading="lazy"><span class="zoom">Perbesar</span></button>`
      : `<div class="uni-img" style="--c:${x(u.color)}">${star()}</div>`;
  };
  // Lightbox untuk lihat foto ukuran penuh.
  const lb = document.createElement("dialog"); lb.className = "lb";
  lb.innerHTML = `<figure><img alt=""><figcaption></figcaption></figure><button type="button" class="lb-x" aria-label="Tutup">×</button>`;
  document.body.appendChild(lb);
  lb.onclick = () => lb.close();
  function draw() {
    const list = U.uniforms.filter((u) => dv === "Semua" || u.division === dv);
    el.innerHTML = `<h1 class="ph">${x(U.title)}</h1><p class="sub" style="margin-top:14px">${x(U.intro)}</p>` +
      (U.rules.length ? `<ul class="bullets">${U.rules.map((r) => `<li>${x(r)}</li>`).join("")}</ul>` : "") +
      `<div class="ctl"><div class="seg" role="group" aria-label="Jenis kelamin"><button data-g="male" class="${g === "male" ? "on" : ""}">Pria</button><button data-g="female" class="${g === "female" ? "on" : ""}">Wanita</button></div>` +
      ["Semua", ...U.divisions].map((d) => `<button class="chip${d === dv ? " on" : ""}" data-d="${x(d)}">${x(d)}</button>`).join("") + `</div>` +
      `<div class="ugrid">${list.map((u) => `<article class="uni">${box(u)}<div class="uni-b"><div><h3>${x(u.name)}</h3><span class="tag">${x(u.division)} · ${x(u.ranks)}</span></div><p>${x(u.desc)}</p><div class="tbl"><table><thead><tr><th>Bagian</th><th>Item</th></tr></thead><tbody>${(u[g] || []).map((r) => `<tr><td>${x(r[0])}</td><td>${x(r[1])}</td></tr>`).join("")}</tbody></table></div>${(u.rules || []).length ? `<ul>${u.rules.map((r) => `<li>${x(r)}</li>`).join("")}</ul>` : ""}</div></article>`).join("")}</div>`;
    el.querySelectorAll("[data-g]").forEach((b) => (b.onclick = () => { g = b.dataset.g; draw(); }));
    el.querySelectorAll("[data-d]").forEach((b) => (b.onclick = () => { dv = b.dataset.d; draw(); }));
    el.querySelectorAll(".uni-img.has").forEach((b) => {
      const img = b.querySelector("img");
      // Kalau file foto tidak ketemu / link rusak: balik ke tampilan bintang + keterangan.
      img.onerror = () => { const d = document.createElement("div"); d.className = "uni-img miss"; d.style.cssText = b.style.cssText; d.innerHTML = star() + `<small>Foto tidak ditemukan: ${x(b.dataset.full)}</small>`; b.replaceWith(d); };
      b.onclick = () => { lb.querySelector("img").src = b.dataset.full; lb.querySelector("img").alt = img.alt; lb.querySelector("figcaption").textContent = b.dataset.cap; lb.showModal(); };
    });
  }
  draw();
})();
