 let cart = [];
try { cart = JSON.parse(localStorage.getItem("cart")) || []; } catch (e) {}

const box = document.createElement("div");
box.style.cssText = "display:none;position:fixed;left:0;right:0;bottom:0;max-height:70%;overflow:auto;background:#fff;color:#111;padding:20px;border-radius:20px 20px 0 0;text-align:center;box-shadow:0 -6px 30px #000";
const open = document.createElement("button");
open.style.cssText = "position:fixed;right:16px;bottom:16px;background:#ff5a36;color:#fff;border:0;border-radius:30px;padding:14px 20px;font-size:16px";
open.onclick = showCart;
document.body.append(open, box);

const style = "margin:5px;padding:10px 16px;border-radius:20px;border:1px solid #111;background:#fff;color:#111";

function save() {
  try { localStorage.setItem("cart", JSON.stringify(cart)); } catch (e) {}
  open.textContent = "🛒 Cart (" + cart.length + ")";
}
function closeBox() { box.style.display = "none"; }

window.add = function (i) {
  box.innerHTML = "<h3>Select size</h3>" +
    ["S","M","L","XL"].map(s => `<button style="${style}" onclick="addSize(${i},'${s}')">${s}</button>`).join("") +
    `<br><button style="${style}" onclick="closeBox()">Close</button>`;
  box.style.display = "block";
};
function addSize(i, size) {
  const p = products[i];
  cart.push({ name:p.name, price:p.price, color:p.colors[p.sel], size:size });
  save();
  showCart();
}
function removeItem(n) { cart.splice(n, 1); save(); showCart(); }

function showCart() {
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  box.innerHTML = "<h3>Your Cart</h3>" +
    (cart.map((c, n) => `<p><span style="color:${c.color}">⬤</span> ${c.name} (${c.size}) ₹${c.price}
      <button style="${style}" onclick="removeItem(${n})">Remove</button></p>`).join("") || "<p>Cart is empty</p>") +
    `<h3>Total: ₹${total}</h3><button style="${style}" onclick="closeBox()">Close</button>`;
  box.style.display = "block";
}
save();

