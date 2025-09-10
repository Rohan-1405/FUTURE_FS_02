
const INR = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });

// Demo Products
const PRODUCTS = [
  {id:1, name:"Msi RTX 4090", price:129900, cat:"Graphic card", img:"https://m.media-amazon.com/images/I/71Cp5-y6TOL._SX679_.jpg", ai:true, desc:"High-level gaming with best budget."},
  {id:2, name:"Msi RTX 5060", price:129999, cat:"Graphic card", img:"https://m.media-amazon.com/images/I/719JKvFQciL.jpg", ai:false, desc:"Mid-level Gaming Ai Powered"},
  {id:3, name:"Gigabyte RTX 5060", price:129999, cat:"Graphic card", img:"https://i0.wp.com/computechstore.in/wp-content/uploads/2025/05/Gigabyte-GeForce-RTX-5060-GAMING-OC-Graphics-Card-5.jpg?fit=500%2C500&ssl=1", ai:false, desc:"AI Powered Oc Graphic card"},
  {id:4, name:"Msi RTX 5090", price:159999, cat:"Graphic card", img:"https://asset.msi.com/resize/image/global/product/product_17370916201066862fdd40c1684b21efd85a394ab1.png62405b38c58fe0f07fcef2367d8a9ba1/1024.png", ai:true, desc:"AI Latest OC Hight Level Gaming"},
  {id:5, name:"Gigabyte B660 Motherboard”", price:49900, cat:"Motherboard", img:"https://specials-images.forbesimg.com/imageserve/62457320a784b573c21e176f/960x0.jpg?cropX1=0&cropX2=1600&cropY1=236&cropY2=1376", ai:false, desc:"Mother board for mide level gaming pc's"},
  {id:6, name:"Asus Rog Z390 Motherboad", price:109999, cat:"Motherboard", img:"https://images-cdn.ubuy.co.in/63516afb3d1bee483a35d33c-asus-rog-strix-z390-e-gaming-motherboard.jpg", ai:true, desc:"God of Motherboards Asus rog strike"},
  {id:7, name:"Razer Huntsman Gaming Keyboard", price:6790, cat:"Accessories", img:"https://m.media-amazon.com/images/I/61rI1qxhC0L._SX679_.jpg", ai:true, desc:"Customisable RCB, Mechanicals Keys"},
  {id:8, name:"Logitech G502 Mouse", price:3900, cat:"Accessories", img:"https://www.thevaluestore.in/image/cache/wp/gj/2025/Logitech/Gaming-Mouse/g502-hero-1000x1000.webp", ai:false, desc:"High Performance Gaming Mouse With Rgb Lighting"},
  {id:9, name:"Razer BlackShark Wired Headset", price:4300, cat:"Accessories", img:"https://m.media-amazon.com/images/I/51vUMenoNkL._SX679_.jpg", ai:false, desc:"comfortable foam for ears fit"},
  {id:10, name:"ANT Esports VS400L Power Supply", price:1299, cat:"Power supply", img:"https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSeSD-qTmPzOMN_Djlsf9TOZmPGBQp3by0BP6ghIjfXyCINmI7xBWrdn8q-_CUNxTc9ZrTrS4nww_OkxZx-Vs8t5jKg3WpHXNjH5-54ZcHJo-29Fxs_vLzh", ai:false, desc:"80 PLus Bronze Certified"},
  {id:11, name:"Cooler Master 450W", price:1599, cat:"Power supply", img:"https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcS36991SpMwv1N0uzQY5plpxLmQtyJIClZjrT7PldqEKCjLD3OT-ZDYLYCKbuCQ8-Sz4JxzTXTQekfPDLMFbYcddW-hYuTHLOJnqUtkWeOVI45e5Vcm0kgoMA", ai:false, desc:"80 PLus Bronze Certified"},
  {id:12, name:"ANT Esports Crystal X11 Mid-Tower Cabinet", price:6900, cat:"Cabinet", img:"https://vishalperipherals.com/cdn/shop/files/811Ovx6G3HL._SL1500__1.jpg?v=1734879294", ai:false, desc:"Control RGB For Fans and Transparent Look"},
];

