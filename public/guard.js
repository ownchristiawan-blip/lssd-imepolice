// Banner error: kalau ada salah ketik di file data, muncul pesan merah beserta nama file & baris.
addEventListener("error", (ev) => {
  if (document.getElementById("err") || !document.body) return;
  const d = document.createElement("div"); d.id = "err";
  d.style.cssText = "position:fixed;left:0;right:0;bottom:0;z-index:99;background:#7f1d1d;color:#fff;padding:10px 16px;font:14px monospace";
  d.textContent = "Ada kesalahan: " + ev.message + " — file " + (ev.filename || "").split("/").pop() + ", baris " + ev.lineno + ". Cek koma, tanda kutip, dan kurung di sekitar baris itu.";
  document.body.appendChild(d);
});