(function () {
  const items = {
    Jersey: "Classic:number,Striker:stripes,Captain:band,Legend:number,Racer:stripes,Court:band,Dot Play:dots,Basic:plain,Champion:number,Grid:checks",
    Shirt: "Plain Oxford:plain,Lumber Check:checks,Office Stripe:stripes,Polka:dots,Linen:plain,Flannel Check:checks,Pin Stripe:stripes,Party Print:dots,Denim:plain,Weekend Check:checks",
    Pants: "Chino:plain,Cargo:cargo,Formal Stripe:stripes,Check Trouser:checks,Jogger:plain,Utility Cargo:cargo,Track:plain,Lounge Print:dots,Denim:plain,Street Cargo:cargo",
    "T-Shirt": "Plain Tee:plain,Logo Tee:logo,Sailor:stripes,Dotty:dots,Chest Band:band,Retro:checks,Urban:logo,Essential:plain,Stripe Pop:stripes,Sport Band:band"
  };
  const base = { Jersey: 399, Shirt: 599, Pants: 699, "T-Shirt": 299 };
  const pairs = [["#1565ff","#e53935"],["#111111","#00a884"],["#7b1f3a","#23395d"],["#6b7040","#b59b72"],["#f4a300","#5b2a86"],["#0f766e","#c2410c"],["#374151","#2563eb"],["#be185d","#065f46"],["#1e3a8a","#78350f"],["#4b5563","#b91c1c"]];
  const shape = {
    Jersey: "M30 8H40Q50 28 60 8H70Q68 32 80 40V92H20V40Q32 32 30 8Z",
    Shirt: "M36 8L18 16L6 66L18 69L27 38V94H73V38L82 69L94 66L82 16L64 8L50 16Z",
    Pants: "M30 6H70L76 94H56L50 36L44 94H24Z",
    "T-Shirt": "M32 10L10 22L18 40L28 35V92H72V35L82 40L90 22L68 10Q50 26 32 10Z"
  };

  products.length = 0;
  Object.keys(items).forEach((type, t) => items[type].split(",").forEach((s, n) => {
    const [name, design] = s.split(":");
    products.push({ name: name + " " + type, type: type, design: design, price: base[type] + n * 40, colors: pairs[(n + t * 3) % 10], sel: 0 });
  }));

  function art(p, i) {
    const c = p.colors[p.sel], d = shape[p.type];
    const tile = {
      checks: `<rect width="6" height="12" fill="#fff" opacity=".28"/><rect width="12" height="6" fill="#fff" opacity=".28"/><path d="M9 0V12M0 9H12" stroke="#000" opacity=".35" stroke-width=".8"/>`,
      stripes: `<rect width="3" height="12" fill="#fff" opacity=".55"/>`,
      dots: `<circle cx="3" cy="3" r="1.6" fill="#fff"/><circle cx="9" cy="9" r="1.6" fill="#fff"/>`
    }[p.design];
    const line = `fill="none" stroke="#000" stroke-opacity=".4" stroke-width="1"`;
    let extra = "";
    if (p.design === "band") extra += `<rect y="44" width="100" height="13" fill="#fff" opacity=".85" clip-path="url(#k${i})"/>`;
    if (p.design === "number") extra += `<text x="50" y="66" font-size="28" font-weight="bold" text-anchor="middle" fill="#fff">${(i % 10) + 7}</text>`;
    if (p.design === "logo") extra += `<circle cx="50" cy="48" r="11" fill="#fff"/><text x="50" y="52" font-size="11" font-weight="bold" text-anchor="middle" fill="#111">UT</text>`;
    if (p.design === "cargo") extra += `<path d="M28 46h14v18H28zM58 46h14v18H58zM28 51h14M58 51h14" ${line}/>`;
    if (p.type === "Shirt") extra += `<path d="M36 8L50 16L42 25ZM64 8L50 16L58 25Z" fill="#fff" stroke="#999"/><path d="M50 18V94M27 38V30M73 38V30" ${line}/>` +
      [32, 46, 60, 74, 86].map(y => `<circle cx="53" cy="${y}" r="1.5" fill="#fff" stroke="#555" stroke-width=".5"/>`).join("");
    if (p.type === "Pants") extra += `<path d="M30 13H70M50 13V36M34 13Q36 24 29 27M66 13Q64 24 71 27" ${line}/>`;
    if (p.type === "T-Shirt") extra += `<path d="M32 10Q50 26 68 10" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="3"/><path d="M28 35V26M72 35V26M28 87H72" ${line}/>`;
    if (p.type === "Jersey") extra += `<path d="M40 8Q50 28 60 8M70 8Q68 32 80 40M30 8Q32 32 20 40" fill="none" stroke="#fff" stroke-width="2.5"/>`;
    return `<svg viewBox="0 0 100 100"><defs>
      ${tile ? `<pattern id="t${i}" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="${c}"/>${tile}</pattern>` : ""}
      <linearGradient id="g${i}"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset=".45" stop-color="#fff" stop-opacity=".14"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient>
      <clipPath id="k${i}"><path d="${d}"/></clipPath></defs>
      <path d="${d}" fill="${tile ? `url(#t${i})` : c}"/><path d="${d}" fill="url(#g${i})"/>${extra}</svg>`;
  }

  window.show = function () {
    document.getElementById("tabs").innerHTML = ["All", "Jersey", "Shirt", "Pants", "T-Shirt"].map(k =>
      `<button class="${k === category ? "on" : ""}" onclick="pick('${k}')">${k}</button>`).join("");
    const text = document.getElementById("search").value.toLowerCase();
    document.getElementById("products").innerHTML = products.map((p, i) => {
      if ((category !== "All" && p.type !== category) || !p.name.toLowerCase().includes(text)) return "";
      return `<div class="card">${art(p, i)}<h3>${p.name}</h3><p><b>₹${p.price}</b></p>
        ${p.colors.map((c, n) => `<button class="dot ${n === p.sel ? "on" : ""}" style="background:${c}" onclick="setColor(${i},${n})"></button>`).join("")}
        <button class="add" onclick="add(${i})">Add to Cart</button></div>`;
    }).join("") || "<p>No products found</p>";
  };
  show();
})();


