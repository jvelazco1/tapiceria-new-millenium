// ==========================================
// BASE DE DATOS Y LÓGICA — TAPICERÍA NEW MILLENIUM (WORDPRESS)
// ==========================================

const TNM_BASE = (window.TNM_DATA && window.TNM_DATA.themeUri) ? window.TNM_DATA.themeUri : '.';
const TNM_PHONE = (window.TNM_DATA && window.TNM_DATA.phoneWa) ? window.TNM_DATA.phoneWa : '584121680803';
const imgPath = (file) => `${TNM_BASE}/assets/ig/${file}`;

const PRODUCTS = [
  {
    id: 'tnm-sofa-sala',
    name: 'Retapizado Juego de Muebles Sala (3-2-1)',
    category: 'muebles',
    price: 280.00,
    badge: 'Hogar Popular',
    image: imgPath('tnm_10.jpg'),
    description: 'Renovación completa de sofás 3 puestos, 2 puestos y poltrona en lino, chenille o semicuero con nivelación interna.',
    specs: ['Lino, Microfibra o Semicuero', 'Refuerzo de cinchas y madera', 'Cojines decorativos incluidos', 'Toma de medidas en Maracaibo']
  },
  {
    id: 'tnm-poltrona-patchwork',
    name: 'Tapizado de Poltrona Clásica / Capitoné',
    category: 'muebles',
    price: 85.00,
    badge: 'Artesanal',
    image: imgPath('tnm_06.jpg'),
    description: 'Restauración artística de poltronas y butacas individuales (lisas, capitoné o patchwork a pedido).',
    specs: ['Tela seleccionada o combinación', 'Espuma nueva en asiento', 'Costura doble pespunte', 'Entrega en La Victoria']
  },
  {
    id: 'tnm-chaise-longue',
    name: 'Tapizado Chaise Longue / Seccional en L',
    category: 'muebles',
    price: 240.00,
    badge: 'Diseño Moderno',
    image: imgPath('tnm_07.jpg'),
    description: 'Acabado impecable en muebles modulares y seccionales en L con telas antimanchas de alto tráfico.',
    specs: ['Patronaje exacto sin arrugas', 'Microfibra antifluido opcional', 'Limpieza y ajuste de patas', 'Muestrario de tonos']
  },
  {
    id: 'tnm-comedor-sillas',
    name: 'Juego de 6 Sillas de Comedor Tapizadas',
    category: 'muebles',
    price: 90.00,
    badge: 'Combo Hogar',
    image: imgPath('tnm_09.jpg'),
    description: 'Retapizado de asiento y espaldar para 6 sillas de comedor con goma espuma firme y tela lavable.',
    specs: ['6 asientos + espaldares', 'Espuma de alta densidad', 'Fácil limpieza', 'Hilo nylon reforzado']
  },
  {
    id: 'tnm-auto-diamante',
    name: 'Tapicería Automotriz Costura Diamante (5 Puestos)',
    category: 'vehiculos',
    price: 260.00,
    badge: 'Más Pedido',
    image: imgPath('aev_01.jpg'),
    description: 'Tapizado completo de butacas delanteras, banca trasera y cabeceros en semicuero automotriz con acolchado diamante.',
    specs: ['Semicuero automotriz UV', 'Acolchado rombo / diamante', 'Hilo de contraste a elegir', 'Reparación leve de espuma']
  },
  {
    id: 'tnm-auto-bitono',
    name: 'Tapizado Automotriz Bitono Negro / Camel',
    category: 'vehiculos',
    price: 230.00,
    badge: 'Estilo Agencia',
    image: imgPath('aev_00.jpg'),
    description: 'Combinación deportiva de dos colores adaptada al diseño interior original de tu carro o camioneta.',
    specs: ['Patrón original OEM', 'Doble costura lateral', 'Cabezales combinados', 'Garantía de ajuste']
  },
  {
    id: 'tnm-techo-parasoles',
    name: 'Tapizado de Techo + Par de Parasoles Automotriz',
    category: 'vehiculos',
    price: 75.00,
    badge: 'Reparación Rápida',
    image: imgPath('aev_04.webp'),
    description: 'Solución definitiva para techos descolgados: limpieza de concha, adhesivo alta temperatura y tela automotriz nueva.',
    specs: ['Tela automotriz foamizada', 'Incluye 2 parasoles', 'Adhesivo resistente al calor', 'Acabado sin bolsas']
  },
  {
    id: 'tnm-panos-puerta',
    name: 'Juego de 4 Paños de Puertas + Consolas',
    category: 'vehiculos',
    price: 75.00,
    badge: 'Detalle Interior',
    image: imgPath('aev_02.webp'),
    description: 'Tapizado exacto de insertos de puertas, apoyabrazos centrales y guanteras combinadas con tus asientos.',
    specs: ['4 paneles de puerta', 'Termosellado y perfilado limpio', 'Combinable con butacas', 'Incluye apoyabrazos']
  },
  {
    id: 'tnm-asiento-moto',
    name: 'Tapizado Antideslizante Asiento de Moto',
    category: 'motos',
    price: 25.00,
    badge: 'Mismo Día',
    image: imgPath('aev_07.webp'),
    description: 'Forrado de asiento de motocicleta con lona antideslizante impermeable y ajuste ergonómico de espuma.',
    specs: ['Material impermeable antideslizante', 'Costura sellada', 'Nivelación de goma', 'Entrega rápida']
  },
  {
    id: 'tnm-cojines-nautica',
    name: 'Cojines Náuticos para Lancha / Moto de Agua',
    category: 'motos',
    price: 110.00,
    badge: 'Náutica UV',
    image: imgPath('aev_06.webp'),
    description: 'Tapicería marina curva resistente a salitre, sol directo y humedad para embarcaciones o vehículos recreativos.',
    specs: ['Vinil náutico filtro UV', 'Espuma drenante', 'Hilo nylon marino', 'Medidas personalizadas']
  },
  {
    id: 'tnm-banca-acanalada',
    name: 'Tapizado Banca Acanalada Retro / Comercial',
    category: 'motos',
    price: 95.00,
    badge: 'Personalizado',
    image: imgPath('aev_10.jpg'),
    description: 'Confección acanalada clásica para bancas de locales comerciales, barberías o camionetas pickup clásicas.',
    specs: ['Costura acanalada vertical', 'Semicuero uso rudo', 'Base reforzada', 'Colores corporativos']
  },
  {
    id: 'tnm-bolso-cuero',
    name: 'Bandolera / Pechera de Cuero y Semicuero',
    category: 'accesorios',
    price: 35.00,
    badge: 'Artesanal',
    image: imgPath('aev_03.webp'),
    description: 'Bolso cruzado confeccionado en nuestro taller con cierres reforzados, múltiples bolsillos y correa graduable.',
    specs: ['Cuero / semicuero seleccionado', 'Cierres metálicos gruesos', 'Forro interno lavable', 'Diseño a medida']
  },
  {
    id: 'tnm-cartera-tote',
    name: 'Reparación y Restauración de Carteras / Bolsos',
    category: 'accesorios',
    price: 18.00,
    badge: 'Express',
    image: imgPath('aev_08.jpg'),
    description: 'Cambio de asas de cuero, reemplazo de cierres dañados, ajuste de hebillas y renovación de esquinas.',
    specs: ['Asas en cuero real', 'Cremalleras de alta duración', 'Refuerzo de costuras', 'Presupuesto por foto']
  },
  {
    id: 'tnm-forro-palanca',
    name: 'Forro de Palanca y Freno de Mano en Semicuero',
    category: 'accesorios',
    price: 15.00,
    badge: 'Accesorio Auto',
    image: imgPath('aev_12.jpg'),
    description: 'Fuelle a medida para palanca de cambios y freno de mano con hilo al color de tu tablero.',
    specs: ['Patronaje según vehículo', 'Hilo contraste opcional', 'Fácil instalación', 'Material anti-cuarteo']
  },
  {
    id: 'tnm-bolso-tricolor',
    name: 'Cartera Bandolera Artesanal Tricolor',
    category: 'accesorios',
    price: 28.00,
    badge: 'Edición Taller',
    image: imgPath('tnm_02.webp'),
    description: 'Cartera de uso diario en combinación elegante con herrajes resistentes y costura fina.',
    specs: ['Combinación personalizada', 'Cierre seguro', 'Liviana y resistente', 'Hecha en Maracaibo']
  },
  {
    id: 'tnm-asiento-coral',
    name: 'Tapicería Especial Color a Pedido',
    category: 'vehiculos',
    price: 195.00,
    badge: 'Sobre Pedido',
    image: imgPath('tnm_01.jpg'),
    description: 'Personalización en tonos terracota, rojo vino, beige o gris con canaletas acolchadas de confort.',
    specs: ['Tonos exclusivos del muestrario', 'Canaletas ergonómicas', 'Acabado limpio', 'Asesoría directa']
  }
];

