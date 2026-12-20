/* Compact top of the customer menu (preview 20 Dec 2026): one slim notice line, the members card as a wide tile,
   then small picture tiles (Merch / Jukebox / Spirits). Same file in Browse-Menu and BR-Menu. */
(function () {
  var css = document.createElement('style');
  css.textContent =
    '.qt-notice{margin:0 0 10px;border-radius:12px;background:var(--surface);border:1px solid var(--border);border-left:3px solid var(--violet-bright);overflow:hidden}' +
    '.qt-notice>div{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:center;gap:2px 8px;text-align:center;padding:8px 12px;font-size:13px;color:var(--text-dim);line-height:1.35}' +
    '.qt-notice b{font-family:Oswald,sans-serif;font-weight:600;font-size:13px;letter-spacing:.16em;text-transform:uppercase;color:var(--brass)}' +
    '.qt-kit{border-bottom:1px solid var(--border)}.qt-kit b{color:var(--text)!important}.qt-kit.warn{background:rgba(217,120,45,.14)}.qt-kit.warn b{color:var(--warning)!important}' +
    '.qt-kit.off{background:rgba(181,69,63,.12)}.qt-kit.on b:before{content:"";display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--success);margin-right:7px;vertical-align:1px}' +
    '.qt-spin{margin:0 0 12px}' +
    '.qt-wide{display:flex;align-items:center;gap:12px;width:100%;margin:0 0 10px;padding:10px 12px;border-radius:14px;text-align:left;cursor:pointer;color:var(--text);' +
    'background:linear-gradient(135deg,var(--surface-2),var(--surface) 70%);border:1px solid var(--brass)}' +
    '.qt-wide .t{flex:1;min-width:0}.qt-wide .k{display:block;font-family:Oswald,sans-serif;font-size:10.5px;letter-spacing:.28em;text-transform:uppercase;color:var(--brass)}' +
    '.qt-wide .h{display:block;font-family:Oswald,sans-serif;font-size:19px;font-weight:700;text-transform:uppercase;line-height:1.1;margin:2px 0}' +
    '.qt-wide .s{display:block;font-size:12px;color:var(--text-dim)}.qt-wide .p{color:var(--brass);font-weight:700}' +
    '.qt-wide img{width:112px;height:auto;border-radius:7px;flex:none;box-shadow:0 6px 16px rgba(0,0,0,.5);transform:rotate(-3deg)}' +
    '.qt-row{display:grid;gap:10px;margin:0 0 10px}' +
    '.qt-tile{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-height:66px;padding:10px 8px;border-radius:14px;cursor:pointer;text-align:center;text-decoration:none;color:var(--text);' +
    'background:linear-gradient(135deg,var(--surface-2),var(--surface) 70%);border:1px solid var(--brass);font:inherit}' +
    '.qt-tile:active,.qt-wide:active{transform:scale(.98)}' +
    '.qt-tile svg{width:34px;height:34px;fill:none;stroke:var(--brass);stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}' +
    '.qt-tile .h{font-family:Oswald,sans-serif;font-size:17px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;line-height:1.1}' +
    '.qt-tile .s{font-size:11px;color:var(--text-dim);line-height:1.2}' +
    '.qt-join{display:block;text-align:center;margin:8px 0 2px;font-size:13px;color:var(--text-dim);background:none;border:0;width:100%;cursor:pointer}' +
    '.qt-join b{color:var(--brass);font-weight:600}';
  document.head.appendChild(css);

  var ICON = {
    merch: '<svg viewBox="0 0 48 48"><path d="M17 6l-9 5-5 11 7 3 3-6v25h22V19l3 6 7-3-5-11-9-5c-1 4-4 6-7 6s-6-2-7-6z"/><path d="M20 30h8"/></svg>',
    jukebox: '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="19"/><circle cx="24" cy="24" r="12"/><circle cx="24" cy="24" r="3.5"/><path d="M33 9l6-4"/></svg>',
    spirits: '<svg viewBox="0 0 48 48"><path d="M20 4h8v8c0 3 5 4 5 10v20a2 2 0 0 1-2 2H17a2 2 0 0 1-2-2V22c0-6 5-7 5-10z"/><path d="M15 26h18M15 36h18"/></svg>'
  };
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] }) }

  // one slim line: "Order at the bar · ..." (+ kitchen state on the Black Rose)
  // kitchen first (Black Rose), then "Order at the bar"; the Banshee passes no kitchen
  window.qtNotice = function (kitchen) {
    var k = kitchen === 'closing' ? '<div class="qt-kit warn"><b>Kitchen closes at 9pm</b><span>last food orders now</span></div>'
          : kitchen === 'closed' ? '<div class="qt-kit off"><b>Kitchen closed tonight</b><span>food is served until 9pm</span></div>'
          : kitchen === 'open' ? '<div class="qt-kit on"><b>Kitchen open</b><span>food until 9pm</span></div>' : '';
    return '<div class="qt-notice">' + k + '<div class="qt-ord"><b>Order at the bar</b><span>build your list here, then show it to the bar staff</span></div></div>';
  };
  // "Let the spirits decide" now sits at the top of the cocktails / shooters lists
  window.qtSpin = function (cat) {
    return '<button class="spin-cta qt-spin" onclick="wheelCategory=\'' + cat.id + '\';openWheel()" aria-label="Let the spirits decide">' +
      '<span class="spin-copy"><span class="spin-title">Let the spirits decide</span><span class="spin-sub">Can\u2019t choose? Spin for one of our ' + esc(cat.name.toLowerCase()) + '</span></span><span class="spin-arrow" aria-hidden="true">\u203a</span></button>';
  };
  window.qtMembers = function (o) {
    return '<button class="qt-wide" onclick="' + o.onclick + '"><span class="t"><span class="k">' + esc(o.kicker) + '</span><span class="h">' + esc(o.title) + '</span>' +
      '<span class="s"><span class="p">£4</span> for life · valid at both pubs · tap for member prices</span></span>' + (o.img ? '<img src="' + o.img + '" alt="">' : '') + '</button>';
  };
  // tiles: [{icon, title, sub, onclick | href}]
  window.qtTiles = function (tiles) {
    return '<div class="qt-row" style="grid-template-columns:repeat(' + tiles.length + ',minmax(0,1fr))">' + tiles.map(function (t) {
      var inner = '<span class="h">' + esc(t.title) + '</span>' + (t.sub ? '<span class="s">' + esc(t.sub) + '</span>' : '');
      return t.href ? '<a class="qt-tile" href="' + t.href + '" target="_blank" rel="noopener">' + inner + '</a>'
                    : '<button class="qt-tile" onclick="' + t.onclick + '">' + inner + '</button>';
    }).join('') + '</div>';
  };
  window.qtJoin = function () {
    return '<button class="qt-join" onclick="openJoin()">Got a friend’s 4-digit code? <b>Join their list ›</b></button>';
  };
})();
