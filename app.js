const $=s=>document.querySelector(s);let cart=JSON.parse(localStorage.getItem("urbanwear-cart")||"[]");let toastTimer;
const money=n=>"$"+n.toFixed(2);
function renderProducts(){const term=$("#search").value.trim().toLowerCase(),cat=$("#filter").value;const list=PRODUCTS.filter(p=>(cat==="All"||p.category===cat)&&(`${p.name} ${p.category}`).toLowerCase().includes(term));$("#products").innerHTML=list.length?list.map(p=>`<article class="product"><div class="product-photo">${p.tag?`<span class="label">${p.tag}</span>`:""}<img src="${p.image}" alt="${p.name}" loading="lazy"></div><div class="product-info"><span class="product-type">${p.category}</span><h3>${p.name}</h3><div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add" data-add="${p.id}" aria-label="Add ${p.name} to bag">+</button></div></div></article>`).join(""):'<p class="empty">No pieces found. Try another search.</p>'}
function save(){localStorage.setItem("urbanwear-cart",JSON.stringify(cart));renderCart();updateCount()}
function updateCount(){let n=cart.reduce((s,i)=>s+i.qty,0);$("#bag-count").textContent=n;$("#cart-items-count").textContent="("+n+")"}
function add(id){let item=cart.find(i=>i.id===id);item?item.qty++:cart.push({id,qty:1});save();toast("Added to your bag")}
function renderCart(){let list=$("#cart-list");if(!cart.length){list.innerHTML='<div class="empty">Your bag is waiting for something good.</div>'}else{list.innerHTML=cart.map(i=>{let p=PRODUCTS.find(x=>x.id===i.id);return `<div class="cart-line"><img src="${p.image}" alt=""><div class="line-info"><b>${p.name}</b><small>${money(p.price)} each</small><div class="qty"><button data-qty="${p.id}" data-delta="-1">−</button><span>${i.qty}</span><button data-qty="${p.id}" data-delta="1">+</button></div></div><b>${money(p.price*i.qty)}</b></div>`}).join("")}$("#subtotal").textContent=money(cart.reduce((s,i)=>s+PRODUCTS.find(p=>p.id===i.id).price*i.qty,0))}
function toast(msg){let t=$("#toast");t.textContent=msg;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),2200)}
function open(){ $("#cart").classList.add("open");$("#shade").classList.add("show")}
function close(){ $("#cart").classList.remove("open");$("#shade").classList.remove("show")}
$("#products").addEventListener("click",e=>{let b=e.target.closest("[data-add]");if(b)add(Number(b.dataset.add))});
$("#cart-list").addEventListener("click",e=>{let b=e.target.closest("[data-qty]");if(!b)return;let i=cart.find(x=>x.id===Number(b.dataset.qty));i.qty+=Number(b.dataset.delta);if(i.qty<1)cart=cart.filter(x=>x!==i);save()});
$("#search").addEventListener("input",renderProducts);$("#filter").addEventListener("change",renderProducts);
document.querySelectorAll("[data-jump]").forEach(a=>a.addEventListener("click",()=>{$("#filter").value=a.dataset.jump;renderProducts()}));
$("#open-cart").addEventListener("click",open);$("#close-cart").addEventListener("click",close);$("#shade").addEventListener("click",close);
$("#checkout").addEventListener("click",()=>toast(cart.length?"Demo checkout — no payment is processed":"Your bag is empty"));
$("#hamb").addEventListener("click",()=>$("#nav").classList.toggle("show"));
$("#focus-search").addEventListener("click",()=>{$("#search").focus();$("#shop").scrollIntoView({behavior:"smooth"})});
$("#newsletter-form").addEventListener("submit",e=>{e.preventDefault();toast("Thanks for joining UrbanWear!");e.target.reset()});
renderProducts();renderCart();updateCount();