let currentCategory = 'all';
let searchQuery = '';
let cart = JSON.parse(localStorage.getItem('tnm_cart') || '[]');

function filterCatalog(category) {
  currentCategory = category;
  document.querySelectorAll('.cat-btn').forEach(btn => {
    const isCat = btn.getAttribute('data-category') === category;
    btn.className = isCat
      ? 'cat-btn active-cat bg-brand-cyan text-slate-950 font-bold text-xs px-3.5 py-2 rounded-xl transition-all shrink-0 cursor-pointer'
      : 'cat-btn bg-slate-900 hover:bg-slate-800 text-slate-300 font-semibold text-xs px-3.5 py-2 rounded-xl border border-slate-800 transition-all shrink-0 cursor-pointer';
  });
  renderProducts();
}

function getWhatsAppProductUrl(product) {
  const msg = `Hola Tapicería New Millenium, me interesa: *${product.name}* (Ref: $${product.price.toFixed(2)}). ¿Disponibilidad para evaluar o agendar en Maracaibo?`;
  return `https://wa.me/${TNM_PHONE}?text=${encodeURIComponent(msg)}`;
}

function renderProducts() {
  const grid = document.getElementById('productsGrid');
  const noRes = document.getElementById('noResults');
  const clearBtn = document.getElementById('clearSearchBtn');
  const feedbackEl = document.getElementById('searchResultFeedback');
  if (!grid || !noRes) return;

  const q = searchQuery.toLowerCase().trim();
  if (clearBtn) clearBtn.classList.toggle('hidden', q.length === 0);

  const filtered = PRODUCTS.filter(p => {
    const matchCat = currentCategory === 'all' || p.category === currentCategory;
    const matchSearch = !q || p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.specs.some(s => s.toLowerCase().includes(q));
    return matchCat && matchSearch;
  });

  if (feedbackEl) {
    if (q.length > 0) {
      feedbackEl.textContent = `${filtered.length} ${filtered.length === 1 ? 'resultado encontrado' : 'resultados encontrados'} para "${searchQuery.trim()}"`;
      feedbackEl.classList.remove('hidden');
    } else {
      feedbackEl.classList.add('hidden');
    }
  }

  if (filtered.length === 0) {
    grid.innerHTML = '';
    noRes.classList.remove('hidden');
    return;
  }

  noRes.classList.add('hidden');
  grid.innerHTML = filtered.map(product => `
    <div class="reveal-item bg-brand-card border border-slate-800/90 hover:border-cyan-500/60 rounded-2xl overflow-hidden flex flex-col justify-between transition-all hover:shadow-xl hover:shadow-cyan-950/40 group">
      <div>
        <div onclick="openProductModal('${product.id}')" class="relative aspect-[4/3] bg-slate-900 overflow-hidden cursor-pointer">
          <img src="${product.image}" alt="${product.name}" loading="lazy" decoding="async" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-95">
          <span class="absolute top-2.5 left-2.5 bg-slate-950/85 border border-slate-700 text-brand-cyan text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full backdrop-blur-sm">${product.badge}</span>
          <div class="absolute bottom-2 right-2 bg-slate-950/80 text-white text-[10px] px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
            <i data-lucide="maximize-2" class="w-3 h-3 text-brand-cyan"></i> Ver detalle
          </div>
        </div>
        <div class="p-4 space-y-2">
          <h3 onclick="openProductModal('${product.id}')" class="text-sm font-bold text-white leading-snug group-hover:text-brand-cyan transition-colors cursor-pointer">${product.name}</h3>
          <p class="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">${product.description}</p>
        </div>
      </div>
      <div class="p-4 pt-0 space-y-3">
        <div class="flex items-baseline justify-between pt-2.5 border-t border-slate-800/80">
          <span class="text-[11px] text-slate-500 font-mono">Desde</span>
          <span class="text-xl font-black text-white font-mono">$${product.price.toFixed(2)}</span>
        </div>
        <div class="grid grid-cols-2 gap-2">
          <button type="button" onclick="addToCart('${product.id}')" class="bg-slate-800 hover:bg-slate-700 text-white font-bold py-2 rounded-xl text-xs flex items-center justify-center gap-1 transition-all cursor-pointer active:scale-95">
            <i data-lucide="shopping-cart" class="w-3.5 h-3.5 text-brand-cyan"></i> Carrito
          </button>
          <a href="${getWhatsAppProductUrl(product)}" target="_blank" class="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-2 rounded-xl text-xs flex items-center justify-center gap-1 transition-all">
            <i data-lucide="message-circle" class="w-3.5 h-3.5"></i> Pedir
          </a>
        </div>
      </div>
    </div>
  `).join('');

  if (typeof lucide !== 'undefined') lucide.createIcons();
  observeNewReveals();
}

