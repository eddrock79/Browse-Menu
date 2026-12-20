/* Merch on the customer menu (20 Dec 2026) – show only: customers ask at the bar.
   Same file in Browse-Menu (Banshee) and BR-Menu (Black Rose); the <script data-pub="bl|br"> tag says which pub.
   Stock per size comes from the pub's merch boxes (NAS -> haunted.hauntedpubs.co.uk/api/merch). Until Edd switches
   "Show real stock" on in the admin page, every size shows out of stock.
   Photos: merch/<design>-<item>.jpg (e.g. merch/blo-hoodie.jpg); until one exists the card shows "Photo coming soon". */
(function () {
  var me = document.currentScript, PUB = (me && me.dataset.pub) === 'br' ? 'br' : 'bl';
  var API = 'https://haunted.hauntedpubs.co.uk/api/merch?pub=' + PUB;
  var SIZES = ['S', 'M', 'L', 'XL', '2XL', '3XL'];
  var DESIGNS = { bl: [{ id: 'blo', name: 'Banshee Labyrinth', sub: 'Original design' }],
                  br: [{ id: 'bro', name: 'Black Rose Tavern', sub: 'Original design' }, { id: 'brn', name: 'Black Rose Tavern', sub: 'New design' }] }[PUB];
  var ITEMS = [{ id: 'hoodie', name: 'Zip hoodie', price: 46.66, sizes: SIZES },
               { id: 'tee', name: 'T-shirt', price: 16.66, sizes: SIZES },
               { id: 'wtee', name: "Women's T-shirt", price: 16.66, sizes: SIZES },
               { id: 'tote', name: 'Tote bag', price: 7.99, sizes: ['One size'] }];
  var DEALS = [{ name: '2 T-shirts', price: 26.66, what: "Any two T-shirts – men's or women's" },
               { name: 'Hoodie + T-shirt', price: 56.66, what: 'A zip hoodie and any T-shirt' },
               { name: PUB === 'br' ? 'The Box Set' : 'The Full Haunting', price: 66.66, what: 'Zip hoodie, T-shirt and tote bag' }];
  var M = { stock: {}, live: false, loaded: false };

  var css = document.createElement('style');
  css.textContent =
    '.mx-intro{background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:14px 16px;margin:4px 0 14px}' +
    '.mx-intro h3{margin:0 0 4px;font-size:20px;color:var(--brass)}.mx-intro p{margin:0;color:var(--text-dim);font-size:13.5px;line-height:1.45}' +
    '.mx-h{font-family:Oswald,sans-serif;text-transform:uppercase;letter-spacing:.06em;font-size:17px;margin:18px 0 8px;color:var(--text)}.mx-h small{display:block;font-family:Inter,sans-serif;text-transform:none;letter-spacing:0;font-size:12.5px;color:var(--text-dim);font-weight:500;margin-top:2px}' +
    '.mx-deals{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}' +
    '.mx-deal{background:linear-gradient(160deg,var(--surface-2),var(--surface));border:1px solid var(--brass);border-radius:14px;padding:12px}' +
    '.mx-deal b{display:block;font-family:Oswald,sans-serif;font-size:16px;letter-spacing:.03em;text-transform:uppercase}.mx-deal .p{font-family:Oswald,sans-serif;font-size:22px;color:var(--brass);margin:2px 0}.mx-deal span{font-size:12.5px;color:var(--text-dim)}' +
    '.mx-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:10px}' +
    '.mx-card{background:var(--surface);border:1px solid var(--border);border-radius:14px;overflow:hidden;display:flex;flex-direction:column}' +
    '.mx-ph{aspect-ratio:1;background:var(--surface-2);position:relative;display:flex;align-items:center;justify-content:center;color:var(--text-dim);font-size:12px;text-transform:uppercase;letter-spacing:.08em}' +
    '.mx-ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}' +
    '.mx-b{padding:10px 11px 12px;display:flex;flex-direction:column;gap:6px;flex:1}' +
    '.mx-n{font-weight:700;font-size:15px;line-height:1.2}.mx-pr{font-family:Oswald,sans-serif;font-size:19px;color:var(--brass)}' +
    '.mx-sz{display:flex;flex-wrap:wrap;gap:5px}.mx-sz span{font-size:11.5px;font-weight:700;padding:3px 7px;border-radius:7px;border:1px solid var(--violet-bright);color:var(--text)}' +
    '.mx-sz span.out{border-color:var(--border);color:var(--text-dim);text-decoration:line-through;opacity:.65}' +
    '.mx-st{font-size:12px;font-weight:700;color:var(--success)}.mx-st.out{color:var(--danger)}' +
    '.mx-foot{text-align:center;color:var(--text-dim);font-size:12.5px;margin:16px 0 4px}' +
    '.mx-banner{display:flex;align-items:center;gap:12px;width:100%;text-align:left;margin:0 0 12px;padding:14px 16px;border-radius:14px;cursor:pointer;color:var(--text);' +
    'border:1px solid var(--brass);background:linear-gradient(135deg,var(--surface-2),var(--surface) 60%);box-shadow:0 0 0 1px rgba(201,161,90,.12) inset}' +
    '.mx-banner .mxb-t{flex:1;min-width:0}.mx-banner .mxb-k{display:block;font-family:Oswald,sans-serif;font-size:11px;letter-spacing:.3em;text-transform:uppercase;color:var(--brass)}' +
    '.mx-banner .mxb-h{display:block;font-family:Oswald,sans-serif;font-size:21px;font-weight:700;text-transform:uppercase;letter-spacing:.02em;margin:2px 0}' +
    '.mx-banner .mxb-s{display:block;font-size:12.5px;color:var(--text-dim)}.mx-banner .mxb-p{font-family:Oswald,sans-serif;font-size:15px;color:var(--brass);white-space:nowrap;text-align:right}' +
    '.mx-banner .mxb-p b{display:block;font-size:24px;line-height:1}.mx-banner .mxb-a{font-size:26px;color:var(--brass);line-height:1}';
  document.head.appendChild(css);

  function money(v) { return '£' + v.toFixed(2) }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] }) }
  function inStock(d, it, s) { return !!(M.live && M.stock[d + '-' + it + '-' + s]) }

  window.merchScroll = function () {   // scroll to the merch section, stopping below any header that stays stuck at the top
    setTimeout(function () {
      var e = document.querySelector('.mx-intro'); if (!e) return;
      var off = 0, el = document.elementFromPoint(window.innerWidth / 2, 4);
      while (el && el !== document.body) { var p = getComputedStyle(el).position; if (p === 'fixed' || p === 'sticky') { off = Math.max(off, el.getBoundingClientRect().bottom); break } el = el.parentElement }
      window.scrollTo({ top: window.scrollY + e.getBoundingClientRect().top - off - 10, behavior: 'smooth' });
    }, 60);
  };
  // the box under the members card: opens the Merch section
  window.merchBanner = function (open) {
    return '<button class="mx-banner" onclick="' + open + ';merchScroll()">' +
      '<span class="mxb-t"><span class="mxb-k">Official merch</span><span class="mxb-h">Hoodies, tees &amp; totes</span><span class="mxb-s">Our own designs · deals from £26.66 · ask at the bar</span></span>' +
      '<span class="mxb-p">from<b>£7.99</b></span><span class="mxb-a" aria-hidden="true">›</span></button>';
  };

  window.renderMerch = function () {
    var h = '<div class="mx-intro"><h3>Official merch</h3><p>Hoodies, T-shirts and tote bags in our own designs. <b>Ask at the bar</b> – staff will grab your size. Every top has its own number and a QR code to put you on our world map.</p></div>';
    h += '<div class="mx-h">Deals</div><div class="mx-deals">' + DEALS.map(function (d) {
      return '<div class="mx-deal"><b>' + esc(d.name) + '</b><div class="p">' + money(d.price) + '</div><span>' + esc(d.what) + '</span></div>';
    }).join('') + '</div>';
    DESIGNS.forEach(function (d) {
      h += '<div class="mx-h">' + esc(d.name) + '<small>' + esc(d.sub) + '</small></div><div class="mx-grid">';
      ITEMS.forEach(function (it) {
        var any = it.sizes.some(function (s) { return inStock(d.id, it.id, s) });
        h += '<div class="mx-card"><div class="mx-ph">Photo coming soon<img src="merch/' + d.id + '-' + it.id + '.jpg" alt="' + esc(d.name + ' ' + it.name) + '" loading="lazy" onerror="this.remove()"></div>' +
          '<div class="mx-b"><div class="mx-n">' + esc(it.name) + '</div><div class="mx-pr">' + money(it.price) + '</div>' +
          (it.sizes.length > 1 ? '<div class="mx-sz">' + it.sizes.map(function (s) { return '<span class="' + (inStock(d.id, it.id, s) ? '' : 'out') + '">' + s + '</span>' }).join('') + '</div>' : '') +
          '<div class="mx-st' + (any ? '' : ' out') + '">' + (any ? 'In stock – ask at the bar' : 'Out of stock') + '</div></div></div>';
      });
      h += '</div>';
    });
    h += '<p class="mx-foot">Prices include VAT. Pay at the bar.</p>';
    return h;
  };

  function load() {
    fetch(API, { cache: 'no-store' }).then(function (r) { return r.json() }).then(function (j) {
      var before = JSON.stringify([M.live, M.stock]);
      M.live = !!j.live; M.stock = j.stock || {}; M.loaded = true;
      if (before !== JSON.stringify([M.live, M.stock]) && window.MERCH_SHOWING && window.MERCH_SHOWING() && typeof render === 'function') render();
    }).catch(function () {});
  }
  load(); setInterval(function () { if (!document.hidden) load() }, 5 * 60000);
})();
