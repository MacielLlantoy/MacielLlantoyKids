const SHOP = {
  whatsapp: '51986871807', // Confirma que este número también reciba WhatsApp antes de publicar.
  sizes: ['4', '6', '8', '10', '12', '14', '16'],
  colors: ['Negro', 'Rosado', 'Lila', 'Blanco', 'Rojo', 'Beige']
};

const products = [
  {id:'princesa',name:'Polo Princesa',category:'polos',categoryName:'Polos y conjuntos',description:'Algodón rib americano con detalles delicados.',image:'assets/polo-princesa.jpg',badge:'Favorito',defaultColor:'Blanco',colors:['Negro','Rosado','Lila','Blanco','Rojo','Beige'],sizes:SHOP.sizes,tiers:[{min:3,unit:13,label:'3 unidades por S/ 39'},{min:12,unit:12,label:'Docena: S/ 12 c/u'},{min:100,unit:11,label:'Ciento: S/ 11 c/u'}]},
  {id:'lluvia',name:'Modelo Lluvia',category:'polos',categoryName:'Polos y conjuntos',description:'Algodón rib americano y mangas con transparencia.',image:'assets/modelo-lluvia.jpg',badge:'Detalles especiales',defaultColor:'Negro',colors:['Negro','Rosado','Lila','Blanco','Rojo','Beige'],sizes:SHOP.sizes,tiers:[{min:3,unit:15,label:'3 unidades por S/ 45'},{min:12,unit:14,label:'Docena: S/ 14 c/u'},{min:100,unit:13,label:'Ciento: S/ 13 c/u'}]},
  {id:'estrellas',name:'Modelo Estrellas',category:'polos',categoryName:'Polos y conjuntos',description:'Un diseño brillante para combinar todos los días.',image:'assets/modelo-estrellas.jpg',badge:'Nuevo',defaultColor:'Negro',colors:['Negro','Rosado','Lila','Blanco','Rojo','Beige'],sizes:SHOP.sizes,tiers:[{min:3,unit:13,label:'3 unidades por S/ 39'},{min:12,unit:12,label:'Docena: S/ 12 c/u'},{min:100,unit:11,label:'Ciento: S/ 11 c/u'}]},
  {id:'suplex',name:'Modelo Suplex',category:'polos',categoryName:'Polos y conjuntos',description:'Suplex suave en una paleta de colores encantadora.',image:'assets/modelo-suplex.jpg',badge:'Más colores',defaultColor:'Negro',colors:['Fucsia','Verde agua','Beige Champán','Rosado','Mauve','Verde manzana','Palo Rosa','Negro','Blanco','Melón'],sizes:SHOP.sizes,tiers:[{min:3,unit:17,label:'3 unidades por S/ 51'},{min:12,unit:16,label:'Docena: S/ 16 c/u'},{min:100,unit:15,label:'Ciento: S/ 15 c/u'}]},
  {id:'floral',name:'Modelo Floral',category:'polos',categoryName:'Polos y conjuntos',description:'Aplicaciones florales y acabados con mucho encanto.',image:'assets/modelo-floral.jpg',badge:'Color y alegría',defaultColor:'Rosado',colors:['Lila','Negro','Rojo','Blanco','Fucsia','Celeste','Rosado','Verde','Marrón','Beige','Chicle','Arena','Morado','Palo Rosa'],sizes:SHOP.sizes,tiers:[{min:3,unit:12,label:'3 unidades por S/ 36'},{min:12,unit:11,label:'Docena: S/ 11 c/u'},{min:100,unit:10,label:'Ciento: S/ 10 c/u'}]},
  {id:'corduroy',name:'Modelo Corduroy',category:'polos',categoryName:'Polos y conjuntos',description:'Prenda de corduroy con detalles decorativos para completar el look.',image:'assets/modelo-corduroy.jpg',badge:'Cómodo y bonito',defaultColor:'Rosado',colors:['Rosado','Petróleo','Melón','Verde agua','Negro','Lila','Marrón','Fucsia','Beige','Chicle','Rojo','Blanco','Arena','Palo rosa','Vino','Morado','Crema','Guinda'],sizes:SHOP.sizes,tiers:[]},
  {id:'rock-star',name:'Falda short Rock Star',category:'faldas',categoryName:'Faldas short',description:'Modelo moderno con detalles brillantes y prácticos.',image:'assets/variants/rock-star-negro.jpg',badge:'Faldas short',defaultColor:'Negro',colors:['Negro','Blanco'],sizes:SHOP.sizes,tiers:[]},
  {id:'carterita',name:'Carterita de fiesta',category:'accesorios',categoryName:'Carteritas',description:'Un accesorio especial para completar el look.',image:'assets/hero.jpg',imagePosition:'center 79%',badge:'Complemento',defaultColor:'Beige',colors:['Beige','Rosado'],sizes:['Única'],tiers:[]}
];

