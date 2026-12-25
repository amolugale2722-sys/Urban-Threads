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
