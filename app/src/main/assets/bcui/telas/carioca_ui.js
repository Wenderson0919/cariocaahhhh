(function() {
  "use strict";

  var STYLE_ID = "carioca-ui-style";
  var ROOT_ID = "carioca-ui-root";
  var cuiBusy = false;
  var clockTimer = null;

  function injectStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var s = document.createElement("style");
    s.id = STYLE_ID;
    s.textContent = [
      "#carioca-ui-root{position:fixed;inset:0;z-index:99999;display:none;align-items:center;justify-content:center;background:radial-gradient(70% 70% at 50% 45%,rgba(6,24,18,.68),rgba(2,5,10,.88));backdrop-filter:blur(9px);font-family:'Segoe UI',Roboto,Arial,sans-serif;color:#f8fafc;user-select:none;-webkit-tap-highlight-color:transparent;padding:12px;box-sizing:border-box}",
      "#carioca-ui-root.open{display:flex;animation:cuiFade .18s ease}",
      "@keyframes cuiFade{from{opacity:0;transform:scale(.965)}to{opacity:1;transform:scale(1)}}",
      /* TABLET FRAME */
      ".cui-tablet{position:relative;width:min(95vw,860px);max-height:92vh;padding:12px 18px 12px 22px;border-radius:28px;background:linear-gradient(145deg,#1e293b,#0b111d 55%,#111827);border:2px solid rgba(148,163,184,.28);box-shadow:0 28px 70px rgba(0,0,0,.85),inset 0 1px 1px rgba(255,255,255,.18),0 0 40px rgba(0,230,118,.12);display:flex;flex-direction:column}",
      ".cui-tablet-cam{position:absolute;left:7px;top:50%;transform:translateY(-50%);width:7px;height:7px;border-radius:50%;background:#0f172a;border:1.5px solid #334155;box-shadow:inset 0 0 3px #38bdf8}",
      ".cui-tablet-screen{flex:1;min-height:0;display:flex;flex-direction:column;border-radius:18px;overflow:hidden;background:radial-gradient(120% 90% at 15% 0%,rgba(0,230,118,.16),transparent 55%),radial-gradient(100% 80% at 90% 100%,rgba(255,202,40,.13),transparent 55%),linear-gradient(160deg,#0b1220,#070b13);border:1px solid rgba(255,255,255,.1)}",
      ".cui-tbar{display:flex;align-items:center;justify-content:space-between;padding:7px 14px;background:rgba(0,0,0,.38);border-bottom:1px solid rgba(255,255,255,.07);font-size:11px;font-weight:800;color:#cbd5e1}",
      ".cui-tbar-l,.cui-tbar-r{display:flex;align-items:center;gap:8px}",
      ".cui-pill-br{display:inline-flex;align-items:center;gap:5px;padding:2px 9px;border-radius:99px;background:rgba(0,230,118,.16);border:1px solid rgba(0,230,118,.38);color:#4ade80;font-size:10.5px;font-weight:900;letter-spacing:.4px}",
      ".cui-bat{display:inline-flex;align-items:center;gap:3px;color:#4ade80}",
      ".cui-bat-box{width:18px;height:9px;border:1.5px solid #4ade80;border-radius:2px;padding:1px;display:inline-flex}",
      ".cui-bat-box i{display:block;width:100%;height:100%;background:#4ade80;border-radius:1px}",
      ".cui-tbody{padding:14px 16px;display:flex;flex-direction:column;gap:14px;overflow-y:auto;flex:1}",
      ".cui-tprof{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;padding:10px 14px;border-radius:14px;background:rgba(255,255,255,.045);border:1px solid rgba(255,255,255,.09)}",
      ".cui-prof-l{display:flex;align-items:center;gap:10px}",
      ".cui-avatar{width:40px;height:40px;border-radius:12px;background:linear-gradient(135deg,#00e676,#0d9488);display:flex;align-items:center;justify-content:center;font-weight:900;font-size:17px;color:#03140b;box-shadow:0 0 16px rgba(0,230,118,.38)}",
      ".cui-pname{font-size:14px;font-weight:900;color:#fff}",
      ".cui-pmeta{font-size:11px;color:#94a3b8;font-weight:700}",
      ".cui-money{font-size:13.5px;font-weight:900;color:#4ade80;background:rgba(34,197,94,.12);border:1px solid rgba(34,197,94,.35);padding:6px 12px;border-radius:10px}",
      ".cui-apps{display:grid;grid-template-columns:repeat(5,1fr);gap:12px}",
      "@media(max-width:680px){.cui-apps{grid-template-columns:repeat(3,1fr)}}",
      ".cui-app{display:flex;flex-direction:column;align-items:center;gap:7px;padding:14px 8px;border-radius:16px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.09);cursor:pointer;transition:transform .12s ease,border-color .15s ease,background .15s ease;text-align:center}",
      ".cui-app:active{transform:scale(.94)}",
      ".cui-app-ico{width:54px;height:54px;border-radius:16px;display:flex;align-items:center;justify-content:center;box-shadow:0 10px 22px rgba(0,0,0,.45)}",
      ".cui-app-ico svg{width:28px;height:28px}",
      ".cui-app-ico.inv{background:linear-gradient(135deg,#10b981,#047857)}",
      ".cui-app-ico.shop{background:linear-gradient(135deg,#f59e0b,#b45309)}",
      ".cui-app-ico.sup{background:linear-gradient(135deg,#0ea5e9,#0369a1)}",
      ".cui-app-ico.promo{background:linear-gradient(135deg,#a855f7,#6d28d9)}",
      ".cui-app-ico.cfg{background:linear-gradient(135deg,#ef4444,#b91c1c)}",
      ".cui-app-name{font-size:12px;font-weight:900;color:#fff;letter-spacing:.2px}",
      ".cui-app-sub{font-size:10px;color:#94a3b8;font-weight:700;line-height:1.2}",
      ".cui-tdock{display:flex;align-items:center;justify-content:space-between;padding:8px 14px;background:rgba(0,0,0,.42);border-top:1px solid rgba(255,255,255,.07)}",
      ".cui-home-bar{width:96px;height:4px;border-radius:99px;background:rgba(255,255,255,.28);margin:0 auto}",
      ".cui-close-pill{padding:5px 12px;border-radius:9px;border:1px solid rgba(239,68,68,.4);background:rgba(239,68,68,.16);color:#fca5a5;font-size:11px;font-weight:900;cursor:pointer}",
      ".cui-close-pill:active{transform:scale(.94)}",
      /* FIVEM PANEL (INVENTARIO & LOJA) */
      ".cui-fm{width:min(96vw,920px);max-height:92vh;display:flex;flex-direction:column;border-radius:18px;background:linear-gradient(160deg,rgba(11,16,26,.96),rgba(6,9,15,.98));border:1.5px solid rgba(0,230,118,.34);box-shadow:0 28px 70px rgba(0,0,0,.85),0 0 38px rgba(0,230,118,.12);overflow:hidden}",
      ".cui-fm-head{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px 16px;background:linear-gradient(90deg,rgba(0,230,118,.16),rgba(14,165,233,.08),transparent);border-bottom:1px solid rgba(255,255,255,.08)}",
      ".cui-fm-brand{display:flex;align-items:center;gap:10px}",
      ".cui-fm-title{font-size:15px;font-weight:900;letter-spacing:.7px;color:#fff}",
      ".cui-fm-sub{font-size:10.5px;font-weight:800;color:#94a3b8;letter-spacing:.3px}",
      ".cui-fm-actions{display:flex;align-items:center;gap:8px}",
      ".cui-btn-sm{padding:6px 11px;border-radius:9px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.06);color:#e2e8f0;font-size:11px;font-weight:900;cursor:pointer}",
      ".cui-btn-sm.green{background:rgba(0,230,118,.18);border-color:rgba(0,230,118,.45);color:#4ade80}",
      ".cui-btn-sm.gold{background:rgba(245,158,11,.18);border-color:rgba(245,158,11,.45);color:#fcd34d}",
      ".cui-btn-sm.red{background:rgba(239,68,68,.18);border-color:rgba(239,68,68,.4);color:#fca5a5}",
      ".cui-btn-sm:active{transform:scale(.94)}",
      ".cui-fm-body{display:grid;grid-template-columns:230px 1fr;min-height:0;flex:1;overflow:hidden}",
      "@media(max-width:660px){.cui-fm-body{grid-template-columns:1fr;overflow-y:auto}}",
      ".cui-fm-side{padding:13px;border-right:1px solid rgba(255,255,255,.07);background:rgba(0,0,0,.28);display:flex;flex-direction:column;gap:10px}",
      ".cui-stat{display:flex;flex-direction:column;gap:3px}",
      ".cui-stat-row{display:flex;justify-content:space-between;font-size:10.5px;font-weight:800;color:#cbd5e1;text-transform:uppercase;letter-spacing:.4px}",
      ".cui-bar{height:6px;border-radius:99px;background:rgba(255,255,255,.09);overflow:hidden}",
      ".cui-bar i{display:block;height:100%;border-radius:99px}",
      ".cui-sbtn{width:100%;padding:9px 10px;border-radius:10px;border:none;font-size:11.5px;font-weight:900;cursor:pointer;letter-spacing:.4px}",
      ".cui-sbtn.shop{background:linear-gradient(135deg,#00e676,#059669);color:#03150b;box-shadow:0 6px 18px rgba(0,230,118,.24)}",
      ".cui-sbtn.clear{background:rgba(239,68,68,.14);color:#fca5a5;border:1px solid rgba(239,68,68,.35)}",
      ".cui-sbtn:active{transform:scale(.96)}",
      ".cui-fm-main{padding:12px 14px;display:flex;flex-direction:column;gap:10px;min-height:0;overflow:hidden}",
      ".cui-tabs{display:flex;gap:6px;flex-wrap:wrap}",
      ".cui-tab{padding:5px 11px;border-radius:8px;font-size:11px;font-weight:800;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);color:#94a3b8;cursor:pointer}",
      ".cui-tab.on{background:#00e676;color:#03140b;border-color:#00e676;box-shadow:0 0 12px rgba(0,230,118,.3)}",
      /* FIVEM SLOTS GRID */
      ".cui-slots{display:grid;grid-template-columns:repeat(auto-fill,minmax(136px,1fr));gap:8px;overflow-y:auto;padding-right:4px;flex:1;align-content:start}",
      ".cui-slot{position:relative;min-height:126px;display:flex;flex-direction:column;justify-content:space-between;gap:6px;padding:9px;border-radius:11px;background:rgba(15,23,42,.72);border:1px solid rgba(148,163,184,.16);overflow:hidden}",
      ".cui-slot.eq{border-color:rgba(0,230,118,.75);background:linear-gradient(160deg,rgba(0,230,118,.15),rgba(15,23,42,.82));box-shadow:0 0 16px rgba(0,230,118,.16)}",
      ".cui-slot.empty{background:rgba(15,23,42,.34);border:1px dashed rgba(148,163,184,.14);align-items:center;justify-content:center;color:rgba(148,163,184,.28);font-size:11px;font-weight:800}",
      ".cui-rar{position:absolute;top:0;left:0;right:0;height:3px}",
      ".cui-slot-top{display:flex;align-items:center;justify-content:space-between;gap:4px}",
      ".cui-slot-num{font-size:9.5px;font-weight:900;color:#64748b}",
      ".cui-badge{font-size:9px;font-weight:900;padding:2px 6px;border-radius:5px;letter-spacing:.3px}",
      ".cui-badge.eq{background:rgba(0,230,118,.22);color:#4ade80;border:1px solid rgba(0,230,118,.45)}",
      ".cui-badge.st{background:rgba(148,163,184,.14);color:#cbd5e1}",
      ".cui-badge.own{background:rgba(56,189,248,.18);color:#7dd3fc;border:1px solid rgba(56,189,248,.4)}",
      ".cui-slot-ico{display:flex;align-items:center;gap:6px}",
      ".cui-slot-ico svg{width:22px;height:22px;flex-shrink:0}",
      ".cui-iname{font-size:11.5px;font-weight:800;color:#fff;line-height:1.2;word-break:break-word}",
      ".cui-imeta{font-size:10px;color:#94a3b8;font-weight:700}",
      ".cui-price{font-size:11.5px;font-weight:900;color:#fcd34d}",
      ".cui-ibtn{width:100%;padding:6px 7px;border-radius:7px;border:none;font-size:10.5px;font-weight:900;cursor:pointer;letter-spacing:.4px}",
      ".cui-ibtn.equip{background:#00e676;color:#03140b}",
      ".cui-ibtn.unequip{background:rgba(245,158,11,.2);color:#fcd34d;border:1px solid rgba(245,158,11,.4)}",
      ".cui-ibtn.buy{background:linear-gradient(135deg,#f59e0b,#d97706);color:#140c02}",
      ".cui-ibtn.owned{background:rgba(56,189,248,.15);color:#7dd3fc;border:1px solid rgba(56,189,248,.35)}",
      ".cui-ibtn:active{transform:scale(.95)}",
      ".cui-pager{display:flex;align-items:center;justify-content:space-between;gap:10px;padding-top:8px;border-top:1px solid rgba(255,255,255,.07)}",
      ".cui-pinfo{font-size:11px;font-weight:800;color:#94a3b8}"
    ].join("");
    document.head.appendChild(s);
  }

  function getRoot() {
    injectStyle();
    var r = document.getElementById(ROOT_ID);
    if (!r) {
      r = document.createElement("div");
      r.id = ROOT_ID;
      document.body.appendChild(r);
    }
    return r;
  }

  function stopClock() {
    if (clockTimer) { clearInterval(clockTimer); clockTimer = null; }
  }

  function hideRoot() {
    stopClock();
    var r = document.getElementById(ROOT_ID);
    if (r) { r.classList.remove("open"); r.innerHTML = ""; }
    cuiBusy = false;
  }

  function sendBridge(acao, valor) {
    if (cuiBusy) return;
    cuiBusy = true;
    try {
      if (window.BCBridge && window.BCBridge.enviar) {
        window.BCBridge.enviar(String(acao), String(valor == null ? "" : valor));
      }
    } catch (e) {
      cuiBusy = false;
    }
    setTimeout(function() { cuiBusy = false; }, 600);
  }

  function openNativeGraphics() {
    if (window.BCBridge && typeof window.BCBridge.abrirConfigGraficos === "function") {
      hideRoot();
      try { window.BCBridge.abrirConfigGraficos(); } catch (e) {}
      return true;
    }
    return false;
  }

  function closeBridge() {
    hideRoot();
    try {
      if (window.BCBridge && window.BCBridge.fechar) window.BCBridge.fechar();
    } catch (e) {}
  }

  function fmtMoney(n) {
    return (Number(n) || 0).toLocaleString("pt-BR");
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function getBrasilTime() {
    try {
      return new Intl.DateTimeFormat("pt-BR", {
        timeZone: "America/Sao_Paulo",
        hour: "2-digit",
        minute: "2-digit"
      }).format(new Date());
    } catch (e) {
      var d = new Date();
      return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
    }
  }

  var RAR_COLORS = ["#94a3b8", "#22c55e", "#3b82f6", "#a855f7", "#f59e0b"];
  var RAR_NAMES = ["Comum", "Incomum", "Raro", "Épico", "Lendário"];
  var CAT_NAMES = { 1: "Costas", 2: "Cabeça", 3: "Pets", 4: "Máscaras", 5: "Rosto" };

  var APP_ICONS = {
    inventario: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M8 7V5a4 4 0 0 1 8 0v2"/><rect x="4" y="7" width="16" height="14" rx="4"/><path d="M4 13h16"/><rect x="10" y="14" width="4" height="3" rx="1"/></svg>',
    loja: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8h12l-1 12a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    suporte: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M12 8v4"/><circle cx="12" cy="14.5" r=".6" fill="#fff"/></svg>',
    promocional: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13"/><path d="M3 12h18"/><path d="M12 8c-1.5-3-5-3-5-1s3.5 1 5 1zm0 0c1.5-3 5-3 5-1s-3.5 1-5 1z"/></svg>',
    configuracoes: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09c-.66 0-1.25.4-1.51 1z"/></svg>'
  };

  function catSvg(cat, color) {
    var c = color || "#4ade80";
    if (Number(cat) === 1) return '<svg viewBox="0 0 24 24" fill="none" stroke="' + c + '" stroke-width="2"><path d="M12 12C8 6 3 5 2 9c0 4 4 6 7 7m3-4c4-6 9-7 10-3 0 4-4 6-7 7"/></svg>';
    if (Number(cat) === 2) return '<svg viewBox="0 0 24 24" fill="none" stroke="' + c + '" stroke-width="2"><path d="M4 14a8 8 0 0 1 16 0v2H4v-2z"/><path d="M2 16h20"/></svg>';
    if (Number(cat) === 3) return '<svg viewBox="0 0 24 24" fill="none" stroke="' + c + '" stroke-width="2"><circle cx="12" cy="13" r="6"/><path d="M8 8L6 4l4 2m4 0l4-2-2 4"/></svg>';
    if (Number(cat) === 4) return '<svg viewBox="0 0 24 24" fill="none" stroke="' + c + '" stroke-width="2"><path d="M4 9c0 7 4 11 8 11s8-4 8-11l-8-4-8 4z"/><circle cx="9" cy="11" r="1.2" fill="' + c + '"/><circle cx="15" cy="11" r="1.2" fill="' + c + '"/></svg>';
    return '<svg viewBox="0 0 24 24" fill="none" stroke="' + c + '" stroke-width="2"><rect x="3" y="9" width="7" height="5" rx="2"/><rect x="14" y="9" width="7" height="5" rx="2"/><path d="M10 11h4"/></svg>';
  }

  /* ==================== 1. TABLET MENU ==================== */
  function renderMenu(d) {
    stopClock();
    var root = getRoot();
    var nome = d.nome || "Jogador";
    var pid = d.id != null ? d.id : 0;
    var nivel = d.nivel != null ? d.nivel : 1;
    var dinheiro = d.dinheiro != null ? d.dinheiro : 0;
    var inicial = (String(nome).trim().charAt(0) || "C").toUpperCase();

    var apps = [
      { id: "inventario", cls: "inv", label: "Inventário", sub: "Mochila FiveM" },
      { id: "loja", cls: "shop", label: "Loja", sub: "433 Acessórios" },
      { id: "suporte", cls: "sup", label: "Suporte", sub: "Ajuda Staff" },
      { id: "promocional", cls: "promo", label: "Promocional", sub: "Resgatar Código" },
      { id: "configuracoes", cls: "cfg", label: "Configurações", sub: "Gráficos & Luz" }
    ];

    var appsHtml = apps.map(function(a) {
      return '<div class="cui-app" data-menu="' + a.id + '">' +
        '<div class="cui-app-ico ' + a.cls + '">' + APP_ICONS[a.id] + '</div>' +
        '<div class="cui-app-name">' + a.label + '</div>' +
        '<div class="cui-app-sub">' + a.sub + '</div>' +
      '</div>';
    }).join("");

    root.innerHTML =
      '<div class="cui-tablet">' +
        '<div class="cui-tablet-cam"></div>' +
        '<div class="cui-tablet-screen">' +
          '<div class="cui-tbar">' +
            '<div class="cui-tbar-l"><span class="cui-pill-br">\uD83C\uDDE7\uD83C\uDDF7 #01 CARIOCA BRASIL</span><span>TABLET OS</span></div>' +
            '<div class="cui-tbar-r"><span id="cui-clock">' + getBrasilTime() + '</span><span>5G</span><span class="cui-bat">100% <span class="cui-bat-box"><i></i></span></span></div>' +
          '</div>' +
          '<div class="cui-tbody">' +
            '<div class="cui-tprof">' +
              '<div class="cui-prof-l">' +
                '<div class="cui-avatar">' + esc(inicial) + '</div>' +
                '<div><div class="cui-pname">' + esc(nome) + ' <span style="color:#94a3b8;font-weight:700">(' + pid + ')</span></div><div class="cui-pmeta">Cidadão · Nível ' + nivel + '</div></div>' +
              '</div>' +
              '<div class="cui-money">R$ ' + fmtMoney(dinheiro) + '</div>' +
            '</div>' +
            '<div class="cui-apps">' + appsHtml + '</div>' +
          '</div>' +
          '<div class="cui-tdock">' +
            '<span style="font-size:10.5px;color:#64748b;font-weight:800">Toque em um app</span>' +
            '<div class="cui-home-bar"></div>' +
            '<button class="cui-close-pill" id="cui-close-btn">FECHAR</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    cuiBusy = false;
    root.classList.add("open");
    root.onclick = function(ev) { if (ev.target === root) closeBridge(); };
    document.getElementById("cui-close-btn").onclick = closeBridge;

    clockTimer = setInterval(function() {
      var el = document.getElementById("cui-clock");
      if (el) el.textContent = getBrasilTime();
    }, 15000);

    root.querySelectorAll("[data-menu]").forEach(function(el) {
      el.onclick = function() {
        var id = el.getAttribute("data-menu");
        if (id === "configuracoes") {
          if (openNativeGraphics()) return;
        }
        el.style.opacity = "0.65";
        sendBridge("menu", id);
      };
    });
  }

  /* ==================== 2. FIVEM INVENTORY ==================== */
  var activeTab = "all";

  function renderInventario(d) {
    stopClock();
    var root = getRoot();
    var nome = d.nome || "Jogador";
    var pid = d.id != null ? d.id : 0;
    var nivel = d.nivel != null ? d.nivel : 1;
    var dinheiro = d.dinheiro != null ? d.dinheiro : 0;
    var hp = Math.max(0, Math.min(100, Number(d.hp || 0)));
    var ar = Math.max(0, Math.min(100, Number(d.ar || 0)));
    var fo = Math.max(0, Math.min(100, Number(d.fo || 0)));
    var maxSlots = Number(d.max || 40);
    var itens = Array.isArray(d.itens) ? d.itens : [];
    var eqCount = itens.filter(function(it) { return Number(it.e) > 0; }).length;
    var capPct = Math.min(100, Math.round((itens.length / Math.max(1, maxSlots)) * 100));
    var inicial = (String(nome).trim().charAt(0) || "C").toUpperCase();

    var tabs = [
      { id: "all", label: "Todos (" + itens.length + ")" },
      { id: "eq", label: "Equipados (" + eqCount + ")" },
      { id: "1", label: "Costas" },
      { id: "2", label: "Cabeça" },
      { id: "5", label: "Rosto" },
      { id: "4", label: "Máscaras" },
      { id: "3", label: "Pets" }
    ];

    var filtered = itens.filter(function(it) {
      if (activeTab === "all") return true;
      if (activeTab === "eq") return Number(it.e) > 0;
      return String(it.c) === activeTab;
    });

    var minSlots = Math.max(12, filtered.length);
    var slotsHtml = "";
    for (var i = 0; i < minSlots; i++) {
      var slotNum = "#" + String(i + 1).padStart(2, "0");
      if (i < filtered.length) {
        var it = filtered[i];
        var eq = Number(it.e) > 0;
        var rar = Math.max(0, Math.min(4, Number(it.r || 0)));
        var catNome = CAT_NAMES[it.c] || "Acessório";
        slotsHtml += '<div class="cui-slot ' + (eq ? "eq" : "") + '">' +
          '<div class="cui-rar" style="background:' + RAR_COLORS[rar] + '"></div>' +
          '<div class="cui-slot-top">' +
            '<span class="cui-slot-num">' + slotNum + '</span>' +
            '<span class="cui-badge ' + (eq ? "eq" : "st") + '">' + (eq ? "EQUIPADO" : "MOCHILA") + '</span>' +
          '</div>' +
          '<div class="cui-slot-ico">' +
            catSvg(it.c, RAR_COLORS[rar]) +
            '<div><div class="cui-iname">' + esc(it.n || ("Modelo #" + it.m)) + '</div><div class="cui-imeta">' + esc(catNome) + ' · ' + RAR_NAMES[rar] + '</div></div>' +
          '</div>' +
          '<button class="cui-ibtn ' + (eq ? "unequip" : "equip") + '" data-act="' + (eq ? "inv_tirar" : "inv_equipar") + '" data-mod="' + it.m + '">' +
            (eq ? "GUARDAR" : "EQUIPAR") +
          '</button>' +
        '</div>';
      } else {
        slotsHtml += '<div class="cui-slot empty">' + slotNum + ' · VAZIO</div>';
      }
    }

    var tabsHtml = tabs.map(function(t) {
      return '<div class="cui-tab ' + (activeTab === t.id ? "on" : "") + '" data-tab="' + t.id + '">' + t.label + '</div>';
    }).join("");

    root.innerHTML =
      '<div class="cui-fm">' +
        '<div class="cui-fm-head">' +
          '<div class="cui-fm-brand"><span style="font-size:20px">\uD83C\uDDE7\uD83C\uDDF7</span><div><div class="cui-fm-title">MOCHILA · INVENTÁRIO FIVEM</div><div class="cui-fm-sub">' + itens.length + '/' + maxSlots + ' SLOTS · ' + eqCount + ' EQUIPADOS NO CORPO</div></div></div>' +
          '<div class="cui-fm-actions">' +
            '<button class="cui-btn-sm gold" id="cui-inv-shop">LOJA</button>' +
            '<button class="cui-btn-sm" id="cui-inv-menu">TABLET</button>' +
            '<button class="cui-btn-sm red" id="cui-close-btn">✕</button>' +
          '</div>' +
        '</div>' +
        '<div class="cui-fm-body">' +
          '<div class="cui-fm-side">' +
            '<div class="cui-prof-l">' +
              '<div class="cui-avatar">' + esc(inicial) + '</div>' +
              '<div><div class="cui-pname">' + esc(nome) + ' (' + pid + ')</div><div class="cui-pmeta">Nível ' + nivel + ' · R$ ' + fmtMoney(dinheiro) + '</div></div>' +
            '</div>' +
            '<div class="cui-stat"><div class="cui-stat-row"><span>Vida</span><span>' + hp + '%</span></div><div class="cui-bar"><i style="width:' + hp + '%;background:#ef4444"></i></div></div>' +
            '<div class="cui-stat"><div class="cui-stat-row"><span>Colete</span><span>' + ar + '%</span></div><div class="cui-bar"><i style="width:' + ar + '%;background:#38bdf8"></i></div></div>' +
            '<div class="cui-stat"><div class="cui-stat-row"><span>Fome</span><span>' + fo + '%</span></div><div class="cui-bar"><i style="width:' + fo + '%;background:#f59e0b"></i></div></div>' +
            '<div class="cui-stat"><div class="cui-stat-row"><span>Capacidade</span><span>' + itens.length + '/' + maxSlots + '</span></div><div class="cui-bar"><i style="width:' + capPct + '%;background:#00e676"></i></div></div>' +
            '<div style="margin-top:auto;display:flex;flex-direction:column;gap:8px">' +
              '<button class="cui-sbtn shop" id="cui-go-shop">ABRIR LOJA DE ITENS</button>' +
              '<button class="cui-sbtn clear" id="cui-clear-all">TIRAR TODOS</button>' +
            '</div>' +
          '</div>' +
          '<div class="cui-fm-main">' +
            '<div class="cui-tabs">' + tabsHtml + '</div>' +
            '<div class="cui-slots">' + slotsHtml + '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    cuiBusy = false;
    root.classList.add("open");
    root.onclick = function(ev) { if (ev.target === root) closeBridge(); };
    document.getElementById("cui-close-btn").onclick = closeBridge;
    document.getElementById("cui-go-shop").onclick = function() { sendBridge("inv_loja", "1"); };
    document.getElementById("cui-inv-shop").onclick = function() { sendBridge("inv_loja", "1"); };
    document.getElementById("cui-inv-menu").onclick = function() { sendBridge("inv_menu", "1"); };
    document.getElementById("cui-clear-all").onclick = function() { sendBridge("inv_tirartudo", "1"); };
    root.querySelectorAll("[data-tab]").forEach(function(el) {
      el.onclick = function() {
        activeTab = el.getAttribute("data-tab");
        renderInventario(d);
      };
    });
    root.querySelectorAll("[data-act]").forEach(function(el) {
      el.onclick = function() {
        el.textContent = "...";
        sendBridge(el.getAttribute("data-act"), el.getAttribute("data-mod"));
      };
    });
  }

  /* ==================== 3. VISUAL ACCESSORIES SHOP ==================== */
  function renderLojaAce(d) {
    stopClock();
    var root = getRoot();
    var cat = Number(d.cat || 1);
    var pag = Number(d.pag || 0);
    var maxPag = Math.max(1, Number(d.maxpag || 1));
    var total = Number(d.total || 0);
    var dinheiro = Number(d.dinheiro || 0);
    var itens = Array.isArray(d.itens) ? d.itens : [];

    var cats = [
      { id: 1, label: "Costas / Asas" },
      { id: 2, label: "Cabeça / Bonés" },
      { id: 5, label: "Rosto / Óculos" },
      { id: 4, label: "Máscaras" },
      { id: 3, label: "Pets de Ombro" }
    ];

    var tabsHtml = cats.map(function(c) {
      return '<div class="cui-tab ' + (cat === c.id ? "on" : "") + '" data-lcat="' + c.id + '">' + c.label + '</div>';
    }).join("");

    var cardsHtml = itens.map(function(it) {
      var rar = Math.max(0, Math.min(4, Number(it.r || 0)));
      var own = Number(it.o || 0) > 0;
      return '<div class="cui-slot ' + (own ? "eq" : "") + '">' +
        '<div class="cui-rar" style="background:' + RAR_COLORS[rar] + '"></div>' +
        '<div class="cui-slot-top">' +
          '<span style="font-size:9.5px;font-weight:900;color:' + RAR_COLORS[rar] + '">' + RAR_NAMES[rar].toUpperCase() + '</span>' +
          (own ? '<span class="cui-badge own">JÁ POSSUI</span>' : '<span class="cui-price">R$ ' + fmtMoney(it.p) + '</span>') +
        '</div>' +
        '<div class="cui-slot-ico">' +
          catSvg(cat, RAR_COLORS[rar]) +
          '<div><div class="cui-iname">' + esc(it.n || ("Item #" + it.m)) + '</div><div class="cui-imeta">Encaixe: ' + esc(CAT_NAMES[cat] || "Corpo") + '</div></div>' +
        '</div>' +
        (own
          ? '<button class="cui-ibtn owned" data-lgo="inv">IR AO INVENTÁRIO</button>'
          : '<button class="cui-ibtn buy" data-lbuy="' + it.i + '">COMPRAR · R$ ' + fmtMoney(it.p) + '</button>') +
      '</div>';
    }).join("");

    root.innerHTML =
      '<div class="cui-fm">' +
        '<div class="cui-fm-head">' +
          '<div class="cui-fm-brand"><span style="font-size:20px">\uD83D\uDECD\uFE0F</span><div><div class="cui-fm-title">LOJA DE ACESSÓRIOS · CARIOCA</div><div class="cui-fm-sub">' + total + ' ITENS NESTA CATEGORIA · SALDO: R$ ' + fmtMoney(dinheiro) + '</div></div></div>' +
          '<div class="cui-fm-actions">' +
            '<button class="cui-btn-sm green" id="cui-loja-inv">INVENTÁRIO</button>' +
            '<button class="cui-btn-sm" id="cui-loja-menu">TABLET</button>' +
            '<button class="cui-btn-sm red" id="cui-close-btn">✕</button>' +
          '</div>' +
        '</div>' +
        '<div class="cui-fm-main" style="flex:1">' +
          '<div class="cui-tabs">' + tabsHtml + '</div>' +
          '<div class="cui-slots">' + cardsHtml + '</div>' +
          '<div class="cui-pager">' +
            '<button class="cui-btn-sm" id="cui-prev-pag" ' + (pag <= 0 ? 'disabled style="opacity:.35"' : '') + '>◀ ANTERIOR</button>' +
            '<span class="cui-pinfo">Página ' + (pag + 1) + ' de ' + maxPag + '</span>' +
            '<button class="cui-btn-sm" id="cui-next-pag" ' + (pag + 1 >= maxPag ? 'disabled style="opacity:.35"' : '') + '>PRÓXIMA ▶</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    cuiBusy = false;
    root.classList.add("open");
    root.onclick = function(ev) { if (ev.target === root) closeBridge(); };
    document.getElementById("cui-close-btn").onclick = closeBridge;
    document.getElementById("cui-loja-inv").onclick = function() { sendBridge("loja_inv", "1"); };
    document.getElementById("cui-loja-menu").onclick = function() { sendBridge("loja_menu", "1"); };

    var prev = document.getElementById("cui-prev-pag");
    if (prev && pag > 0) prev.onclick = function() { sendBridge("loja_pag", cat + ":" + (pag - 1)); };
    var next = document.getElementById("cui-next-pag");
    if (next && pag + 1 < maxPag) next.onclick = function() { sendBridge("loja_pag", cat + ":" + (pag + 1)); };

    root.querySelectorAll("[data-lcat]").forEach(function(el) {
      el.onclick = function() {
        sendBridge("loja_pag", el.getAttribute("data-lcat") + ":0");
      };
    });
    root.querySelectorAll("[data-lbuy]").forEach(function(el) {
      el.onclick = function() {
        el.textContent = "COMPRANDO...";
        sendBridge("loja_buy", el.getAttribute("data-lbuy"));
      };
    });
    root.querySelectorAll("[data-lgo='inv']").forEach(function(el) {
      el.onclick = function() { sendBridge("loja_inv", "1"); };
    });
  }

  var origAbrir = window.bcAbrir;
  window.bcAbrir = function(tela, dados) {
    var t = String(tela || "");
    if (t === "config_nativa") {
      if (openNativeGraphics()) return true;
      return false;
    }
    if (t === "menu" || t === "menu_geral" || t === "inventario" || t === "loja_ace") {
      var obj = dados;
      if (typeof obj === "string") {
        try { obj = JSON.parse(obj || "{}"); } catch (e) { obj = {}; }
      }
      if (t === "inventario") renderInventario(obj || {});
      else if (t === "loja_ace") renderLojaAce(obj || {});
      else renderMenu(obj || {});
      return true;
    }
    hideRoot();
    if (typeof origAbrir === "function") return origAbrir.apply(this, arguments);
    return false;
  };

  var origFechar = window.bcFechar;
  window.bcFechar = function() {
    hideRoot();
    if (typeof origFechar === "function") return origFechar.apply(this, arguments);
  };
})();