const productColorImages = {
  'princesa': {'Negro':'assets/variants/polo-princesa-negro.jpg','Rosado':'assets/variants/polo-princesa-rosado.jpg','Lila':'assets/variants/polo-princesa-lila.jpg','Blanco':'assets/polo-princesa.jpg','Rojo':'assets/variants/polo-princesa-rojo.jpg','Beige':'assets/variants/polo-princesa-beige.jpg'},
  'lluvia': {'Negro':'assets/modelo-lluvia.jpg','Rosado':'assets/variants/lluvia-rosado.jpg','Lila':'assets/variants/lluvia-lila.jpg','Blanco':'assets/variants/lluvia-blanco.jpg','Rojo':'assets/variants/lluvia-rojo.jpg','Beige':'assets/variants/lluvia-beige.jpg'},
  'estrellas': {'Negro':'assets/modelo-estrellas.jpg','Rosado':'assets/variants/estrellas-rosado.jpg','Lila':'assets/variants/estrellas-lila.jpg','Blanco':'assets/variants/estrellas-blanco.jpg','Rojo':'assets/variants/estrellas-rojo.jpg','Beige':'assets/variants/estrellas-beige.jpg'},
  'suplex': {'Fucsia':'assets/variants/suplex-fucsia.jpg','Verde agua':'assets/variants/suplex-verde-agua.jpg','Beige Champán':'assets/variants/suplex-beige-champan.jpg','Rosado':'assets/variants/suplex-rosado.jpg','Mauve':'assets/variants/suplex-mauve.jpg','Verde manzana':'assets/variants/suplex-verde-manzana.jpg','Palo Rosa':'assets/variants/suplex-palo-rosa.jpg','Negro':'assets/modelo-suplex.jpg','Blanco':'assets/variants/suplex-blanco.jpg','Melón':'assets/variants/suplex-melon.jpg'},
  'floral': {'Lila':'assets/variants/floral-lila.jpg','Negro':'assets/variants/floral-negro.jpg','Rojo':'assets/variants/floral-rojo.jpg','Blanco':'assets/variants/floral-blanco.jpg','Fucsia':'assets/variants/floral-fucsia.jpg','Celeste':'assets/variants/floral-celeste.jpg','Rosado':'assets/modelo-floral.jpg','Verde':'assets/variants/floral-verde.jpg','Marrón':'assets/variants/floral-marron.jpg','Beige':'assets/variants/floral-beige.jpg','Chicle':'assets/variants/floral-chicle.jpg','Arena':'assets/variants/floral-arena.jpg','Morado':'assets/variants/floral-morado.jpg','Palo Rosa':'assets/variants/floral-palo-rosa.jpg'},
  'corduroy': {'Rosado':'assets/modelo-corduroy.jpg','Petróleo':'assets/variants/corduroy-petroleo.jpg','Melón':'assets/variants/corduroy-melon.jpg','Verde agua':'assets/variants/corduroy-verde-agua.jpg','Negro':'assets/variants/corduroy-negro.jpg','Lila':'assets/variants/corduroy-lila.jpg','Marrón':'assets/variants/corduroy-marron.jpg','Fucsia':'assets/variants/corduroy-fucsia.jpg','Beige':'assets/variants/corduroy-beige.jpg','Chicle':'assets/variants/corduroy-chicle.jpg','Rojo':'assets/variants/corduroy-rojo.jpg','Blanco':'assets/variants/corduroy-blanco.jpg','Arena':'assets/variants/corduroy-arena.jpg','Palo rosa':'assets/variants/corduroy-palo-rosa.jpg','Vino':'assets/variants/corduroy-vino.jpg','Morado':'assets/variants/corduroy-morado.jpg','Crema':'assets/variants/corduroy-crema.jpg','Guinda':'assets/variants/corduroy-guinda.jpg'},
  'rock-star': {'Negro':'assets/variants/rock-star-negro.jpg','Blanco':'assets/variants/rock-star-blanco.jpg'},
  'carterita': {'Beige':'assets/variants/carterita-beige.jpg','Rosado':'assets/variants/carterita-rosado.jpg'}
};
function productImageForColor(product,color){
  return productColorImages[product.id]?.[color] || product.image;
}