// ==========================================
// CARRITO Y PRESUPUESTO BCV
// ==========================================
function updateCartBadge() {
  const badge = document.getElementById('cartCountBadge');
  if (!badge) return;
  const totalCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  badge.textContent = totalCount;
}

function saveCart() {
  localStorage.setItem('tnm_cart', JSON.stringify(cart));
  updateCartBadge();
  renderCartDrawer();
}

function addToCart(productId, quantity = 1) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  const existing = cart.find(item => item.id === productId);
  if (existing) existing.quantity += quantity;
  else cart.push({ id: product.id, name: product.name, price: product.price, image: product.image, quantity });
  saveCart();
  showToast(`Agregado: ${product.name}`);
}

function updateCartQuantity(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.quantity += delta;
  if (item.quantity <= 0) cart = cart.filter(i => i.id !== productId);
  saveCart();
}

function removeFromCart(productId) {
  cart = cart.filter(i => i.id !== productId);
  saveCart();
}

function renderCartDrawer() {
  const container = document.getElementById('cartItemsList');
  const footer = document.getElementById('cartFooter');
  const totalEl = document.getElementById('cartTotalPrice');
  if (!container || !footer || !totalEl) return;

  if (cart.length === 0) {
    footer.classList.add('hidden');
    container.innerHTML = `
      <div class="text-center py-12 space-y-4">
        <div class="w-16 h-16 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center mx-auto text-slate-600">
          <i data-lucide="shopping-cart" class="w-8 h-8"></i>
        </div>
        <div class="space-y-1">
          <p class="text-white font-bold text-sm">Tu presupuesto está vacío</p>
          <p class="text-slate-400 text-xs px-4">Agrega un combo, servicio del catálogo o calcula tus asientos / muebles.</p>
        </div>
        <button type="button" onclick="closeCart()" class="text-xs bg-slate-800 hover:bg-slate-700 text-brand-cyan font-bold px-4 py-2 rounded-xl transition-colors cursor-pointer">Explorar Servicios</button>
      </div>
    `;
    if (typeof lucide !== 'undefined') lucide.createIcons();
    return;
  }

  footer.classList.remove('hidden');
  let total = 0;
  container.innerHTML = cart.map(item => {
    const subtotal = item.price * item.quantity;
    total += subtotal;
    return `
      <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-3 flex gap-3 items-center">
        <img src="${item.image}" alt="${item.name}" class="w-16 h-16 rounded-lg object-cover border border-slate-700 shrink-0">
        <div class="flex-1 min-w-0">
          <h4 class="text-xs font-bold text-white truncate">${item.name}</h4>
          <span class="text-xs font-mono text-brand-cyan font-bold block mt-0.5">$${subtotal.toFixed(2)}</span>
          <div class="flex items-center gap-2 mt-2">
            <button type="button" onclick="updateCartQuantity('${item.id}', -1)" class="w-6 h-6 rounded-md bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold cursor-pointer">-</button>
            <span class="text-xs font-mono text-white w-5 text-center">${item.quantity}</span>
            <button type="button" onclick="updateCartQuantity('${item.id}', 1)" class="w-6 h-6 rounded-md bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold cursor-pointer">+</button>
          </div>
        </div>
        <button type="button" onclick="removeFromCart('${item.id}')" class="p-1.5 text-slate-500 hover:text-red-400 transition-colors cursor-pointer">
          <i data-lucide="trash-2" class="w-4 h-4"></i>
        </button>
      </div>
    `;
  }).join('');

  totalEl.textContent = `$${total.toFixed(2)}`;
  updateCartBcvDisplay(total);
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

function getCartUsdTotal() {
  return cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
}

function updateCartBcvDisplay(totalOverride = null) {
  const rateInput = document.getElementById('bcvRateInput');
  const bsEl = document.getElementById('cartTotalBs');
  if (!bsEl) return;
  const usdTotal = totalOverride !== null ? totalOverride : getCartUsdTotal();
  const rate = rateInput ? parseFloat(rateInput.value) : 0;
  if (rate > 0 && usdTotal > 0) {
    const bsTotal = usdTotal * rate;
    bsEl.textContent = `Bs. ${bsTotal.toLocaleString('es-VE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    bsEl.className = 'text-xs font-mono font-bold text-emerald-400 text-right';
  } else {
    bsEl.textContent = 'Ingresa tasa para ver Bs.';
    bsEl.className = 'text-[11px] font-mono font-bold text-slate-500 text-right truncate';
  }
}

function openCart() {
  const drawer = document.getElementById('cartDrawer');
  if (!drawer) return;
  renderCartDrawer();
  drawer.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  const drawer = document.getElementById('cartDrawer');
  if (!drawer) return;
  drawer.classList.add('hidden');
  document.body.style.overflow = '';
}

function buildCartQuoteText() {
  const nameInput = document.getElementById('clientName');
  const clientName = nameInput ? nameInput.value.trim() : '';
  const sectorEl = document.getElementById('clientSector');
  const sector = sectorEl ? sectorEl.value : 'La Victoria / Maracaibo';
  const rateInput = document.getElementById('bcvRateInput');
  const bcvRate = rateInput ? parseFloat(rateInput.value) : 0;

  let msg = 'Hola *Tapicería New Millenium*, solicito presupuesto por estos servicios:\n\n';
  if (clientName) msg += `*Cliente:* ${clientName}\n`;
  msg += `*Sector:* ${sector}\n\n`;

  let total = 0;
  cart.forEach(item => {
    const sub = item.price * item.quantity;
    total += sub;
    msg += `• ${item.quantity}x ${item.name} — $${sub.toFixed(2)}\n`;
  });

  msg += `\n*TOTAL ESTIMADO:* $${total.toFixed(2)} USD`;
  if (bcvRate > 0) {
    const bsTotal = total * bcvRate;
    msg += `\n*Equivalente BCV (${bcvRate.toFixed(2)}):* Bs. ${bsTotal.toLocaleString('es-VE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }
  msg += '\n\nQuedo atento para enviar fotos o coordinar en el taller (La Victoria Av. 78).';
  return msg;
}

function checkoutViaWhatsApp() {
  if (cart.length === 0) return;
  const msg = buildCartQuoteText();
  window.open(`https://wa.me/${TNM_PHONE}?text=${encodeURIComponent(msg)}`, '_blank');
}

function copyQuoteToClipboard() {
  if (cart.length === 0) return;
  const text = buildCartQuoteText().replace(/\*/g, '');
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast('Presupuesto copiado al portapapeles')).catch(() => showToast('No se pudo copiar'));
  } else {
    showToast('Copiado no disponible en este navegador');
  }
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  const msgEl = document.getElementById('toastMsg');
  if (!toast || !msgEl) return;
  msgEl.textContent = msg;
  toast.classList.remove('translate-y-20', 'opacity-0', 'pointer-events-none');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => {
    toast.classList.add('translate-y-20', 'opacity-0', 'pointer-events-none');
  }, 2600);
}

// ==========================================
// PACKS / COMBOS
// ==========================================
const PACKS_DATA = {
  pack_sala: { id: 'pack-sala-321', name: 'Combo Sala Moderna (3-2-1) Tapizado Completo', price: 280.00, image: imgPath('tnm_04.webp') },
  pack_auto_diamante: { id: 'pack-auto-diamante', name: 'Combo Auto Ejecutivo Costura Diamante', price: 260.00, image: imgPath('aev_01.jpg') },
  pack_techo_puertas: { id: 'pack-techo-puertas', name: 'Combo Techo + 2 Parasoles + 4 Paños Puerta', price: 150.00, image: imgPath('aev_04.webp') },
  pack_moto_bolso: { id: 'pack-moto-bolso', name: 'Combo Asiento de Moto + Bolso Personalizado', price: 45.00, image: imgPath('aev_07.webp') }
};

function addPackToCart(packKey) {
  const pack = PACKS_DATA[packKey];
  if (!pack) return;
  const existing = cart.find(i => i.id === pack.id);
  if (existing) existing.quantity += 1;
  else cart.push({ id: pack.id, name: pack.name, price: pack.price, image: pack.image, quantity: 1 });
  saveCart();
  showToast(`Combo agregado: ${pack.name}`);
}

// ==========================================
// CENTRO UNIFICADO DE COTIZACIÓN (3 PESTAÑAS)
// ==========================================
function switchQuoteTab(tab, shouldScroll = false, instantScroll = false) {
  const tabs = document.querySelectorAll('.quote-tab-btn');
  const panels = document.querySelectorAll('.quote-panel');
  tabs.forEach(btn => {
    const active = btn.getAttribute('data-quote-tab') === tab;
    btn.setAttribute('aria-selected', active ? 'true' : 'false');
    btn.className = active
      ? 'quote-tab-btn py-3 px-3 sm:px-5 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all bg-gradient-to-r from-brand-blue to-brand-cyan text-slate-950 shadow-lg shadow-cyan-950/50 cursor-pointer'
      : 'quote-tab-btn py-3 px-3 sm:px-5 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all text-slate-400 hover:text-white hover:bg-slate-900 cursor-pointer';
  });

  panels.forEach(panel => {
    const active = panel.id === `quotePanel-${tab}`;
    panel.classList.toggle('hidden', !active);
    panel.classList.toggle('quote-panel-active', active);
  });

  if (shouldScroll) {
    const sec = document.getElementById('centro-cotizacion');
    if (sec) sec.scrollIntoView({ behavior: instantScroll ? 'instant' : 'smooth', block: 'start' });
  }
}

// TAB 1: MUEBLES
let muebleState = { tipo: 'sofa', tapiz: 'lino', espuma: 'conservar' };
const MUEBLE_BASE = {
  poltrona: { label: 'Poltrona / Silla Individual', mat: 45, labor: 40, img: imgPath('tnm_06.jpg') },
  sofa: { label: 'Sofá 2-3 Puestos', mat: 95, labor: 65, img: imgPath('tnm_04.webp') },
  juego: { label: 'Juego de Sala 3-2-1 / En L', mat: 175, labor: 105, img: imgPath('tnm_10.jpg') }
};
const TAPIZ_EXTRA = {
  lino: { label: 'Lino / Chenille', mult: 1.0 },
  semicuero: { label: 'Semicuero Premium', mult: 1.12 },
  antifluidos: { label: 'Microfibra Anti-Mascotas', mult: 1.22 }
};
const ESPUMA_EXTRA = {
  conservar: { label: 'Retapizado + Nivelación', add: 0 },
  nueva: { label: '+ Espuma Alta Densidad', add: 45 }
};

function selectMuebleTipo(tipo) {
  muebleState.tipo = tipo;
  document.querySelectorAll('.mueble-tipo-btn').forEach(b => {
    const on = b.dataset.tipo === tipo;
    b.className = on
      ? 'mueble-tipo-btn active-opt py-3 px-3 rounded-xl border-2 border-brand-cyan bg-cyan-950/40 text-white font-bold text-xs flex flex-col items-center gap-1 transition-all cursor-pointer'
      : 'mueble-tipo-btn py-3 px-3 rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 font-semibold text-xs flex flex-col items-center gap-1 transition-all cursor-pointer';
  });
  updateMuebleQuote();
}

function selectMuebleTapiz(tapiz) {
  muebleState.tapiz = tapiz;
  document.querySelectorAll('.mueble-tapiz-btn').forEach(b => {
    const on = b.dataset.tapiz === tapiz;
    b.className = on
      ? 'mueble-tapiz-btn active-opt py-3 px-3 rounded-xl border-2 border-brand-cyan bg-cyan-950/40 text-white text-left transition-all cursor-pointer'
      : 'mueble-tapiz-btn py-3 px-3 rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 text-left transition-all cursor-pointer';
  });
  updateMuebleQuote();
}

function selectMuebleEspuma(espuma) {
  muebleState.espuma = espuma;
  document.querySelectorAll('.mueble-espuma-btn').forEach(b => {
    const on = b.dataset.espuma === espuma;
    b.className = on
      ? 'mueble-espuma-btn active-opt py-3 px-3 rounded-xl border-2 border-brand-cyan bg-cyan-950/40 text-white text-left transition-all cursor-pointer'
      : 'mueble-espuma-btn py-3 px-3 rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 text-left transition-all cursor-pointer';
  });
  updateMuebleQuote();
}

function updateMuebleQuote() {
  const base = MUEBLE_BASE[muebleState.tipo];
  const tap = TAPIZ_EXTRA[muebleState.tapiz];
  const esp = ESPUMA_EXTRA[muebleState.espuma];
  const matPrice = Math.round(base.mat * tap.mult) + esp.add;
  const total = matPrice + base.labor;

  const titleEl = document.getElementById('muebleSummaryTitle');
  const imgEl = document.getElementById('muebleSummaryImg');
  const dtTap = document.getElementById('muebleDetailTapiz');
  const dtEsp = document.getElementById('muebleDetailEspuma');
  const matEl = document.getElementById('muebleMatPrice');
  const labEl = document.getElementById('muebleLaborPrice');
  const totEl = document.getElementById('muebleTotalPrice');
  const waBtn = document.getElementById('muebleWhatsAppQuoteBtn');

  if (titleEl) titleEl.textContent = `${base.label} en ${tap.label}`;
  if (imgEl) imgEl.src = base.img;
  if (dtTap) dtTap.innerHTML = `Tapiz seleccionado: <strong class="text-white">${tap.label}</strong>`;
  if (dtEsp) dtEsp.innerHTML = `Relleno: <strong class="text-white">${esp.label}</strong>`;
  if (matEl) matEl.textContent = `$${matPrice.toFixed(2)}`;
  if (labEl) labEl.textContent = `$${base.labor.toFixed(2)}`;
  if (totEl) totEl.textContent = `$${total.toFixed(2)}`;
  if (waBtn) {
    const msg = `Hola Tapicería New Millenium, coticé en la web:\n• Mueble: ${base.label}\n• Tapiz: ${tap.label}\n• Relleno: ${esp.label}\n• Total Referencial: $${total.toFixed(2)} USD.`;
    waBtn.href = `https://wa.me/${TNM_PHONE}?text=${encodeURIComponent(msg)}`;
  }
}

function addCurrentMuebleToCart() {
  const base = MUEBLE_BASE[muebleState.tipo];
  const tap = TAPIZ_EXTRA[muebleState.tapiz];
  const esp = ESPUMA_EXTRA[muebleState.espuma];
  const total = Math.round(base.mat * tap.mult) + esp.add + base.labor;
  const id = `custom-mueble-${muebleState.tipo}-${muebleState.tapiz}-${muebleState.espuma}`;
  const name = `Tapizado ${base.label} (${tap.label} / ${esp.label})`;
  const ex = cart.find(i => i.id === id);
  if (ex) ex.quantity += 1;
  else cart.push({ id, name, price: total, image: base.img, quantity: 1 });
  saveCart();
  showToast('Mueble agregado al presupuesto');
}

// TAB 2: AUTOS (SLIDER)
let autoStyle = 'clasico';
const AUTO_STYLE_RATES = {
  clasico: { label: 'Original Liso / Bitono', perSeat: 48, extra: 0 },
  diamante: { label: 'Acolchado Diamante', perSeat: 55, extra: 20 },
  premium: { label: 'Microperforado + 4 Puertas', perSeat: 58, extra: 65 }
};

function selectAutoStyle(style) {
  autoStyle = style;
  document.querySelectorAll('.auto-style-btn').forEach(b => {
    const on = b.dataset.autostyle === style;
    b.className = on
      ? 'auto-style-btn active-opt py-3 px-3 rounded-xl border-2 border-brand-cyan bg-cyan-950/40 text-white text-left transition-all cursor-pointer'
      : 'auto-style-btn py-3 px-3 rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 text-left transition-all cursor-pointer';
  });
  updateAutoCalculator();
}

function updateAutoCalculator() {
  const inp = document.getElementById('autoSeatsInput');
  const rng = document.getElementById('autoSeatsRange');
  if (!inp || !rng) return;
  const seats = Math.max(2, Math.min(15, parseInt(inp.value || '5', 10)));
  inp.value = seats;
  rng.value = seats;
  const pct = ((seats - 2) / (15 - 2)) * 100;
  rng.style.setProperty('--range-progress', `${pct}%`);

  const st = AUTO_STYLE_RATES[autoStyle];
  const total = (seats * st.perSeat) + st.extra;

  const titleEl = document.getElementById('autoSummaryTitle');
  const labelEl = document.getElementById('autoSeatsLabel');
  const subEl = document.getElementById('autoEstimatedSubtotal');
  const priceEl = document.getElementById('autoEstimatedPrice');
  const btnTxt = document.getElementById('autoSeatsBtnTxt');
  const waBtn = document.getElementById('autoWhatsAppBtn');

  if (titleEl) titleEl.textContent = `${seats} Puestos — ${st.label}`;
  if (labelEl) labelEl.textContent = `Tapizado de ${seats} puestos:`;
  if (subEl) subEl.textContent = `$${total.toFixed(2)}`;
  if (priceEl) priceEl.textContent = `$${total.toFixed(2)}`;
  if (btnTxt) btnTxt.textContent = seats;
  if (waBtn) {
    const msg = `Hola Tapicería New Millenium, deseo cotizar tapicería automotriz para *${seats} puestos* en acabado *${st.label}* (Ref: $${total.toFixed(2)} USD).`;
    waBtn.href = `https://wa.me/${TNM_PHONE}?text=${encodeURIComponent(msg)}`;
  }
}

function addCurrentAutoToCart() {
  const seats = parseInt(document.getElementById('autoSeatsInput')?.value || '5', 10);
  const st = AUTO_STYLE_RATES[autoStyle];
  const total = (seats * st.perSeat) + st.extra;
  const id = `custom-auto-${seats}-${autoStyle}`;
  const name = `Tapicería Automotriz (${seats} puestos - ${st.label})`;
  const ex = cart.find(i => i.id === id);
  if (ex) ex.quantity += 1;
  else cart.push({ id, name, price: total, image: imgPath('aev_01.jpg'), quantity: 1 });
  saveCart();
  showToast('Tapicería automotriz agregada');
}

function setupAutoCalculator() {
  const inp = document.getElementById('autoSeatsInput');
  const rng = document.getElementById('autoSeatsRange');
  if (!inp || !rng) return;
  inp.addEventListener('input', updateAutoCalculator);
  rng.addEventListener('input', () => {
    inp.value = rng.value;
    updateAutoCalculator();
  });
  updateAutoCalculator();
}

// TAB 3: MOTOS, TECHOS Y BOLSOS
let accState = { type: 'moto', finish: 'estandar' };
const ACC_CATALOG = {
  moto: { title: 'Asiento de Moto Antideslizante', badge: 'Entrega el mismo día', desc: 'Retapizado de silla de moto con forro antideslizante impermeable y ajuste de goma.', priceStd: 25, pricePers: 35, img: imgPath('aev_07.webp') },
  techo: { title: 'Techo Automotriz + 2 Parasoles', badge: 'Adhesivo Alta Temp.', desc: 'Saneamiento de concha, reemplazo de tela original y retapizado de ambos parasoles.', priceStd: 75, pricePers: 95, img: imgPath('aev_04.webp') },
  bolso: { title: 'Confección / Restauración de Bolso', badge: 'Marroquinería', desc: 'Bandolera o cartera a medida, o reparación de asas, cierres y forros en cuero/semicuero.', priceStd: 22, pricePers: 38, img: imgPath('aev_03.webp') },
  nautica: { title: 'Cojines Lancha / Forros Palanca', badge: 'Vinil Náutico UV', desc: 'Piezas curvas náuticas resistentes al sol y agua, más fuelle de palanca personalizado.', priceStd: 60, pricePers: 110, img: imgPath('aev_06.webp') }
};

function selectAccType(type) {
  accState.type = type;
  document.querySelectorAll('.acc-type-btn').forEach(b => {
    const on = b.id === `accType${type.charAt(0).toUpperCase()}${type.slice(1)}`;
    b.className = on
      ? 'acc-type-btn active-opt py-3.5 px-4 rounded-xl border-2 border-brand-cyan bg-cyan-950/40 text-white font-bold text-xs flex items-center gap-2 transition-all cursor-pointer'
      : 'acc-type-btn py-3.5 px-4 rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 font-semibold text-xs flex items-center gap-2 transition-all cursor-pointer';
  });
  updateAccQuote();
}

function selectAccFinish(finish) {
  accState.finish = finish;
  document.querySelectorAll('.acc-finish-btn').forEach(b => {
    const on = b.id === `accFinish${finish.charAt(0).toUpperCase()}${finish.slice(1)}`;
    b.className = on
      ? 'acc-finish-btn active-opt py-3 px-4 rounded-xl border-2 border-brand-cyan bg-cyan-950/40 text-white text-left transition-all cursor-pointer'
      : 'acc-finish-btn py-3 px-4 rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 text-left transition-all cursor-pointer';
  });
  updateAccQuote();
}

function updateAccQuote() {
  const item = ACC_CATALOG[accState.type];
  const price = accState.finish === 'personalizado' ? item.pricePers : item.priceStd;
  const finishTxt = accState.finish === 'personalizado' ? 'Personalizado Bitono / Acolchado' : 'Estándar / Original';

  const bEl = document.getElementById('accResultBadge');
  const iEl = document.getElementById('accResultImg');
  const tEl = document.getElementById('accResultTitle');
  const dEl = document.getElementById('accResultDesc');
  const pEl = document.getElementById('accResultPrice');
  const waBtn = document.getElementById('accWhatsAppBtn');

  if (bEl) bEl.textContent = item.badge;
  if (iEl) iEl.src = item.img;
  if (tEl) tEl.textContent = item.title;
  if (dEl) dEl.textContent = item.desc;
  if (pEl) pEl.textContent = `$${price.toFixed(2)}`;
  if (waBtn) {
    const msg = `Hola Tapicería New Millenium, me interesa: *${item.title}* (Acabado: ${finishTxt}, Ref: $${price.toFixed(2)} USD).`;
    waBtn.href = `https://wa.me/${TNM_PHONE}?text=${encodeURIComponent(msg)}`;
  }
}

function addCurrentAccToCart() {
  const item = ACC_CATALOG[accState.type];
  const price = accState.finish === 'personalizado' ? item.pricePers : item.priceStd;
  const id = `custom-acc-${accState.type}-${accState.finish}`;
  const name = `${item.title} (${accState.finish === 'personalizado' ? 'Personalizado' : 'Estándar'})`;
  const ex = cart.find(i => i.id === id);
  if (ex) ex.quantity += 1;
  else cart.push({ id, name, price, image: item.img, quantity: 1 });
  saveCart();
  showToast('Servicio agregado al presupuesto');
}

// ==========================================
// HERO CARRUSEL 4 SLIDES
// ==========================================
let currentSlideIndex = 0;
let carouselTimer = null;
const ROTATION_SPEED = 3200;

function showSlide(index) {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  if (!slides.length) return;
  currentSlideIndex = (index + slides.length) % slides.length;
  slides.forEach((s, i) => s.classList.toggle('hidden', i !== currentSlideIndex));
  dots.forEach((d, i) => {
    const fill = d.querySelector('.carousel-dot-fill');
    if (i === currentSlideIndex) {
      d.classList.remove('w-2.5', 'bg-slate-700');
      d.classList.add('w-9', 'bg-slate-800');
      if (fill) {
        fill.classList.remove('hidden');
        fill.style.animation = 'none';
        fill.offsetHeight;
        fill.style.animation = '';
      }
    } else {
      d.classList.remove('w-9', 'bg-slate-800');
      d.classList.add('w-2.5', 'bg-slate-700');
      if (fill) fill.classList.add('hidden');
    }
  });
}

function nextSlide() { showSlide(currentSlideIndex + 1); }
function prevSlide() { showSlide(currentSlideIndex - 1); }

function startCarousel() {
  clearInterval(carouselTimer);
  carouselTimer = setInterval(nextSlide, ROTATION_SPEED);
}

function setupCarousel() {
  const container = document.getElementById('heroBanner');
  const prevBtn = document.getElementById('prevSlideBtn');
  const nextBtn = document.getElementById('nextSlideBtn');
  if (!container) return;
  if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); startCarousel(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); startCarousel(); });
  container.addEventListener('mouseenter', () => { clearInterval(carouselTimer); container.classList.add('hero-paused'); });
  container.addEventListener('mouseleave', () => { container.classList.remove('hero-paused'); startCarousel(); });
  showSlide(0);
  startCarousel();
}