// ---------- State ----------
let cart = JSON.parse(localStorage.getItem('ek_cart') || '[]');
const qs = (s) => document.querySelector(s);
const qsa = (s) => [...document.querySelectorAll(s)];

// ---------- Init ----------
document.addEventListener('DOMContentLoaded', () => {
  renderCategories();
  renderGrid(PRODUCTS);
  renderAIStrip(PRODUCTS.filter(p => p.ai));

  qs('#cartBtn').addEventListener('click', openCart);
  qs('#closeCart').addEventListener('click', closeCart);
  qs('#clearBtn').addEventListener('click', clearCart);
  qs('#checkoutBtn').addEventListener('click', openCheckout);
  qs('#closeCheckout').addEventListener('click', closeCheckout);
  qs('#aiPickBtn').addEventListener('click', () => smoothScroll('#trending'));

  qs('#searchInput').addEventListener('input', applyFilters);
  qs('#categorySelect').addEventListener('change', applyFilters);
  qs('#sortLowHigh').addEventListener('click', () => { sortMode='asc'; applyFilters(); });
  qs('#sortHighLow').addEventListener('click', () => { sortMode='desc'; applyFilters(); });
  qs('#checkoutForm').addEventListener('submit', placeOrder);
  qs('#themeToggle').addEventListener('click', toggleTheme);

  updateCartIndicator();
});

let sortMode = null;

// function renderCategories(){
//   const cats = ['all', ...new Set(PRODUCTS.map(p => p.cat))];
//   const sel = qs('#categorySelect');
//   sel.innerHTML = cats.map(c => `<option value="${c}">${c}</option>`).join('');
// }

function renderCategories(){
  const cats = ['all','Graphic card','Motherboard','Accessories','Power supply','Cabinet'];
  const sel = qs('#categorySelect');
  sel.innerHTML = cats.map(c => `<option value="${c}">${c}</option>`).join('');
}


function applyFilters(){
  const q = qs('#searchInput').value.trim().toLowerCase();
  const cat = qs('#categorySelect').value;
  let list = PRODUCTS.filter(p => (cat === 'all' || p.cat === cat) && (p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q)));
  if (sortMode === 'asc') list.sort((a,b)=>a.price-b.price);
  if (sortMode === 'desc') list.sort((a,b)=>b.price-a.price);
  renderGrid(list);
}

function renderGrid(list){
  const grid = qs('#grid');
  grid.innerHTML = list.map(p => `
    <article class="card p-4 flex flex-col">
      <div class="relative">
        <img src="${p.img}" alt="${p.name}" class="w-full h-48 object-cover rounded-xl border border-slate-200"/>
        ${p.ai ? `<span class="badge-ai absolute top-3 left-3">AI Pick</span>` : ''}
      </div>
      <h3 class="mt-3 font-bold text-lg">${p.name}</h3>
      <p class="text-sm text-slate-600">${p.desc}</p>
      <div class="mt-3 flex items-center justify-between">
        <span class="text-xl font-extrabold">${INR.format(p.price)}</span>
        <button class="h-10 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold" data-add="${p.id}">
          <i class="fa-solid fa-cart-plus mr-1"></i>Add
        </button>
      </div>
    </article>
  `).join('');

  qsa('[data-add]').forEach(btn => btn.addEventListener('click', (e)=>{
    const id = +e.currentTarget.dataset.add;
    const item = PRODUCTS.find(x=>x.id===id);
    addToCart(item);
  }));
}

function renderAIStrip(list){
  const wrap = qs('#aiStrip');
  wrap.innerHTML = list.map(p => `
    <button class="inline-flex items-center gap-3 bg-white rounded-xl border border-slate-200 px-3 py-2 mr-3 hover:bg-slate-50" data-add="${p.id}">
      <img src="${p.img}" class="w-10 h-10 object-cover rounded-lg border border-slate-200"/>
      <span class="text-sm font-semibold">${p.name}</span>
      <span class="text-xs text-slate-600">${INR.format(p.price)}</span>
      <i class="fa-solid fa-plus text-slate-500"></i>
    </button>
  `).join('');
  qsa('#aiStrip [data-add]').forEach(btn => btn.addEventListener('click', (e)=>{
    const id = +e.currentTarget.dataset.add;
    const item = PRODUCTS.find(x=>x.id===id);
    addToCart(item);
  }));
}