const productGrid = document.querySelector('#product-grid');
const productDialog = document.querySelector('#product-dialog');
const productDialogContent = document.querySelector('#product-dialog-content');
const cartDialog = document.querySelector('#cart-dialog');
const checkoutDialog = document.querySelector('#checkout-dialog');
const cartContent = document.querySelector('#cart-content');
const cartSummary = document.querySelector('#cart-summary');
const toast = document.querySelector('#toast');
let activeCategory = 'todos';
let toastTimer;
let cart = loadCart();
let favorites = new Set();
const heroSlides = [
  {image:'assets/hero.jpg',alt:'Modelo floral de la colección Maciel Llantoy Kids',title:'Modelo Floral',copy:'Detalles que enamoran'},
  {image:'assets/modelo-lluvia.jpg',alt:'Modelo Lluvia con detalles brillantes',title:'Modelo Lluvia',copy:'Un look lleno de encanto'},
  {image:'assets/modelo-estrellas.jpg',alt:'Polo infantil con diseño de estrellas',title:'Modelo Estrellas',copy:'Brilla en cada aventura'},
  {image:'assets/modelo-suplex.jpg',alt:'Modelo Suplex en conjunto rosado',title:'Modelo Suplex',copy:'Suave, cómodo y colorido'},
  {image:'assets/modelo-floral.jpg',alt:'Look infantil con aplicaciones florales',title:'Colección Floral',copy:'Color para cada ocasión'}
];
const heroCarousel=document.querySelector('#hero-carousel');
const heroImage=document.querySelector('#hero-image');
const heroDots=document.querySelector('#hero-dots');
let currentHeroSlide=0;
let heroTimer=null;
let heroPaused=false;
let heroPointerInside=false;
let heroHasFocus=false;
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function loadCart(){
  try { return JSON.parse(localStorage.getItem('maciel-kids-cart') || '[]'); }
  catch { return []; }
}
function saveCart(){
  try { localStorage.setItem('maciel-kids-cart', JSON.stringify(cart)); }
  catch { /* La compra seguirá funcionando durante esta visita. */ }
}
function formatMoney(value){
  return new Intl.NumberFormat('es-PE',{style:'currency',currency:'PEN',maximumFractionDigits:2}).format(value);
}
function unitPrice(product, quantity){
  const eligible = (product.tiers || []).filter(tier => quantity >= tier.min).sort((a,b)=>b.min-a.min)[0];
  return eligible ? eligible.unit : null;
}
function priceLabel(product){
  if(!product.tiers || !product.tiers.length) return 'Precio por confirmar';
  const lowest = product.tiers[product.tiers.length - 1].unit;
  return 'Desde ' + formatMoney(lowest) + ' c/u por mayor';
}
function colorHex(color){
  const colors={
    'negro':'#28252b','rosado':'#e58aaa','lila':'#a892d6','blanco':'#faf8f6','rojo':'#c94154','beige':'#d8c09c',
    'fucsia':'#d92e83','verde agua':'#83c7b9','beige champán':'#d8c5a5','mauve':'#b9879c','verde manzana':'#a3c66d','melón':'#e9987c',
    'azul clásico':'#3f76a6','azul claro':'#75a8d2','petróleo':'#185d74','marrón':'#7b4a3a','chicle':'#ee78a6',
    'arena':'#cfb69a','palo rosa':'#d59aa8','vino':'#811c3c','crema':'#e8d6b7','guinda':'#7b1f35',
    'celeste':'#79b6dc','verde':'#69a66f','morado':'#7052ad'
  };
  return colors[color.toLowerCase()] || '#d986a3';
}
function updateColorPreview(product){
  const color = productDialogContent.querySelector('#detail-color').value;
  const imagePath = productImageForColor(product,color);
  const image = productDialogContent.querySelector('.product-detail-image');
  const panel = productDialogContent.querySelector('.product-preview-stage');
  panel.style.setProperty('--preview-color',colorHex(color));
  image.src = imagePath;
  image.alt = product.name + ' en color ' + color;
  image.classList.toggle('is-color-variant-image',imagePath !== product.image);
  productDialogContent.querySelector('#color-preview-label').textContent=color;
  productDialogContent.querySelector('#color-preview-swatch').style.background=colorHex(color);
}
function productCard(product){
  const selected = favorites.has(product.id);
  const position = product.imagePosition ? ' style="object-position:' + product.imagePosition + '"' : '';
  const sizeLabel = product.sizes.includes('Única') ? 'Talla única' : 'Tallas 4–16';
  return '<article class="product-card">' +
    '<div class="product-image-wrap"><img class="product-image" src="' + product.image + '" alt="' + product.name + ' de Maciel Llantoy Kids" loading="lazy"' + position + '><span class="product-badge">' + product.badge + '</span><button class="favorite-button ' + (selected?'active':'') + '" type="button" data-favorite="' + product.id + '" aria-label="' + (selected?'Quitar de':'Agregar a') + ' favoritos" aria-pressed="' + selected + '">♡</button></div>' +
    '<div class="product-info"><span class="product-category">' + product.categoryName + '</span><h3 class="product-title">' + product.name + '</h3><p class="product-description">' + product.description + '</p><div class="product-meta"><span class="price-copy">' + priceLabel(product) + '</span><span class="size-copy">' + sizeLabel + '</span></div><div class="product-actions"><button type="button" class="quick-view" data-open-product="' + product.id + '">Ver detalles</button><button type="button" class="add-card" data-open-product="' + product.id + '">Elegir</button></div></div></article>';
}
function renderProducts(){
  const query = document.querySelector('#product-search').value.trim().toLowerCase();
  const size = document.querySelector('#size-filter').value;
  const visible = products.filter(product => {
    const categoryMatch = activeCategory === 'todos' || product.category === activeCategory;
    const queryMatch = !query || (product.name + ' ' + product.description + ' ' + product.categoryName).toLowerCase().includes(query);
    const sizeMatch = !size || product.sizes.includes(size);
    return categoryMatch && queryMatch && sizeMatch;
  });
  productGrid.innerHTML = visible.map(productCard).join('');
  document.querySelector('#empty-state').hidden = visible.length > 0;
}
function showToast(message){
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>toast.classList.remove('show'),2700);
}
function syncHeroAutoplay(){
  clearInterval(heroTimer);
  if(!reducedMotion && !heroPaused && !heroPointerInside && !heroHasFocus && !document.hidden){
    heroTimer=setInterval(()=>showHeroSlide(currentHeroSlide+1,false),4600);
  }
}
function showHeroSlide(index,manual){
  currentHeroSlide=(index+heroSlides.length)%heroSlides.length;
  const slide=heroSlides[currentHeroSlide];
  heroImage.classList.add('is-changing');
  setTimeout(()=>{
    heroImage.src=slide.image;
    heroImage.alt=slide.alt;
    heroImage.classList.remove('is-changing');
  },150);
  document.querySelector('#hero-slide-title').textContent=slide.title;
  document.querySelector('#hero-slide-copy').textContent=slide.copy;
  heroDots.querySelectorAll('button').forEach((button,dotIndex)=>{
    button.classList.toggle('active',dotIndex===currentHeroSlide);
    button.setAttribute('aria-current',dotIndex===currentHeroSlide?'true':'false');
  });
  if(manual){heroCarousel.setAttribute('aria-live','polite');syncHeroAutoplay();}
}
if(heroCarousel && heroImage && heroDots){
  heroDots.innerHTML=heroSlides.map((slide,index)=>'<button type="button" class="' + (index===0?'active':'') + '" data-hero-slide="' + index + '" aria-label="Mostrar ' + slide.title + '" aria-current="' + (index===0?'true':'false') + '"></button>').join('');
  document.querySelector('#hero-previous').addEventListener('click',()=>showHeroSlide(currentHeroSlide-1,true));
  document.querySelector('#hero-next').addEventListener('click',()=>showHeroSlide(currentHeroSlide+1,true));
  heroDots.addEventListener('click',event=>{const button=event.target.closest('[data-hero-slide]');if(button)showHeroSlide(Number(button.dataset.heroSlide),true);});
  const pauseButton=document.querySelector('#hero-pause');
  pauseButton.addEventListener('click',()=>{
    heroPaused=!heroPaused;
    pauseButton.setAttribute('aria-pressed',String(heroPaused));
    pauseButton.setAttribute('aria-label',heroPaused?'Reanudar carrusel':'Pausar carrusel');
    pauseButton.textContent=heroPaused?'▶':'Ⅱ';
    syncHeroAutoplay();
  });
  heroCarousel.addEventListener('pointerenter',()=>{heroPointerInside=true;syncHeroAutoplay();});
  heroCarousel.addEventListener('pointerleave',()=>{heroPointerInside=false;syncHeroAutoplay();});
  heroCarousel.addEventListener('focusin',()=>{heroHasFocus=true;syncHeroAutoplay();});
  heroCarousel.addEventListener('focusout',event=>{if(!heroCarousel.contains(event.relatedTarget)){heroHasFocus=false;syncHeroAutoplay();}});
  document.addEventListener('visibilitychange',syncHeroAutoplay);
  syncHeroAutoplay();
}
function openProduct(id){
  const product = products.find(item => item.id === id);
  if(!product) return;
  const sizes = product.sizes.map(size => '<option value="' + size + '">Talla ' + size + '</option>').join('');
  const initialColor = product.defaultColor || product.colors[0];
  const colors = product.colors.map(color => '<option value="' + color + '"' + (color===initialColor?' selected':'') + '>' + color + '</option>').join('');
  const tiers = product.tiers.length ? product.tiers.map(tier => '<small>' + tier.label + '</small>').join('') : '<small>Precio por confirmar según modelo y cantidad.</small>';
  const initialImage = productImageForColor(product,initialColor);
  productDialogContent.innerHTML = `<div class="product-detail"><div class="product-preview-stage" style="--preview-color:${colorHex(initialColor)}"><img class="product-detail-image" src="${initialImage}" alt="${product.name} en color ${initialColor}"><div class="selected-color-preview" aria-live="polite"><div class="color-preview-caption"><small>Color seleccionado</small><b id="color-preview-label">${initialColor}</b><i id="color-preview-swatch" style="background:${colorHex(initialColor)}"></i></div></div></div><div class="product-detail-copy"><span class="product-category">${product.categoryName}</span><h2 id="product-dialog-title">${product.name}</h2><p>${product.description}</p><div class="detail-price"><b>${priceLabel(product)}</b>${tiers}<small>El precio unitario y el stock para compras menores se confirman por WhatsApp.</small></div><label class="option-label" for="detail-size">Talla</label><select id="detail-size">${sizes}</select><label class="option-label" for="detail-color">Color</label><select id="detail-color">${colors}</select><div class="detail-quantity"><label class="option-label" for="detail-quantity">Cantidad</label><input id="detail-quantity" type="number" min="1" value="1" inputmode="numeric"></div><button class="button button-primary" type="button" id="detail-add">Agregar al carrito <span aria-hidden="true">→</span></button><a class="detail-whatsapp" href="#" id="detail-whatsapp">Consultar este modelo por WhatsApp</a></div></div>`;
  productDialogContent.querySelector('#detail-color').addEventListener('change',()=>updateColorPreview(product));
  updateColorPreview(product);
  productDialogContent.querySelector('#detail-add').addEventListener('click',()=>{
    const quantity = Math.max(1,Math.min(500,parseInt(productDialogContent.querySelector('#detail-quantity').value,10)||1));
    addToCart(product,productDialogContent.querySelector('#detail-size').value,productDialogContent.querySelector('#detail-color').value,quantity);
    productDialog.close();
    showToast('Agregamos ' + product.name + ' a tu carrito.');
  });
  productDialogContent.querySelector('#detail-whatsapp').addEventListener('click',event=>{
    event.preventDefault();
    const size = productDialogContent.querySelector('#detail-size').value;
    const color = productDialogContent.querySelector('#detail-color').value;
    openWhatsApp('Hola, quisiera consultar disponibilidad y precio de ' + product.name + ', talla ' + size + ', color ' + color + '.');
  });
  productDialog.showModal();
}
function addToCart(product,size,color,quantity){
  const existing = cart.find(item=>item.id===product.id && item.size===size && item.color===color);
  if(existing) existing.quantity = Math.min(500,existing.quantity + quantity);
  else cart.push({id:product.id,size,color,quantity});
  saveCart();
  renderCart();
  updateCartCount();
}
function updateCartCount(){
  const count = cart.reduce((sum,item)=>sum+item.quantity,0);
  document.querySelector('#cart-count').textContent = count;
  document.querySelector('#cart-title-count').textContent = count ? '(' + count + ')' : '';
}
function renderCart(){
  updateCartCount();
  if(!cart.length){
    cartContent.innerHTML = '<div class="cart-empty"><span aria-hidden="true">♡</span><b>Tu carrito está esperando</b><p>Explora la colección y agrega tus modelos favoritos.</p><button type="button" data-shop-now>Volver al catálogo</button></div>';
    cartSummary.innerHTML = '';
    const shopButton = cartContent.querySelector('[data-shop-now]');
    shopButton.addEventListener('click',()=>{cartDialog.close();document.querySelector('#catalogo').scrollIntoView({behavior:'smooth'});});
    return;
  }
  cartContent.innerHTML = cart.map((item,index)=>{
    const product = products.find(entry=>entry.id===item.id);
    if(!product) return '';
    const price = unitPrice(product,item.quantity);
    return '<article class="cart-line"><img src="' + productImageForColor(product,item.color) + '" alt=""><div><h3 class="cart-line-title">' + product.name + '</h3><div class="cart-line-meta">Talla ' + item.size + ' · ' + item.color + '<br>' + (price === null ? 'Precio por confirmar' : formatMoney(price) + ' c/u') + '</div><div class="cart-line-controls"><div class="qty-control"><button type="button" data-cart-qty="minus" data-index="' + index + '" aria-label="Reducir cantidad">−</button><span>' + item.quantity + '</span><button type="button" data-cart-qty="plus" data-index="' + index + '" aria-label="Aumentar cantidad">+</button></div><button type="button" class="remove-line" data-remove="' + index + '">Quitar</button></div></div><b class="cart-line-price">' + (price === null ? 'A confirmar' : formatMoney(price*item.quantity)) + '</b></article>';
  }).join('');
  const totals = cart.map(item=>{
    const product = products.find(entry=>entry.id===item.id);
    const price = product ? unitPrice(product,item.quantity) : null;
    return price === null ? null : price*item.quantity;
  });
  const total = totals.every(value=>value!==null) ? totals.reduce((sum,value)=>sum+value,0) : null;
  cartSummary.innerHTML = '<div class="cart-summary-row"><span>Productos</span><b>' + cart.reduce((sum,item)=>sum+item.quantity,0) + '</b></div><div class="cart-summary-row cart-total"><span>Subtotal</span><b>' + (total === null ? 'A confirmar' : formatMoney(total)) + '</b></div><p class="cart-summary-note">Envío y disponibilidad se coordinan por WhatsApp. Si el catálogo no especifica el precio por unidad, lo confirmaremos contigo antes del pago.</p><button type="button" class="button button-primary" id="start-checkout">Continuar por WhatsApp <span aria-hidden="true">→</span></button><a href="#" class="cart-continue" id="continue-shopping">Seguir mirando</a>';
  cartContent.querySelectorAll('[data-cart-qty]').forEach(button=>button.addEventListener('click',()=>changeQuantity(Number(button.dataset.index),button.dataset.cartQty)));
  cartContent.querySelectorAll('[data-remove]').forEach(button=>button.addEventListener('click',()=>{cart.splice(Number(button.dataset.remove),1);saveCart();renderCart();}));
  cartSummary.querySelector('#start-checkout').addEventListener('click',()=>checkoutDialog.showModal());
  cartSummary.querySelector('#continue-shopping').addEventListener('click',event=>{event.preventDefault();cartDialog.close();});
}
function changeQuantity(index,direction){
  const item = cart[index];
  if(!item) return;
  item.quantity = direction === 'plus' ? Math.min(500,item.quantity+1) : item.quantity-1;
  if(item.quantity <= 0) cart.splice(index,1);
  saveCart();
  renderCart();
}
function openWhatsApp(message){
  const url = 'https://wa.me/' + SHOP.whatsapp + '?text=' + encodeURIComponent(message);
  window.open(url,'_blank','noopener,noreferrer');
}
function orderMessage(formData){
  const lines = cart.map(item=>{
    const product = products.find(entry=>entry.id===item.id);
    return '• ' + (product ? product.name : item.id) + ' | talla ' + item.size + ' | ' + item.color + ' | cantidad: ' + item.quantity;
  });
  const totalValues = cart.map(item=>{const product=products.find(entry=>entry.id===item.id);const price=product?unitPrice(product,item.quantity):null;return price===null?null:price*item.quantity;});
  const total = totalValues.every(value=>value!==null) ? formatMoney(totalValues.reduce((sum,value)=>sum+value,0)) : 'Por confirmar';
  return 'Hola, quiero confirmar este pedido de Maciel Llantoy Kids.\n\n' + lines.join('\n') + '\n\nSubtotal referencial: ' + total + '\nMétodo de pago preferido: ' + formData.get('payment') + '\nNombre: ' + formData.get('name') + '\nCelular: ' + formData.get('phone') + '\nEntrega: ' + formData.get('delivery') + '\nReferencia/distrito: ' + (formData.get('district') || 'Por coordinar') + '\n\nPor favor, confirmen stock, precio final y entrega. Gracias.';
}

