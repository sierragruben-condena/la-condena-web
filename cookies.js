/* LA CONDENÁ · aviso de cookies y Google Analytics 4 con Consent Mode v2.
   Google Analytics no se carga hasta que la persona acepta las cookies analíticas.
   Rechazar es igual de fácil que aceptar, y la elección se puede cambiar desde
   «Configurar cookies» en el pie de cada página. */
(function () {
  "use strict";
  var GA_ID = "G-MBKDJ79Z0C";
  var CLAVE = "lc-cookies";
  var VERSION = 1;
  var VIGENCIA = 365 * 24 * 3600 * 1000; // se vuelve a preguntar al cabo de un año

  /* Consent Mode v2: todo denegado por defecto, antes de cualquier etiqueta de Google */
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;
  gtag("consent", "default", {
    ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied",
    analytics_storage: "denied", functionality_storage: "granted", security_storage: "granted",
    wait_for_update: 500
  });

  function leer() {
    try {
      var v = JSON.parse(localStorage.getItem(CLAVE));
      if (!v || v.v !== VERSION || Date.now() - v.fecha > VIGENCIA) return null;
      return v;
    } catch (e) { return null; }
  }
  function guardar(analiticas) {
    try { localStorage.setItem(CLAVE, JSON.stringify({ v: VERSION, analiticas: !!analiticas, fecha: Date.now() })); } catch (e) {}
  }

  var gaCargado = false;
  function activarGA() {
    gtag("consent", "update", { analytics_storage: "granted" });
    if (gaCargado) return;
    gaCargado = true;
    gtag("js", new Date());
    gtag("config", GA_ID);
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(s);
  }
  function borrarCookiesGA() {
    var dominios = ["", location.hostname, "." + location.hostname.replace(/^www\./, "")];
    document.cookie.split(";").forEach(function (c) {
      var n = c.split("=")[0].trim();
      if (n === "_ga" || n.indexOf("_ga_") === 0 || n === "_gid" || n === "_gat") {
        dominios.forEach(function (d) {
          document.cookie = n + "=; Max-Age=0; path=/" + (d ? "; domain=" + d : "");
        });
      }
    });
  }
  function aplicar(analiticas, cambio) {
    guardar(analiticas);
    if (analiticas) activarGA();
    else {
      gtag("consent", "update", { analytics_storage: "denied" });
      borrarCookiesGA();
      // si GA ya estaba cargado en esta visita, recargamos para que deje de medir del todo
      if (cambio && gaCargado) location.reload();
    }
  }

  var css =
    ".lc-ck,.lc-ck *{box-sizing:border-box}" +
    ".lc-ck{position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:90;max-width:560px;margin:0 auto;padding:20px 20px 18px;border-radius:22px;background:#111;color:#F8F9F1;box-shadow:0 0 0 2px #EFFF5B,0 24px 60px rgba(0,0,0,.45);font:15px/1.5 Archivo,system-ui,sans-serif;animation:lcSube .35s ease-out}" +
    "@keyframes lcSube{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}" +
    "@media(prefers-reduced-motion:reduce){.lc-ck{animation:none}}" +
    ".lc-ck h2{margin:0 0 6px;font:400 26px/1.05 'Instrument Serif',Georgia,serif;color:#EFFF5B}" +
    ".lc-ck h2::before{display:none}" +
    ".lc-ck p{margin:0 0 14px;color:#d9d9cf}" +
    ".lc-ck a{color:#EFFF5B;font-weight:600;background:none}" +
    ".lc-bts{display:flex;flex-wrap:wrap;gap:8px}" +
    ".lc-b{flex:1 1 130px;min-height:48px;padding:0 18px;border-radius:999px;border:0;font:800 15px Archivo,system-ui,sans-serif;cursor:pointer}" +
    ".lc-b.si,.lc-b.no{background:#EFFF5B;color:#111}" +
    ".lc-b.cf{flex-basis:100%;background:transparent;color:#F8F9F1;box-shadow:inset 0 0 0 2px #6b6b63}" +
    ".lc-b:hover{filter:brightness(.94)}.lc-b.cf:hover{box-shadow:inset 0 0 0 2px #F8F9F1}" +
    ".lc-b:focus-visible,.lc-x:focus-visible,.lc-op input:focus-visible{outline:3px solid #EFFF5B;outline-offset:3px}" +
    ".lc-fondo{position:fixed;inset:0;z-index:95;display:flex;align-items:flex-end;justify-content:center;padding:12px;background:rgba(0,0,0,.6)}" +
    "@media(min-width:640px){.lc-fondo{align-items:center}}" +
    ".lc-pn{position:relative;width:100%;max-width:520px;max-height:calc(100vh - 24px);overflow:auto;padding:26px 22px 22px;border-radius:22px;background:#F8F9F1;color:#2b2b25;font:15px/1.5 Archivo,system-ui,sans-serif}" +
    ".lc-pn .et{display:inline-block;margin:0 0 10px;padding:5px 11px;border-radius:999px;background:#111;color:#EFFF5B;font:800 11px Archivo,sans-serif;letter-spacing:.04em}" +
    ".lc-pn h2{margin:0 0 8px;font:400 32px/1 'Instrument Serif',Georgia,serif;color:#111}" +
    ".lc-pn h2::before{display:none}" +
    ".lc-pn p{margin:0 0 14px}" +
    ".lc-pn a{color:#111;font-weight:600}" +
    ".lc-x{position:absolute;top:10px;right:10px;width:44px;height:44px;border:0;border-radius:50%;background:transparent;color:#111;font:400 30px/1 Archivo,sans-serif;cursor:pointer}" +
    ".lc-op{display:flex;align-items:center;justify-content:space-between;gap:14px;margin:0 0 10px;padding:14px 16px;border-radius:16px;background:#fff;box-shadow:inset 0 0 0 1px #e4e3d6;cursor:pointer}" +
    ".lc-op b{display:block;color:#111}.lc-op small{display:block;color:#6b6b63;font-size:13px;line-height:1.4}" +
    ".lc-op .fija{flex:none;font:800 12px Archivo,sans-serif;color:#6b6b63}" +
    ".lc-op input{flex:none;appearance:none;-webkit-appearance:none;position:relative;width:52px;height:30px;margin:0;border-radius:999px;background:#cfcfc4;cursor:pointer;transition:background .2s}" +
    ".lc-op input::after{content:'';position:absolute;top:3px;left:3px;width:24px;height:24px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.3);transition:transform .2s}" +
    ".lc-op input:checked{background:#111}.lc-op input:checked::after{transform:translateX(22px);background:#EFFF5B}" +
    ".lc-pn .lc-bts{margin-top:16px}" +
    ".lc-pn .lc-b.si{background:#111;color:#EFFF5B}.lc-pn .lc-b.no{background:#EFFF5B;color:#111;box-shadow:inset 0 0 0 2px #111}" +
    ".lc-pn .lc-b.gd{flex-basis:100%;background:transparent;color:#111;box-shadow:inset 0 0 0 2px #111}" +
    "body.lc-hay-cart .lc-ck{bottom:calc(86px + env(safe-area-inset-bottom))}" +
    "@media(min-width:900px){.lc-ck,body.lc-hay-cart .lc-ck{left:24px;right:auto;bottom:24px;max-width:430px;margin:0}}";

  var banner, fondo, ultimoFoco;

  function el(html) { var d = document.createElement("div"); d.innerHTML = html; return d.firstElementChild; }

  function mostrarBanner() {
    if (banner) return;
    banner = el(
      '<section class="lc-ck" role="region" aria-label="Aviso de cookies">' +
      '<h2>¿Nos dejas contar visitas?</h2>' +
      '<p>Usamos cookies propias necesarias para que la web funcione y, solo si nos dejas, cookies de análisis de Google Analytics para saber cuánta gente nos visita y qué mira. No usamos cookies de publicidad. Más información en la <a href="cookies.html">política de cookies</a>.</p>' +
      '<div class="lc-bts">' +
      '<button type="button" class="lc-b no" data-lc="rechazar">Rechazar</button>' +
      '<button type="button" class="lc-b si" data-lc="aceptar">Aceptar</button>' +
      '<button type="button" class="lc-b cf" data-lc="configurar">Configurar</button>' +
      '</div></section>');
    document.body.appendChild(banner);
    if (document.getElementById("cart")) document.body.classList.add("lc-hay-cart");
  }
  function cerrarBanner() { if (banner) { banner.remove(); banner = null; } }

  function abrirPanel() {
    cerrarPanel();
    ultimoFoco = document.activeElement;
    var actual = leer();
    fondo = el(
      '<div class="lc-fondo"><div class="lc-pn" role="dialog" aria-modal="true" aria-labelledby="lc-t">' +
      '<button type="button" class="lc-x" data-lc="cerrar" aria-label="Cerrar">×</button>' +
      '<p class="et">PREFERENCIAS</p><h2 id="lc-t">Configura tus cookies</h2>' +
      '<p>Elige qué cookies aceptas. Puedes cambiarlo cuando quieras desde «Configurar cookies», al pie de la web.</p>' +
      '<div class="lc-op"><span><b>Técnicas</b><small>Necesarias para que la web y el formulario de pedido funcionen. No se pueden desactivar.</small></span><span class="fija">Siempre activas</span></div>' +
      '<label class="lc-op"><span><b>Análisis</b><small>Google Analytics 4: cuenta visitas, páginas vistas y de dónde llegas, de forma agregada.</small></span><input type="checkbox" id="lc-an" role="switch"' + (actual && actual.analiticas ? " checked" : "") + '></label>' +
      '<p style="font-size:13px;color:#6b6b63;margin:6px 0 0">Detalle de cada cookie en la <a href="cookies.html">política de cookies</a>.</p>' +
      '<div class="lc-bts">' +
      '<button type="button" class="lc-b no" data-lc="rechazar">Rechazar todas</button>' +
      '<button type="button" class="lc-b si" data-lc="aceptar">Aceptar todas</button>' +
      '<button type="button" class="lc-b gd" data-lc="guardar">Guardar mi elección</button>' +
      '</div></div></div>');
    document.body.appendChild(fondo);
    fondo.addEventListener("click", function (e) { if (e.target === fondo) cerrarPanel(true); });
    fondo.querySelector(".lc-x").focus();
  }
  function cerrarPanel(devolverFoco) {
    if (!fondo) return;
    fondo.remove(); fondo = null;
    if (devolverFoco && ultimoFoco && ultimoFoco.focus) ultimoFoco.focus();
  }

  function decidir(analiticas) {
    var antes = leer();
    cerrarBanner(); cerrarPanel(true);
    aplicar(analiticas, !!(antes && antes.analiticas && !analiticas));
  }

  function iniciar() {
    var st = document.createElement("style");
    st.textContent = css;
    document.head.appendChild(st);

    var c = leer();
    if (!c) mostrarBanner();
    else if (c.analiticas) activarGA();

    document.addEventListener("click", function (e) {
      var t = e.target.closest ? e.target.closest("[data-lc],[data-cookies]") : null;
      if (!t) return;
      if (t.hasAttribute("data-cookies")) { e.preventDefault(); abrirPanel(); return; }
      var a = t.getAttribute("data-lc");
      if (a === "aceptar") decidir(true);
      else if (a === "rechazar") decidir(false);
      else if (a === "configurar") abrirPanel();
      else if (a === "guardar") decidir(document.getElementById("lc-an").checked);
      else if (a === "cerrar") cerrarPanel(true);
    });
    document.addEventListener("keydown", function (e) {
      if (!fondo) return;
      if (e.key === "Escape") { cerrarPanel(true); return; }
      if (e.key === "Tab") { // mantiene el foco dentro del panel
        var f = fondo.querySelectorAll("button,input,a[href]");
        var pri = f[0], ult = f[f.length - 1];
        if (e.shiftKey && document.activeElement === pri) { e.preventDefault(); ult.focus(); }
        else if (!e.shiftKey && document.activeElement === ult) { e.preventDefault(); pri.focus(); }
      }
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();
