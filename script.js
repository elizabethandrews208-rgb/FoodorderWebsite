 (function () {
  var $ = function (id) { return document.getElementById(id); };

  // ---------- Settings: change these to suit your restaurant ----------
  var CUR = "$", FREE_AT = 30, FEE = 3.5;

  // ---------- Dish illustrations (inline SVG) ----------
  function scene(c1, c2, body, label) {
    return '<svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + label + '">' +
      '<rect width="300" height="200" fill="' + c1 + '"/><circle cx="150" cy="120" r="118" fill="' + c2 + '" opacity=".55"/>' + body + '</svg>';
  }
  var ART = {
    burger: scene("#fff0dc", "#ffd9a0",
      '<ellipse cx="150" cy="180" rx="95" ry="9" fill="#000" opacity=".12"/>' +
      '<path d="M66 112a84 58 0 0 1 168 0z" fill="url(#gBun)"/>' +
      '<g fill="#fff3d6"><ellipse cx="108" cy="78" rx="7" ry="4" transform="rotate(-20 108 78)"/><ellipse cx="150" cy="66" rx="7" ry="4"/><ellipse cx="192" cy="80" rx="7" ry="4" transform="rotate(20 192 80)"/><ellipse cx="130" cy="92" rx="6" ry="3.5"/><ellipse cx="172" cy="94" rx="6" ry="3.5"/></g>' +
      '<path d="M58 118c16 12 30-8 46 4s30-8 46 4 30-8 46 4 30-8 46 2v-6H58z" fill="url(#gLeaf)"/>' +
      '<path d="M62 124h176l-18 20-26-12-26 12-26-12-26 12-26-12z" fill="url(#gSun)"/>' +
      '<rect x="60" y="130" width="180" height="22" rx="11" fill="#6b3a22"/>' +
      '<path d="M66 156h168v6a20 20 0 0 1-20 20H86a20 20 0 0 1-20-20z" fill="url(#gBun)"/>', "Cheeseburger"),
    pizza: scene("#fff3d9", "#ffd27a",
      '<ellipse cx="150" cy="182" rx="90" ry="8" fill="#000" opacity=".12"/>' +
      '<circle cx="150" cy="104" r="80" fill="#e29a2f"/><circle cx="150" cy="104" r="70" fill="url(#gSun)"/>' +
      '<g fill="#e53935"><circle cx="118" cy="78" r="14"/><circle cx="178" cy="76" r="14"/><circle cx="150" cy="118" r="14"/><circle cx="106" cy="126" r="11"/><circle cx="196" cy="124" r="11"/></g>' +
      '<g fill="#22a35a"><ellipse cx="150" cy="86" rx="9" ry="5" transform="rotate(30 150 86)"/><ellipse cx="124" cy="104" rx="8" ry="4.5" transform="rotate(-30 124 104)"/><ellipse cx="178" cy="106" rx="8" ry="4.5" transform="rotate(20 178 106)"/></g>', "Margherita pizza"),
    pasta: scene("#fff4e0", "#ffd9a8",
      '<ellipse cx="150" cy="176" rx="104" ry="14" fill="#000" opacity=".12"/>' +
      '<ellipse cx="150" cy="130" rx="108" ry="46" fill="#fff"/><ellipse cx="150" cy="126" rx="86" ry="34" fill="#f6e7d0"/>' +
      '<g fill="none" stroke="url(#gSun)" stroke-width="9" stroke-linecap="round"><path d="M92 120c20-40 60-40 70-10s-30 30-34 6"/><path d="M110 132c30 10 80 10 96-14"/><path d="M104 108c22-22 76-26 98-2"/></g>' +
      '<g fill="#e53935"><circle cx="146" cy="104" r="12"/><circle cx="182" cy="116" r="9"/><circle cx="116" cy="128" r="8"/></g>' +
      '<g fill="url(#gLeaf)"><ellipse cx="150" cy="96" rx="10" ry="5" transform="rotate(-20 150 96)"/><ellipse cx="168" cy="100" rx="9" ry="4.5" transform="rotate(25 168 100)"/></g>', "Creamy pasta"),
    taco: scene("#fff6df", "#ffe08a",
      '<ellipse cx="150" cy="180" rx="100" ry="8" fill="#000" opacity=".12"/>' +
      '<g><path d="M52 150a54 54 0 0 1 108 0z" fill="url(#gSun)" stroke="#e29a2f" stroke-width="5"/><path d="M62 118c10-12 26-12 36 0 10-12 26-12 36 0" fill="none" stroke="#22a35a" stroke-width="9" stroke-linecap="round"/><circle cx="84" cy="112" r="8" fill="#e53935"/><circle cx="122" cy="110" r="8" fill="#e53935"/></g>' +
      '<g transform="translate(88 14)"><path d="M52 150a54 54 0 0 1 108 0z" fill="url(#gSun)" stroke="#e29a2f" stroke-width="5"/><path d="M62 118c10-12 26-12 36 0 10-12 26-12 36 0" fill="none" stroke="#22a35a" stroke-width="9" stroke-linecap="round"/><circle cx="84" cy="112" r="8" fill="#e53935"/><circle cx="122" cy="110" r="8" fill="#e53935"/></g>', "Street tacos"),
    sushi: scene("#fff0f0", "#ffc9c0",
      '<ellipse cx="150" cy="180" rx="110" ry="9" fill="#000" opacity=".12"/>' +
      '<g><circle cx="86" cy="124" r="40" fill="#2b2b2b"/><circle cx="86" cy="124" r="32" fill="#fff"/><circle cx="86" cy="124" r="15" fill="#ff7a5c"/><circle cx="86" cy="124" r="6" fill="#7bdc6a"/></g>' +
      '<g><circle cx="150" cy="96" r="40" fill="#2b2b2b"/><circle cx="150" cy="96" r="32" fill="#fff"/><circle cx="150" cy="96" r="15" fill="#ff7a5c"/><circle cx="150" cy="96" r="6" fill="#7bdc6a"/></g>' +
      '<g><circle cx="214" cy="124" r="40" fill="#2b2b2b"/><circle cx="214" cy="124" r="32" fill="#fff"/><circle cx="214" cy="124" r="15" fill="#ff7a5c"/><circle cx="214" cy="124" r="6" fill="#7bdc6a"/></g>' +
      '<path d="M40 168h220" stroke="#6b3a22" stroke-width="6" stroke-linecap="round"/>', "Salmon sushi rolls"),
    salad: scene("#eefbea", "#bdeeb0",
      '<ellipse cx="150" cy="182" rx="86" ry="8" fill="#000" opacity=".1"/>' +
      '<g fill="url(#gLeaf)"><ellipse cx="110" cy="86" rx="34" ry="20" transform="rotate(-24 110 86)"/><ellipse cx="190" cy="86" rx="34" ry="20" transform="rotate(24 190 86)"/><ellipse cx="150" cy="72" rx="32" ry="22"/></g>' +
      '<g fill="#e53935"><circle cx="124" cy="100" r="12"/><circle cx="176" cy="98" r="12"/></g>' +
      '<g fill="#d7f5c8" stroke="#7bdc6a" stroke-width="3"><circle cx="150" cy="96" r="12"/><circle cx="100" cy="106" r="9"/><circle cx="202" cy="108" r="9"/></g>' +
      '<path d="M54 110h192a96 66 0 0 1-192 0z" fill="#fff" stroke="#d8e7d0" stroke-width="4"/>', "Fresh garden salad"),
    smoothie: scene("#ffeef3", "#ffc2d6",
      '<ellipse cx="150" cy="184" rx="60" ry="7" fill="#000" opacity=".12"/>' +
      '<path d="M104 70h92l-12 104a12 12 0 0 1-12 10h-44a12 12 0 0 1-12-10z" fill="#fff" opacity=".9"/>' +
      '<path d="M110 100h80l-9 74a12 12 0 0 1-12 10h-38a12 12 0 0 1-12-10z" fill="url(#gHot)"/>' +
      '<rect x="98" y="62" width="104" height="14" rx="7" fill="#ffe066"/><path d="M170 62l16-44" stroke="#22a35a" stroke-width="7" stroke-linecap="round"/>' +
      '<circle cx="204" cy="76" r="16" fill="url(#gSun)"/><circle cx="204" cy="76" r="9" fill="#fff3a8"/>', "Strawberry smoothie"),
    fries: scene("#fff8dc", "#ffe58a",
      '<g fill="url(#gSun)" stroke="#e29a2f" stroke-width="2"><rect x="96" y="36" width="14" height="90" rx="4" transform="rotate(-12 103 80)"/><rect x="120" y="26" width="14" height="100" rx="4" transform="rotate(-5 127 76)"/><rect x="146" y="22" width="14" height="104" rx="4"/><rect x="172" y="28" width="14" height="98" rx="4" transform="rotate(6 179 76)"/><rect x="196" y="38" width="14" height="88" rx="4" transform="rotate(13 203 82)"/></g>' +
      '<path d="M84 96h132l-14 86H98z" fill="url(#gHot)"/><path d="M84 96h132" stroke="#fff" stroke-width="8" stroke-linecap="round"/><rect x="128" y="126" width="44" height="26" rx="13" fill="#fff" opacity=".9"/>', "Crispy fries"),
    icecream: scene("#f2f0ff", "#d4ccff",
      '<ellipse cx="150" cy="184" rx="50" ry="6" fill="#000" opacity=".12"/>' +
      '<path d="M112 100h76l-38 84z" fill="#e8b46a" stroke="#c98e3e" stroke-width="3" stroke-linejoin="round"/><path d="M122 120l50 0M132 140h30M118 108l44 54M182 108l-44 54" stroke="#c98e3e" stroke-width="2" opacity=".6"/>' +
      '<circle cx="150" cy="86" r="42" fill="#ff8fb8"/><circle cx="136" cy="58" r="30" fill="#8de6d2"/><circle cx="170" cy="62" r="28" fill="#ffe066"/>' +
      '<circle cx="150" cy="26" r="9" fill="#e53935"/><path d="M150 18c4-10 12-12 16-12" fill="none" stroke="#22a35a" stroke-width="3"/>', "Ice cream sundae"),
    bag: scene("#effcf4", "#bdf0d2",
      '<rect x="90" y="60" width="120" height="110" rx="14" fill="url(#gHot)"/><path d="M118 60v-8a32 32 0 0 1 64 0v8" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>' +
      '<circle cx="150" cy="116" r="26" fill="#fff"/><path d="M138 116l9 9 17-20" fill="none" stroke="#22a35a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>', "Order confirmed")
  };

  // ---------- Menu ----------
  var MENU = [
    { id: 1, name: "Smash Cheeseburger", cat: "Mains", price: 9.5, art: "burger", tag: "Best seller", desc: "Beef patty, melted cheddar, crisp lettuce and house sauce in a toasted bun." },
    { id: 2, name: "Margherita Pizza", cat: "Mains", price: 11, art: "pizza", desc: "Stone-baked with tomato, fresh mozzarella and basil." },
    { id: 3, name: "Creamy Tomato Pasta", cat: "Mains", price: 10.5, art: "pasta", desc: "Silky sauce, slow-roasted tomatoes and fresh herbs." },
    { id: 4, name: "Street Tacos (3)", cat: "Mains", price: 8.5, art: "taco", tag: "Spicy", desc: "Soft shells with seasoned filling, crunchy slaw and lime." },
    { id: 5, name: "Salmon Sushi Rolls", cat: "Light", price: 14, art: "sushi", desc: "Eight rolls of fresh salmon, avocado and seasoned rice." },
    { id: 6, name: "Garden Salad", cat: "Light", price: 7.5, art: "salad", tag: "Vegan", desc: "Crisp leaves, tomatoes and cucumber with lemon dressing." },
    { id: 7, name: "Strawberry Smoothie", cat: "Light", price: 5, art: "smoothie", desc: "Blended fresh strawberries, banana and a splash of oat milk." },
    { id: 8, name: "Crispy Fries", cat: "Sides & Treats", price: 4, art: "fries", desc: "Golden, salted and served piping hot." },
    { id: 9, name: "Ice Cream Sundae", cat: "Sides & Treats", price: 6, art: "icecream", tag: "Sweet", desc: "Three scoops with a cherry on top." }
  ];
  var CATS = ["All", "Mains", "Light", "Sides & Treats"];
  var TILES = [
    { label: "Burgers", cat: "Mains", q: "burger", art: "burger" },
    { label: "Pizza", cat: "Mains", q: "pizza", art: "pizza" },
    { label: "Fresh & light", cat: "Light", q: "", art: "salad" },
    { label: "Sweet treats", cat: "Sides & Treats", q: "", art: "icecream" }
  ];

  var cat = "All", query = "", cart = {}, timers = [];
  try { cart = JSON.parse(localStorage.getItem("fo-cart") || "{}"); } catch (e) { cart = {}; }
  function save() { try { localStorage.setItem("fo-cart", JSON.stringify(cart)); } catch (e) {} }
  function money(n) { return CUR + n.toFixed(2); }
  function dish(id) { return MENU.filter(function (d) { return d.id === +id; })[0]; }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  // ---------- Render: tiles, chips, grid ----------
  function renderTiles() {
    var box = $("tiles"); box.innerHTML = "";
    TILES.forEach(function (t) {
      var b = el("button", "tile", '<div class="a">' + ART[t.art] + "</div><span>" + t.label + "</span>");
      b.type = "button";
      b.onclick = function () {
        cat = t.cat; query = t.q; $("q").value = t.q; renderChips(); renderGrid();
        $("menu").scrollIntoView({ behavior: "smooth" });
      };
      box.appendChild(b);
    });
  }
  function renderChips() {
    var box = $("chips"); box.innerHTML = "";
    CATS.forEach(function (c) {
      var b = el("button", "", c); b.type = "button"; b.setAttribute("aria-pressed", c === cat);
      b.onclick = function () { cat = c; renderChips(); renderGrid(); };
      box.appendChild(b);
    });
  }
  function renderGrid() {
    var list = MENU.filter(function (d) {
      return (cat === "All" || d.cat === cat) && (d.name + " " + d.desc).toLowerCase().indexOf(query) > -1;
    });
    var g = $("grid"); g.innerHTML = "";
    $("none").hidden = list.length > 0;
    list.forEach(function (d) {
      var c = el("article", "dish",
        '<div class="pic">' + ART[d.art] + (d.tag ? '<span class="tag">' + d.tag + "</span>" : "") + "</div>" +
        '<div class="b"><h3>' + d.name + "</h3><p>" + d.desc + '</p><div class="meta"><span class="price">' + money(d.price) + "</span></div></div>");
      var add = el("button", "add", "+ Add"); add.type = "button";
      add.setAttribute("aria-label", "Add " + d.name + " to cart");
      add.onclick = function () { addItem(d.id); add.textContent = "Added ✓"; setTimeout(function () { add.textContent = "+ Add"; }, 900); };
      c.querySelector(".meta").appendChild(add);
      g.appendChild(c);
    });
  }

  // ---------- Cart ----------
  function totals() {
    var s = 0;
    Object.keys(cart).forEach(function (id) { var d = dish(id); if (d) s += d.price * cart[id]; });
    var fee = s === 0 || s >= FREE_AT ? 0 : FEE;
    return { sub: s, fee: fee, tot: s + fee };
  }
  function addItem(id) { cart[id] = (cart[id] || 0) + 1; save(); renderCart(); }
  function setQty(id, n) { if (n <= 0) delete cart[id]; else cart[id] = Math.min(n, 20); save(); renderCart(); }

  function renderCart() {
    var ul = $("items"); ul.innerHTML = "";
    var n = 0;
    Object.keys(cart).forEach(function (id) {
      var d = dish(id); if (!d) { delete cart[id]; return; }
      var q = cart[id]; n += q;
      var li = el("li", "", '<div class="t">' + ART[d.art] + '</div><div><b>' + d.name + '</b><div class="q"></div></div><b>' + money(d.price * q) + "</b>");
      var box = li.querySelector(".q");
      var minus = el("button", "", "−"), plus = el("button", "", "+"), rm = el("button", "rm", "Remove");
      minus.type = plus.type = rm.type = "button";
      minus.setAttribute("aria-label", "Decrease " + d.name); plus.setAttribute("aria-label", "Increase " + d.name);
      minus.onclick = function () { setQty(id, q - 1); }; plus.onclick = function () { setQty(id, q + 1); }; rm.onclick = function () { setQty(id, 0); };
      box.appendChild(minus); box.appendChild(el("span", "", String(q))); box.appendChild(plus); box.appendChild(rm);
      ul.appendChild(li);
    });
    var t = totals();
    $("count").textContent = n;
    $("emptyCart").hidden = n > 0; $("cartFoot").hidden = n === 0; ul.hidden = n === 0;
    $("sub").textContent = money(t.sub);
    $("fee").textContent = t.fee ? money(t.fee) : "Free";
    $("tot").textContent = money(t.tot);
  }

  // ---------- Drawer & views ----------
  var views = { cart: "vCart", form: "vForm", done: "vDone" }, titles = { cart: "Your order", form: "Delivery details", done: "Order placed" };
  function show(v) {
    Object.keys(views).forEach(function (k) { $(views[k]).hidden = k !== v; });
    $("dTitle").textContent = titles[v];
  }
  function openDrawer(v) {
    show(v || "cart"); renderCart();
    $("drawer").classList.add("open"); $("drawer").setAttribute("aria-hidden", "false"); $("scrim").hidden = false;
    $("closeBtn").focus();
  }
  function closeDrawer() {
    $("drawer").classList.remove("open"); $("drawer").setAttribute("aria-hidden", "true"); $("scrim").hidden = true;
    $("cartBtn").focus();
  }
  $("cartBtn").onclick = function () { openDrawer(cartBusy() ? "done" : "cart"); };
  $("closeBtn").onclick = $("scrim").onclick = closeDrawer;
  $("browse").onclick = closeDrawer;
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && $("drawer").classList.contains("open")) closeDrawer(); });
  function cartBusy() { return !$("vDone").hidden && timers.length > 0; }

  $("toCheckout").onclick = function () { $("err").textContent = ""; show("form"); };
  $("back").onclick = function () { show("cart"); };

  // ---------- Checkout ----------
  function clearTimers() { timers.forEach(clearTimeout); timers = []; }
  $("vForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target, name = f.name.value.trim(), phone = f.phone.value.trim(), addr = f.addr.value.trim();
    if (!name || !phone || !addr) { $("err").textContent = "Please fill in your name, phone and address."; return; }
    if (!/^[\d\s+()\-]{7,}$/.test(phone)) { $("err").textContent = "Please enter a valid phone number."; return; }
    $("err").textContent = "";
    $("dName").textContent = name.split(" ")[0];
    $("dNo").textContent = "#" + Math.floor(100000 + Math.random() * 900000);
    $("eta").textContent = String(25 + Math.floor(Math.random() * 16));
    cart = {}; save(); renderCart(); f.reset();
    show("done"); runTracker();
  });

  function runTracker() {
    clearTimers();
    var steps = $("track").children;
    Array.prototype.forEach.call(steps, function (li) { li.className = ""; });
    steps[0].className = "now";
    [1, 2, 3].forEach(function (i) {
      timers.push(setTimeout(function () {
        for (var k = 0; k < i; k++) steps[k].className = "on";
        steps[i].className = i === 3 ? "on" : "now";
        if (i === 3) { clearTimers(); }
      }, i * 4000));
    });
  }
  $("newOrder").onclick = function () { clearTimers(); show("cart"); closeDrawer(); $("menu").scrollIntoView({ behavior: "smooth" }); };

  // ---------- Setup ----------
  $("q").addEventListener("input", function (e) { query = e.target.value.trim().toLowerCase(); renderGrid(); });
  $("freeAt").textContent = money(FREE_AT);
  Array.prototype.forEach.call(document.querySelectorAll(".minOffer"), function (s) { s.textContent = money(FREE_AT); });
  $("emptyArt").innerHTML = ART.burger; $("doneArt").innerHTML = ART.bag;
  renderTiles(); renderChips(); renderGrid(); renderCart(); show("cart");
})();