// ==========================================
// LIGHTBOX TRABAJOS REALES
// ==========================================
let trabajosData = [];
let currentLightboxIdx = 0;

function renderTrabajoLightbox() {
  const t = trabajosData[currentLightboxIdx];
  if (!t) return;
  const img = document.getElementById('lightboxImg');
  const badge = document.getElementById('lightboxBadge');
  const counter = document.getElementById('lightboxCounter');
  const title = document.getElementById('lightboxTitle');
  const desc = document.getElementById('lightboxDesc');
  const waBtn = document.getElementById('lightboxWhatsAppBtn');
  if (img) img.src = t.src;
  if (badge) badge.textContent = t.badge;
  if (counter) counter.textContent = `${currentLightboxIdx + 1} / ${trabajosData.length}`;
  if (title) title.textContent = t.title;
  if (desc) desc.textContent = t.desc;
  if (waBtn) {
    const msg = `Hola Tapicería New Millenium, vi su trabajo "${t.title}" y me gustaría cotizar uno similar.`;
    waBtn.href = `https://wa.me/${TNM_PHONE}?text=${encodeURIComponent(msg)}`;
  }
}

function openTrabajoLightbox(index) {
  const modal = document.getElementById('trabajoLightboxModal');
  if (!modal || !trabajosData.length) return;
  currentLightboxIdx = index;
  renderTrabajoLightbox();
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

function closeTrabajoLightbox() {
  const modal = document.getElementById('trabajoLightboxModal');
  if (!modal) return;
  modal.classList.add('hidden');
  document.body.style.overflow = '';
}

function nextTrabajoLightbox() {
  currentLightboxIdx = (currentLightboxIdx + 1) % trabajosData.length;
  renderTrabajoLightbox();
}

function prevTrabajoLightbox() {
  currentLightboxIdx = (currentLightboxIdx - 1 + trabajosData.length) % trabajosData.length;
  renderTrabajoLightbox();
}

function setupTrabajosLightbox() {
  const cards = document.querySelectorAll('#trabajosGrid > div');
  trabajosData = Array.from(cards).map((card, idx) => {
    const img = card.querySelector('img');
    const badge = card.querySelector('span');
    const title = card.querySelector('h3');
    const desc = card.querySelector('p');
    card.classList.add('cursor-pointer');
    card.addEventListener('click', () => openTrabajoLightbox(idx));
    return {
      src: img ? img.src : '',
      badge: badge ? badge.textContent.trim() : 'Taller',
      title: title ? title.textContent.trim() : '',
      desc: desc ? desc.textContent.trim() : ''
    };
  });
}

// ==========================================
// MODAL DETALLE PRODUCTO
// ==========================================
function openProductModal(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  const modal = document.getElementById('productDetailModal');
  if (!product || !modal) return;
  document.getElementById('modalProductImg').src = product.image;
  document.getElementById('modalProductCategory').textContent = product.badge;
  document.getElementById('modalProductName').textContent = product.name;
  document.getElementById('modalProductPrice').textContent = `$${product.price.toFixed(2)}`;
  document.getElementById('modalProductDesc').textContent = product.description;
  document.getElementById('modalProductSpecs').innerHTML = product.specs.map(s => `<div class="flex items-center gap-2"><i data-lucide="check" class="w-3.5 h-3.5 text-emerald-400 shrink-0"></i><span>${s}</span></div>`).join('');
  document.getElementById('modalAddToCartBtn').onclick = () => { addToCart(product.id); closeProductModal(); };
  document.getElementById('modalWhatsAppBtn').href = getWhatsAppProductUrl(product);
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

function closeProductModal() {
  const modal = document.getElementById('productDetailModal');
  if (!modal) return;
  modal.classList.add('hidden');
  document.body.style.overflow = '';
}

// ==========================================
// COMPARADOR CALIDAD + INSPECCIÓN + FAQ + SCROLL
// ==========================================
function switchCalidadMobileTab(tab) {
  const cardInmosec = document.getElementById('calidadCardInmosec');
  const cardInformal = document.getElementById('calidadCardInformal');
  const btnInmosec = document.getElementById('calidadTabInmosec');
  const btnInformal = document.getElementById('calidadTabInformal');
  if (!cardInmosec || !cardInformal || !btnInmosec || !btnInformal) return;

  const showInmosec = tab !== 'informal';
  cardInmosec.classList.toggle('hidden', !showInmosec);
  cardInmosec.classList.toggle('flex', showInmosec);
  cardInformal.classList.toggle('hidden', showInmosec);
  cardInformal.classList.toggle('flex', !showInmosec);

  btnInmosec.className = showInmosec
    ? 'flex-1 py-2.5 px-3 rounded-lg text-xs font-bold bg-brand-cyan text-slate-950 transition-all flex items-center justify-center gap-1.5 cursor-pointer'
    : 'flex-1 py-2.5 px-3 rounded-lg text-xs font-bold text-slate-400 hover:text-cyan-300 transition-all flex items-center justify-center gap-1.5 cursor-pointer';
  btnInformal.className = !showInmosec
    ? 'flex-1 py-2.5 px-3 rounded-lg text-xs font-bold bg-red-600 text-white transition-all flex items-center justify-center gap-1.5 cursor-pointer'
    : 'flex-1 py-2.5 px-3 rounded-lg text-xs font-bold text-slate-400 hover:text-red-300 transition-all flex items-center justify-center gap-1.5 cursor-pointer';
}

function setupCalidadComparator() {
  const informalCard = document.getElementById('calidadCardInformal');
  const inmosecCard = document.getElementById('calidadCardInmosec');
  if (!informalCard || !inmosecCard) return;

  const leftItems = Array.from(informalCard.querySelectorAll('ul > li'));
  const rightItems = Array.from(inmosecCard.querySelectorAll('ul > li'));
  const allItems = [...leftItems, ...rightItems];

  const clearPair = () => allItems.forEach(i => i.classList.remove('calidad-row-active', 'calidad-row-dimmed'));
  const highlightPair = (idx) => allItems.forEach(i => {
    const match = i.dataset.pair === String(idx);
    i.classList.toggle('calidad-row-active', match);
    i.classList.toggle('calidad-row-dimmed', !match);
  });

  [leftItems, rightItems].forEach(list => {
    list.forEach((li, idx) => {
      li.dataset.pair = String(idx);
      li.classList.add('calidad-pair-item', 'rounded-xl', 'p-2', '-mx-2', 'border', 'border-transparent', 'cursor-pointer');
      li.addEventListener('mouseenter', () => { if (window.innerWidth >= 1024) highlightPair(idx); });
      li.addEventListener('mouseleave', () => { if (window.innerWidth >= 1024) clearPair(); });
      li.addEventListener('click', () => li.classList.contains('calidad-row-active') ? clearPair() : highlightPair(idx));
    });
  });
}

let inspectionState = { service: 'Muebles / Juego de Sala', time: 'Mañana (8:00 AM - 12:00 PM)' };

function openInspectionModal(prefill) {
  const modal = document.getElementById('inspectionModal');
  if (!modal) return;
  if (prefill) selectInspectionService(prefill);
  updateInspectionWhatsAppUrl();
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

function closeInspectionModal() {
  const modal = document.getElementById('inspectionModal');
  if (!modal) return;
  modal.classList.add('hidden');
  document.body.style.overflow = '';
}

function selectInspectionService(service) {
  inspectionState.service = service;
  document.querySelectorAll('.inspection-service-btn').forEach(btn => {
    const on = btn.getAttribute('data-service') === service;
    btn.className = on
      ? 'inspection-service-btn py-2.5 px-3 rounded-xl text-xs font-bold border border-brand-cyan bg-cyan-950/60 text-white transition-all flex items-center justify-center gap-1.5 cursor-pointer'
      : 'inspection-service-btn py-2.5 px-3 rounded-xl text-xs font-semibold border border-slate-800 bg-slate-900/70 text-slate-300 hover:text-white transition-all flex items-center justify-center gap-1.5 cursor-pointer';
  });
  updateInspectionWhatsAppUrl();
}

function selectInspectionTime(timeSlot) {
  inspectionState.time = timeSlot;
  document.querySelectorAll('.inspection-time-btn').forEach(btn => {
    const on = btn.getAttribute('data-time') === timeSlot;
    btn.className = on
      ? 'inspection-time-btn py-2.5 px-3 rounded-xl text-xs font-bold border border-emerald-400 bg-emerald-950/50 text-emerald-300 cursor-pointer'
      : 'inspection-time-btn py-2.5 px-3 rounded-xl text-xs font-semibold border border-slate-800 bg-slate-900/70 text-slate-300 cursor-pointer';
  });
  updateInspectionWhatsAppUrl();
}

function updateInspectionWhatsAppUrl() {
  const btn = document.getElementById('inspectionWhatsAppBtn');
  if (!btn) return;
  const sector = document.getElementById('inspectionSectorSelect')?.value || 'La Victoria / Maracaibo';
  const name = document.getElementById('inspectionNameInput')?.value.trim() || '';
  let msg = 'Hola *Tapicería New Millenium*, deseo coordinar evaluación y ver el muestrario:\n';
  msg += `• *Servicio:* ${inspectionState.service}\n`;
  msg += `• *Zona / Sector:* ${sector}\n`;
  msg += `• *Horario preferido:* ${inspectionState.time}\n`;
  if (name) msg += `• *Nombre:* ${name}\n`;
  msg += 'Quedo atento a su respuesta.';
  btn.href = `https://wa.me/${TNM_PHONE}?text=${encodeURIComponent(msg)}`;
}

function filterFaq(category) {
  document.querySelectorAll('.faq-cat-btn').forEach(btn => {
    const on = btn.getAttribute('data-faq-cat') === category;
    btn.className = on
      ? 'faq-cat-btn bg-brand-cyan text-slate-950 font-bold text-xs px-3.5 py-2 rounded-xl cursor-pointer'
      : 'faq-cat-btn bg-slate-900 border border-slate-800 text-slate-300 font-semibold text-xs px-3.5 py-2 rounded-xl cursor-pointer';
  });
  document.querySelectorAll('.faq-item').forEach(item => {
    const show = category === 'all' || item.getAttribute('data-faq-category') === category;
    item.classList.toggle('hidden', !show);
  });
}

function toggleFaq(index) {
  const items = document.querySelectorAll('.faq-item');
  const item = items[index];
  if (!item) return;
  const ans = item.querySelector('.faq-answer');
  const icon = item.querySelector('.faq-icon');
  if (ans) ans.classList.toggle('hidden');
  if (icon) icon.classList.toggle('rotate-180');
}

function clearSearch() {
  const inp = document.getElementById('searchInput');
  if (inp) inp.value = '';
  searchQuery = '';
  renderProducts();
}

function setupBackToTop() {
  const btn = document.getElementById('backToTopBtn');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    const show = window.scrollY > 380;
    btn.classList.toggle('opacity-0', !show);
    btn.classList.toggle('pointer-events-none', !show);
    btn.classList.toggle('translate-y-4', !show);
  }, { passive: true });
}

function setupScrollSpyAndProgress() {
  const bar = document.getElementById('scrollProgressBar');
  const update = () => {
    if (bar) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = `scaleX(${pct})`;
    }
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}

function animateCounterElement(el) {
  if (!el || el.dataset.counted === '1') return;
  el.dataset.counted = '1';
  const target = parseFloat(el.dataset.target || '0');
  const suffix = el.dataset.suffix || '';
  const start = performance.now();
  const dur = 900;
  const tick = (now) => {
    const p = Math.min(1, (now - start) / dur);
    const val = Math.round(target * (1 - Math.pow(1 - p, 3)));
    el.textContent = `${val}${suffix}`;
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

let _revealObs = null;
function observeNewReveals() {
  document.querySelectorAll('.reveal-item').forEach(el => {
    if (_revealObs) _revealObs.observe(el);
    else el.classList.add('reveal-visible');
  });
}

function setupScrollRevealAndCounters() {
  if ('IntersectionObserver' in window) {
    _revealObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
          entry.target.querySelectorAll('.stat-counter').forEach(animateCounterElement);
          if (entry.target.classList.contains('stat-counter')) animateCounterElement(entry.target);
          _revealObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    observeNewReveals();
    document.querySelectorAll('.stat-counter').forEach(el => _revealObs.observe(el));
  } else {
    document.querySelectorAll('.reveal-item').forEach(el => el.classList.add('reveal-visible'));
    document.querySelectorAll('.stat-counter').forEach(animateCounterElement);
  }
}

window.addEventListener('keydown', (e) => {
  const lightbox = document.getElementById('trabajoLightboxModal');
  const isLightboxOpen = lightbox && !lightbox.classList.contains('hidden');
  if (e.key === 'Escape') {
    closeProductModal();
    closeTrabajoLightbox();
    closeInspectionModal();
    closeCart();
  } else if (isLightboxOpen && e.key === 'ArrowRight') {
    nextTrabajoLightbox();
  } else if (isLightboxOpen && e.key === 'ArrowLeft') {
    prevTrabajoLightbox();
  }
});

// INICIALIZACIÓN
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  updateCartBadge();
  updateMuebleQuote();
  setupAutoCalculator();
  updateAccQuote();
  setupTrabajosLightbox();
  setupCalidadComparator();
  updateInspectionWhatsAppUrl();
  setupScrollSpyAndProgress();
  setupScrollRevealAndCounters();
  setupBackToTop();
  setupCarousel();

  document.querySelectorAll('.cat-btn').forEach(btn => {
    btn.addEventListener('click', () => filterCatalog(btn.getAttribute('data-category')));
  });

  const searchInp = document.getElementById('searchInput');
  if (searchInp) {
    searchInp.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderProducts();
    });
  }

  document.getElementById('cartBtn')?.addEventListener('click', openCart);
  document.getElementById('closeCartBtn')?.addEventListener('click', closeCart);
  document.getElementById('cartBackdrop')?.addEventListener('click', closeCart);
  document.getElementById('sendWhatsAppOrderBtn')?.addEventListener('click', checkoutViaWhatsApp);
  document.getElementById('copyQuoteBtn')?.addEventListener('click', copyQuoteToClipboard);

  const bcvRateInput = document.getElementById('bcvRateInput');
  if (bcvRateInput) {
    const savedRate = localStorage.getItem('tnm_bcv_rate');
    if (savedRate) bcvRateInput.value = savedRate;
    bcvRateInput.addEventListener('input', () => {
      localStorage.setItem('tnm_bcv_rate', bcvRateInput.value);
      updateCartBcvDisplay();
    });
  }

  if (typeof lucide !== 'undefined') lucide.createIcons();
});
