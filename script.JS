const products = [
    { id: 1, brand: 'NIKE', name: 'Air Force 1 Low', price: 285000 },
    { id: 2, brand: 'JORDAN', name: 'AJ1 High Chicago', price: 290000 },
    { id: 3, brand: 'ADIDAS', name: 'Samba OG', price: 275000 },
    { id: 4, brand: 'YEEZY', name: '350 V2 Onyx', price: 290000 },
    { id: 5, brand: 'NB', name: 'NB 550 White', price: 275000 },
    { id: 6, brand: 'NIKE', name: 'Dunk Low Panda', price: 270000 }
];

let cart = [];
const formatter = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 });

function renderProducts(filter = 'all') {
    const grid = document.getElementById('main-grid');
    grid.innerHTML = '';
    const filtered = filter === 'all' ? products : products.filter(p => p.brand === filter);
    
    filtered.forEach(p => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image">👟</div>
            <div class="product-brand">${p.brand}</div>
            <h3 class="product-name">${p.name}</h3>
            <div class="product-price-row">
                <span class="price-tag">${formatter.format(p.price)}</span>
                <button class="btn-add" onclick="addToCart(${p.id})">+</button>
            </div>`;
        grid.appendChild(card);
    });
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    cart.push(product);
    updateCartUI();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function updateCartUI() {
    const container = document.getElementById('cart-items-container');
    const totalCount = document.getElementById('cart-count');
    const totalPriceLabel = document.getElementById('cart-total-price');
    let total = 0;
    container.innerHTML = '';

    cart.forEach((item, index) => {
        total += item.price;
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `<div><h4>${item.name}</h4><p>${formatter.format(item.price)}</p></div>
                         <button onclick="removeFromCart(${index})" style="color:red; border:none; background:none; cursor:pointer;">&times;</button>`;
        container.appendChild(div);
    });
    totalCount.innerText = cart.length;
    totalPriceLabel.innerText = formatter.format(total);
}

// Sidebar Events
document.getElementById('btn-cart-toggle').addEventListener('click', () => document.getElementById('cart-sidebar').classList.add('active'));
document.getElementById('close-cart-sidebar').addEventListener('click', () => document.getElementById('cart-sidebar').classList.remove('active'));
document.getElementById('clear-cart').addEventListener('click', () => { cart = []; updateCartUI(); });

// Función de Factura y WhatsApp
function openContact() {
    if (cart.length === 0) return alert("Agrega productos al carrito primero");

    const overlay = document.createElement('div');
    overlay.id = 'contact-overlay';
    overlay.className = 'overlay-style';
    
    const fecha = new Date().toLocaleDateString();
    const total = document.getElementById('cart-total-price').innerText;
    let listaTexto = cart.map(p => `- ${p.brand} ${p.name}: ${formatter.format(p.price)}`).join("\n");
    
    const mensajeWa = `*FACTURA BOGOTENIS*\nFecha: ${fecha}\n\n${listaTexto}\n\n*TOTAL: ${total}*\n\n¿Cómo procedo con el pago?`;

    overlay.innerHTML = `
        <div class="contact-menu-card">
            <h2>Resumen de Compra</h2>
            <div style="text-align:left; background:#f8fafc; padding:15px; border-radius:10px; margin:20px 0; font-size:14px; border:1px solid #eee;">
                <p><strong>Fecha:</strong> ${fecha}</p><hr style="margin:10px 0; border:0; border-top:1px solid #ddd;">
                ${listaTexto.replace(/\n/g, "<br>")}
                <hr style="margin:10px 0; border:0; border-top:1px solid #ddd;">
                <strong>TOTAL: ${total}</strong>
            </div>
            <a href="https://wa.me/573505009302?text=${encodeURIComponent(mensajeWa)}" target="_blank" class="wa">Enviar Pedido a WhatsApp</a>
            <button onclick="document.getElementById('contact-overlay').remove()" class="btn-clear-cart" style="border-color:#ccc; color:#666;">Cerrar</button>
        </div>`;
    document.body.appendChild(overlay);
}

function filterShoes(brand) {
    document.querySelectorAll('.brand-filter-btn').forEach(btn => btn.classList.remove('active'));
    if(event) event.target.classList.add('active');
    renderProducts(brand);
}

window.onload = () => renderProducts('all');