document.querySelectorAll('.filter-chip').forEach(button=>button.addEventListener('click',()=>{
  activeCategory = button.dataset.category;
  document.querySelectorAll('.filter-chip').forEach(chip=>{const selected=chip===button;chip.classList.toggle('active',selected);chip.setAttribute('aria-pressed',String(selected));});
  renderProducts();
}));
document.querySelector('#product-search').addEventListener('input',renderProducts);
document.querySelector('#size-filter').addEventListener('change',renderProducts);
document.querySelector('#clear-filters').addEventListener('click',()=>{
  activeCategory='todos';document.querySelector('#product-search').value='';document.querySelector('#size-filter').value='';
  document.querySelectorAll('.filter-chip').forEach(chip=>{const selected=chip.dataset.category==='todos';chip.classList.toggle('active',selected);chip.setAttribute('aria-pressed',String(selected));});renderProducts();
});
productGrid.addEventListener('click',event=>{
  const favoriteButton=event.target.closest('[data-favorite]');
  if(favoriteButton){const id=favoriteButton.dataset.favorite;if(favorites.has(id))favorites.delete(id);else favorites.add(id);renderProducts();return;}
  const opener=event.target.closest('[data-open-product]');
  if(opener)openProduct(opener.dataset.openProduct);
});
document.querySelector('#open-cart').addEventListener('click',()=>{renderCart();cartDialog.showModal();});
document.querySelector('[data-close-product]').addEventListener('click',()=>productDialog.close());
document.querySelector('[data-close-cart]').addEventListener('click',()=>cartDialog.close());
document.querySelector('[data-close-checkout]').addEventListener('click',()=>checkoutDialog.close());
document.querySelector('#checkout-form').addEventListener('submit',event=>{
  event.preventDefault();
  if(!cart.length){checkoutDialog.close();return;}
  const formData=new FormData(event.currentTarget);
  openWhatsApp(orderMessage(formData));
  checkoutDialog.close();
  cartDialog.close();
  showToast('Se abrió WhatsApp con el resumen de tu pedido.');
});
document.querySelectorAll('[data-whatsapp-message]').forEach(link=>link.addEventListener('click',event=>{
  event.preventDefault();openWhatsApp(link.dataset.whatsappMessage);
}));
const menuButton=document.querySelector('#mobile-menu-button');
const mainNav=document.querySelector('#main-nav');
menuButton.addEventListener('click',()=>{
  const opened=mainNav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded',String(opened));
  menuButton.setAttribute('aria-label',opened?'Cerrar menú':'Abrir menú');
  menuButton.textContent=opened?'×':'☰';
});
mainNav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
  mainNav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Abrir menú');menuButton.textContent='☰';
}));
document.querySelector('#current-year').textContent=new Date().getFullYear();
renderProducts();
renderCart();