// ---------- Cart ----------
function addToCart(product){
  const found = cart.find(i => i.id === product.id);
  if(found) found.qty += 1; else cart.push({...product, qty:1});
  persistCart();
  showToast(`${product.name} added to cart`);
  updateCartIndicator();
  renderCart();
}

function removeFromCart(id){
  cart = cart.filter(i=>i.id!==id);
  persistCart(); renderCart(); updateCartIndicator();
}

function changeQty(id, delta){
  const it = cart.find(i=>i.id===id);
  if(!it) return;
  it.qty += delta;
  if(it.qty <= 0) return removeFromCart(id);
  persistCart(); renderCart(); updateCartIndicator();
}

function persistCart(){ localStorage.setItem('ek_cart', JSON.stringify(cart)); }

function cartTotal(){
  return cart.reduce((sum, i)=> sum + i.price * i.qty, 0);
}

function updateCartIndicator(){
  const count = cart.reduce((n,i)=>n+i.qty,0);
  const el = qs('#cartCount');
  if(count > 0) { el.textContent = count; el.classList.remove('hidden'); }
  else el.classList.add('hidden');
}

function renderCart(){
  const list = qs('#cartItems');
  if(!list) return;
  if(cart.length === 0){
    list.innerHTML = `<div class="text-center text-slate-500 py-10">
      <i class="fa-solid fa-bag-shopping text-5xl text-slate-300"></i>
      <p class="mt-2">Your cart is empty.</p>
    </div>`;
  } else {
    list.innerHTML = cart.map(i => `
      <div class="flex items-center gap-3 border border-slate-200 rounded-xl p-3">
        <img src="${i.img}" class="w-16 h-16 rounded-lg object-cover border border-slate-200"/>
        <div class="flex-1">
          <div class="font-semibold">${i.name}</div>
          <div class="text-sm text-slate-600">${INR.format(i.price)}</div>
        </div>
        <div class="flex items-center">
          <button class="h-8 w-8 rounded-lg border" onclick="changeQty(${i.id},-1)">-</button>
          <span class="w-8 text-center">${i.qty}</span>
          <button class="h-8 w-8 rounded-lg border" onclick="changeQty(${i.id},1)">+</button>
        </div>
        <button class="ml-2 text-rose-600" onclick="removeFromCart(${i.id})"><i class="fa-solid fa-trash"></i></button>
      </div>
    `).join('');
  }
  qs('#cartTotal').textContent = INR.format(cartTotal());
}

function clearCart(){
  cart = [];
  persistCart(); renderCart(); updateCartIndicator();
}

function openCart(){
  renderCart();
  qs('#cartDrawer').style.pointerEvents = 'auto';
  qs('#cartOverlay').classList.add('show');
  qs('#cartPanel').classList.add('show');
}
function closeCart(){
  qs('#cartOverlay').classList.remove('show');
  qs('#cartPanel').classList.remove('show');
  setTimeout(()=>qs('#cartDrawer').style.pointerEvents = 'none', 300);
}

// ---------- Checkout ----------
function openCheckout(){ qs('#checkoutModal').classList.remove('hidden'); }
function closeCheckout(){ qs('#checkoutModal').classList.add('hidden'); }

function placeOrder(e){
  e.preventDefault();
  if(cart.length === 0) { alert('Your cart is empty.'); return; }
  const total = INR.format(cartTotal());
  alert(`Order placed! Total: ${total}\\n(Checkout is simulated.)`);
  clearCart();
  closeCheckout();
  closeCart();
}

// ---------- UX ----------
let toastTimer;
function showToast(msg){
  const t = qs('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>t.classList.remove('show'), 1800);
}
function smoothScroll(hash){
  const el = document.querySelector(hash);
  if(el) el.scrollIntoView({ behavior:'smooth', block:'start' });
}

// ---------- Theme ----------
function toggleTheme(){
  document.documentElement.classList.toggle('dark');
}
