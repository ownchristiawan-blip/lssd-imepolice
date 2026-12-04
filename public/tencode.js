(() => {
  const D = window.POCKETBOOK, el = document.getElementById("kamus");
  const x = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = (s) => String(s).toLowerCase().replace(/[^a-z0-9]/g, "");
  const sec = (id) => D.sections.find((s) => s.id === id);
  const blk = (id, t) => ((sec(id) || { blocks: [] }).blocks.find((b) => b.type === t) || {});
  // Sumber data: halaman handbook (ubah di data.js, kamus ikut berubah)
  const SETS = [
    { key: "ten", label: "Ten Code", rows: blk("ten-codes", "table").rows || [] },
    { key: "resp", label: "Response Code", rows: (blk("response-code", "deflist").items || []).map((i) => [i.term, i.desc]) },
    { key: "abbr", label: "Singkatan Radio", rows: blk("radio-abbr", "table").rows || [] }
  ];
  let cur = 0, q = "";
  document.title = "Kamus Ten Code · LSSD";
  el.innerHTML = `<h1 class="ph">Kamus Ten Code</h1><p class="sub" style="margin-top:14px">Ketik kode atau artinya. Contoh: <b>10-4</b>, <b>backup</b>, <b>pursuit</b>. Klik baris untuk menyalin kodenya.</p>
    <div class="kq"><input id="kq" type="search" placeholder="Cari kode atau arti…  ( / )" autocomplete="off" autofocus></div>
    <div class="ctl" id="ktabs"></div><p class="kcount" id="kc"></p><div class="klist" id="kl"></div>`;
  const input = document.getElementById("kq"), tabs = document.getElementById("ktabs"), list = document.getElementById("kl"), count = document.getElementById("kc");
  function match(set) {
    const t = q.trim().toLowerCase(), n = norm(t);
    if (!t) return set.rows;
    const rows = set.rows.filter((r) => (r[0] + " " + r[1]).toLowerCase().includes(t) || (n && norm(r[0] + r[1]).includes(n)));
    const rank = (r) => (norm(r[0]) === n ? 0 : norm(r[0]).startsWith(n) ? 1 : 2);
    return rows.sort((a, b) => rank(a) - rank(b));
  }
  function draw() {
    const set = SETS[cur], rows = match(set);
    tabs.innerHTML = SETS.map((s, i) => `<button class="chip${i === cur ? " on" : ""}" data-i="${i}">${x(s.label)}${q.trim() ? " (" + match(s).length + ")" : ""}</button>`).join("");
    count.textContent = rows.length + " dari " + set.rows.length + " entri";
    list.innerHTML = rows.length ? rows.map((r) => `<button class="krow" data-c="${x(r[0])}" title="Klik untuk menyalin kode"><b>${x(r[0])}</b><span>${x(r[1])}</span></button>`).join("") : `<p class="knone">Tidak ada hasil untuk “${x(q)}”. Coba kata lain atau pindah tab.</p>`;
    tabs.querySelectorAll("[data-i]").forEach((b) => (b.onclick = () => { cur = +b.dataset.i; draw(); }));
    list.querySelectorAll(".krow").forEach((b) => (b.onclick = () => { try { navigator.clipboard.writeText(b.dataset.c); } catch (_) {} b.classList.add("ok"); setTimeout(() => b.classList.remove("ok"), 700); }));
  }
  input.addEventListener("input", () => { q = input.value; draw(); });
  addEventListener("keydown", (e) => {
    if (e.key === "/" && document.activeElement !== input) { e.preventDefault(); input.focus(); }
    else if (e.key === "Escape") { input.value = ""; q = ""; draw(); input.blur(); }
  });
  draw();
})();
