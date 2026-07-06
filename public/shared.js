/* Utilidades compartilhadas — ConverteTudo */
"use strict";

function setupDropzone(dz, input, onFiles){
  dz.addEventListener("click", () => input.click());
  dz.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); input.click(); }
  });
  input.addEventListener("change", () => { onFiles([...input.files]); input.value = ""; });
  ["dragover","dragenter"].forEach(ev =>
    dz.addEventListener(ev, e => { e.preventDefault(); dz.classList.add("dragover"); }));
  ["dragleave","drop"].forEach(ev =>
    dz.addEventListener(ev, e => { e.preventDefault(); dz.classList.remove("dragover"); }));
  dz.addEventListener("drop", e => onFiles([...e.dataTransfer.files]));
}

function fmtSize(b){
  if (b >= 1048576) return (b/1048576).toFixed(1) + " MB";
  if (b >= 1024) return Math.round(b/1024) + " KB";
  return b + " B";
}

function createCard(container, filename){
  const el = document.createElement("div");
  el.className = "file-card";
  el.innerHTML = '<div class="spinner" aria-hidden="true"></div>' +
    '<div class="file-info"><div class="name"></div><div class="meta">Preparando…</div></div>';
  el.querySelector(".name").textContent = filename;
  const meta = el.querySelector(".meta");
  container.appendChild(el);
  return {
    el,
    setStatus(t){ meta.textContent = t; },
    done(url, name, sIn, sOut, thumbUrl){
      const sp = el.querySelector(".spinner"); if (sp) sp.remove();
      if (thumbUrl){
        const im = document.createElement("img"); im.src = thumbUrl; im.alt = ""; el.prepend(im);
      }
      const pct = sIn > 0 ? Math.round((1 - sOut/sIn) * 100) : 0;
      meta.innerHTML = fmtSize(sIn) + " → " + fmtSize(sOut) +
        (pct > 0 ? ' <span class="saved">(-' + pct + '%)</span>' : "");
      const a = document.createElement("a");
      a.className = "btn btn-download"; a.textContent = "Baixar";
      a.href = url; a.download = name; el.appendChild(a);
    },
    fail(msg){
      const sp = el.querySelector(".spinner"); if (sp) sp.remove();
      meta.className = "meta error-msg"; meta.textContent = msg;
    }
  };
}

/* Carrega um script externo uma única vez */
const _libCache = {};
function loadLib(src){
  if (!_libCache[src]){
    _libCache[src] = new Promise((res, rej) => {
      const s = document.createElement("script");
      s.src = src;
      s.onload = () => res();
      s.onerror = () => { delete _libCache[src]; rej(new Error("Falha ao carregar componente. Verifique sua conexão.")); };
      document.head.appendChild(s);
    });
  }
  return _libCache[src];
}

function isHeic(file){
  return /\.hei[cf]$/i.test(file.name) || /hei[cf]/i.test(file.type);
}

/* Lê um File/Blob de imagem (decodificando HEIC se preciso) e devolve HTMLImageElement */
async function loadImage(file, statusCb){
  let blob = file;
  if (isHeic(file)){
    if (statusCb) statusCb("Decodificando HEIC…");
    await loadLib("https://cdnjs.cloudflare.com/ajax/libs/heic2any/0.0.4/heic2any.min.js");
    const out = await heic2any({ blob: file, toType: "image/png" });
    blob = Array.isArray(out) ? out[0] : out;
  }
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("O navegador não conseguiu ler esta imagem.")); };
    img.src = url;
  });
}

/* Desenha imagem em canvas com fundo branco e devolve Blob JPG */
function canvasToJpg(img, quality, maxW, maxH){
  let w = img.naturalWidth, h = img.naturalHeight;
  if (maxW && w > maxW){ h = Math.round(h * maxW / w); w = maxW; }
  if (maxH && h > maxH){ w = Math.round(w * maxH / h); h = maxH; }
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#FFF"; ctx.fillRect(0, 0, w, h);
  ctx.drawImage(img, 0, 0, w, h);
  return new Promise((res, rej) =>
    c.toBlob(b => b ? res(b) : rej(new Error("Falha ao gerar o JPG.")), "image/jpeg", quality));
}
