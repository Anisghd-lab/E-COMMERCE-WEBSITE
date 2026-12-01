/**
 * NOVA_STORE — MULTI-CATEGORY CONCEPT STORE
 * Interactive 3D Showcase, Animated Catalog, Supabase Realtime & Cart Engine
 */

// ==========================================================================
// 1. MULTI-CATEGORY PRODUCTS CATALOG (HYBRID SUPABASE / OFFLINE MODEL)
// ==========================================================================
let CATALOG = [
  {
    id: 'aurasound-pro-max',
    dbId: '20000000-0000-0000-0000-000000000001',
    category: 'hightech',
    theme: 'hightech',
    badge: 'HIGH-TECH • AUDIO SPATIAL 3D',
    title: 'AURASOUND PRO MAX WIRELESS',
    priceDA: 14900,
    origDA: 18500,
    rating: 4.9,
    reviews: 128,
    stock: 18,
    isFeatured: true,
    isFlash: false,
    variants: ['Noir Sidéral', 'Gris Argent', 'Bleu Cobalt'],
    desc: "Casque Hi-Fi sans fil d'exception avec réduction active du bruit hybride ANC 45dB, transducteurs béryllium 40mm et autonomie 65 heures.",
    svgHero: `
      <svg viewBox="0 0 360 400" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="hpGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.8"/>
            <stop offset="70%" stop-color="#0284c7" stop-opacity="0.2"/>
            <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <!-- Headband Arc -->
        <path d="M70,220 C60,90 300,90 290,220" fill="none" stroke="#27272a" stroke-width="26" stroke-linecap="round"/>
        <path d="M90,200 C80,110 280,110 270,200" fill="none" stroke="#38bdf8" stroke-width="4" stroke-linecap="round" filter="drop-shadow(0 0 8px #38bdf8)"/>
        <!-- Soft Inner Cushion -->
        <path d="M110,180 C110,130 250,130 250,180" fill="none" stroke="#52525b" stroke-width="12" stroke-linecap="round"/>

        <!-- Left Earcup -->
        <g transform="translate(45, 180)">
          <rect x="0" y="0" width="55" height="100" rx="27" fill="#18181b" stroke="#3f3f46" stroke-width="3"/>
          <circle cx="27" cy="50" r="18" fill="url(#hpGlow)"/>
          <circle cx="27" cy="50" r="12" fill="#09090b" stroke="#38bdf8" stroke-width="2"/>
        </g>

        <!-- Right Earcup -->
        <g transform="translate(260, 180)">
          <rect x="0" y="0" width="55" height="100" rx="27" fill="#18181b" stroke="#3f3f46" stroke-width="3"/>
          <circle cx="27" cy="50" r="18" fill="url(#hpGlow)"/>
          <circle cx="27" cy="50" r="12" fill="#09090b" stroke="#38bdf8" stroke-width="2"/>
        </g>
      </svg>
    `
  },
  {
    id: 'hyperflight-gen3-carbon',
    dbId: '20000000-0000-0000-0000-000000000002',
    category: 'fashion',
    theme: 'fashion',
    badge: 'MODE • SNEAKERHEAD INNOVATION',
    title: 'HYPERFLIGHT GEN-3 CARBON',
    priceDA: 12500,
    origDA: 15900,
    rating: 4.8,
    reviews: 94,
    stock: 24,
    isFeatured: true,
    isFlash: true,
    variants: ['40', '41', '42', '43', '44', '45'],
    desc: "Sneakers futuristes ultra-légères avec plaque de carbone propulsive, amorti coussin d'air adaptatif et revêtement mesh respirant réfléchissant la nuit.",
    svgHero: `
      <svg viewBox="0 0 400 280" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="voltSole" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#facc15"/>
            <stop offset="100%" stop-color="#f97316"/>
          </linearGradient>
        </defs>
        <!-- Carbon Sneaker Profile -->
        <g transform="translate(20, 30)">
          <!-- Sole Cushion -->
          <path d="M40,190 C70,190 120,200 170,195 C230,190 300,205 340,190 L335,165 C300,150 270,135 230,130 L190,80 C160,80 130,85 110,110 L45,135 C25,145 15,165 40,190 Z" fill="#18181b" stroke="#3f3f46" stroke-width="3"/>
          
          <!-- Carbon Midsole Plate -->
          <path d="M40,188 L340,188 L335,208 L40,208 Z" fill="url(#voltSole)" filter="drop-shadow(0 0 10px rgba(250,204,21,0.5))"/>
          
          <!-- Outsole Grips -->
          <rect x="70" y="208" width="30" height="6" rx="2" fill="#09090b"/>
          <rect x="130" y="208" width="40" height="6" rx="2" fill="#09090b"/>
          <rect x="200" y="208" width="50" height="6" rx="2" fill="#09090b"/>
          <rect x="280" y="208" width="40" height="6" rx="2" fill="#09090b"/>

          <!-- Carbon Texture on Upper -->
          <path d="M120,120 L180,120 L210,155 L140,155 Z" fill="#27272a" stroke="#facc15" stroke-width="1.5"/>
          <text x="165" y="142" font-family="'Space Grotesk', sans-serif" font-weight="900" font-size="11" fill="#facc15" text-anchor="middle">CARBON 3X</text>

          <!-- Speed Stripes -->
          <path d="M80,150 L120,165 M90,140 L135,155 M100,130 L150,145" stroke="#fef08a" stroke-width="3" stroke-linecap="round"/>
        </g>
      </svg>
    `
  },
  {
    id: 'chronos-ultra-titanium',
    dbId: '20000000-0000-0000-0000-000000000003',
    category: 'wearables',
    theme: 'wearables',
    badge: 'SMARTWATCH • TITANIUM GRADE 5',
    title: 'CHRONOS ULTRA TITANIUM 100M',
    priceDA: 16800,
    origDA: 21000,
    rating: 5.0,
    reviews: 76,
    stock: 15,
    isFeatured: true,
    isFlash: false,
    variants: ['Bracelet Silicone Orange', 'Bracelet Titane Noir', 'Bracelet Tressé Vert'],
    desc: "Montre connectée militaire en titane aérospatial. Écran AMOLED saphir inrayable 2000 nits, GPS double fréquence, étanche 100 mètres et capteurs santé IA.",
    svgHero: `
      <svg viewBox="0 0 360 400" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <!-- Watch Strap Top & Bottom -->
        <rect x="140" y="20" width="80" height="90" rx="8" fill="#18181b" stroke="#27272a" stroke-width="2"/>
        <rect x="140" y="290" width="80" height="90" rx="8" fill="#18181b" stroke="#27272a" stroke-width="2"/>

        <!-- Titanium Case -->
        <rect x="100" y="100" width="160" height="190" rx="36" fill="#27272a" stroke="#52525b" stroke-width="4" filter="drop-shadow(0 15px 25px rgba(0,0,0,0.7))"/>
        <!-- Bezel -->
        <circle cx="180" cy="195" r="72" fill="#09090b" stroke="#10b981" stroke-width="3" filter="drop-shadow(0 0 8px #10b981)"/>
        
        <!-- Dial UI & Metrics -->
        <circle cx="180" cy="195" r="58" fill="none" stroke="#1f2937" stroke-width="4"/>
        <circle cx="180" cy="195" r="58" fill="none" stroke="#10b981" stroke-width="4" stroke-dasharray="240,100"/>
        
        <!-- Digital Clock Text -->
        <text x="180" y="190" font-family="'Space Grotesk', sans-serif" font-weight="900" font-size="28" fill="#ffffff" text-anchor="middle">10:42</text>
        <text x="180" y="215" font-family="'Outfit', sans-serif" font-weight="800" font-size="12" fill="#34d399" text-anchor="middle">❤ 78 BPM • 100M</text>
      </svg>
    `
  },
  {
    id: 'novaglow-levitating-moon',
    dbId: '20000000-0000-0000-0000-000000000004',
    category: 'living',
    theme: 'living',
    badge: 'CYBER-LIVING • LÉVITATION MAGNÉTIQUE',
    title: 'NOVAGLOW MAGNETIC MOON LAMP',
    priceDA: 9800,
    origDA: 13000,
    rating: 4.9,
    reviews: 115,
    stock: 11,
    isFeatured: true,
    isFlash: false,
    variants: ['Socle Noyer Foncé', 'Socle Chêne Clair'],
    desc: "Lampe lune en lévitation magnétique réelle au-dessus d'un socle en bois noble. Impression 3D topographique de la NASA, rotation continue et 16 couleurs d'ambiance.",
    svgHero: `
      <svg viewBox="0 0 360 400" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="moonGlow" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="60%" stop-color="#f3e8ff"/>
            <stop offset="100%" stop-color="#c084fc"/>
          </radialGradient>
        </defs>
        <!-- Floating Lunar Sphere -->
        <g transform="translate(180, 160)">
          <circle cx="0" cy="0" r="80" fill="url(#moonGlow)" filter="drop-shadow(0 0 25px rgba(192,132,252,0.6))"/>
          <!-- Moon Craters -->
          <circle cx="-25" cy="-20" r="14" fill="rgba(147,51,234,0.15)"/>
          <circle cx="20" cy="15" r="18" fill="rgba(147,51,234,0.15)"/>
          <circle cx="-10" cy="35" r="10" fill="rgba(147,51,234,0.15)"/>
        </g>

        <!-- Magnetic Gap Rays -->
        <line x1="150" y1="260" x2="150" y2="295" stroke="#c084fc" stroke-width="2" stroke-dasharray="4,4"/>
        <line x1="180" y1="260" x2="180" y2="295" stroke="#e879f9" stroke-width="2" stroke-dasharray="4,4"/>
        <line x1="210" y1="260" x2="210" y2="295" stroke="#c084fc" stroke-width="2" stroke-dasharray="4,4"/>

        <!-- Wooden Base -->
        <polygon points="100,320 260,320 280,350 80,350" fill="#451a03" stroke="#78350f" stroke-width="3"/>
        <circle cx="180" cy="328" r="8" fill="#c084fc" filter="drop-shadow(0 0 8px #c084fc)"/>
      </svg>
    `
  },
  {
    id: 'cyberdrone-4k-hdr',
    dbId: '20000000-0000-0000-0000-000000000005',
    category: 'hightech',
    theme: 'hightech',
    badge: 'DRONE • 4K HDR PRO',
    title: 'CYBERDRONE 4K GPS DUAL CAM',
    priceDA: 19500,
    origDA: 24000,
    rating: 4.7,
    reviews: 58,
    stock: 7,
    isFeatured: false,
    isFlash: true,
    variants: ['Pack 1 Batterie', 'Pack Combo 3 Batteries + Sacoche'],
    desc: "Mini drone pliable ultra-stable avec nacelle stabilisée 3 axes, détection d'obstacles à 360°, retour GPS automatique et autonomie 32 minutes.",
    svgHero: `
      <svg viewBox="0 0 360 300" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <rect x="140" y="110" width="80" height="90" rx="20" fill="#18181b" stroke="#38bdf8" stroke-width="2"/>
        <line x1="140" y1="120" x2="60" y2="70" stroke="#3f3f46" stroke-width="8"/>
        <line x1="220" y1="120" x2="300" y2="70" stroke="#3f3f46" stroke-width="8"/>
        <line x1="140" y1="190" x2="60" y2="230" stroke="#3f3f46" stroke-width="8"/>
        <line x1="220" y1="190" x2="300" y2="230" stroke="#3f3f46" stroke-width="8"/>
        <circle cx="60" cy="70" r="28" fill="none" stroke="#38bdf8" stroke-width="3"/>
        <circle cx="300" cy="70" r="28" fill="none" stroke="#38bdf8" stroke-width="3"/>
        <circle cx="60" cy="230" r="28" fill="none" stroke="#38bdf8" stroke-width="3"/>
        <circle cx="300" cy="230" r="28" fill="none" stroke="#38bdf8" stroke-width="3"/>
        <circle cx="180" cy="140" r="16" fill="#09090b" stroke="#38bdf8" stroke-width="3"/>
      </svg>
    `
  },
  {
    id: 'airpulse-massage-pro',
    dbId: '20000000-0000-0000-0000-000000000006',
    category: 'hightech',
    theme: 'hightech',
    badge: 'WELLNESS • MUSCLE RECOVERY',
    title: 'AIRPULSE MASSAGE GUN PRO',
    priceDA: 8900,
    origDA: 11500,
    rating: 4.8,
    reviews: 83,
    stock: 16,
    isFeatured: false,
    isFlash: false,
    variants: ['Noir Mat', 'Gris Carbone'],
    desc: "Pistolet de massage percussif silencieux 3200 RPM avec 6 têtes interchangeables et écran tactile LED pour soulager les courbatures et tensions en 5 minutes.",
    svgHero: `
      <svg viewBox="0 0 360 300" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <rect x="140" y="70" width="130" height="60" rx="15" fill="#18181b" stroke="#3f3f46" stroke-width="3"/>
        <rect x="160" y="130" width="45" height="120" rx="10" fill="#27272a"/>
        <circle cx="110" cy="100" r="26" fill="#38bdf8" filter="drop-shadow(0 0 8px #38bdf8)"/>
      </svg>
    `
  },
  {
    id: 'gear-5-hoodie',
    dbId: '20000000-0000-0000-0000-000000000007',
    category: 'fashion',
    theme: 'fashion',
    badge: 'STREETWEAR • OVERSIZE 400 GSM',
    title: 'GEAR 5 NIKA OVERSIZED HOODIE',
    priceDA: 7200,
    origDA: 8900,
    rating: 5.0,
    reviews: 214,
    stock: 31,
    isFeatured: false,
    isFlash: false,
    variants: ['S', 'M', 'L', 'XL', 'XXL'],
    desc: "Sweat à capuche oversize streetwear en coton lourd 400 GSM avec sérigraphie haute définition de l'éveil Sun God Nika et broderie poitrine japonaise.",
    svgHero: `
      <svg viewBox="0 0 360 320" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <path d="M120,40 C120,10 240,10 240,40 C250,70 220,90 180,90 C140,90 110,70 120,40 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
        <path d="M90,70 L20,150 L50,210 L85,160 L80,280 L280,280 L275,160 L310,210 L340,150 L270,70 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
        <text x="180" y="190" font-family="'Outfit', sans-serif" font-weight="900" font-size="24" fill="#dc2626" text-anchor="middle">GEAR 5</text>
      </svg>
    `
  },
  {
    id: 'levitating-bonsai-pot',
    dbId: '20000000-0000-0000-0000-000000000008',
    category: 'living',
    theme: 'living',
    badge: 'DECO • ZERO GRAVITY',
    title: 'POT BONSAÏ LÉVITATION MAGNÉTIQUE',
    priceDA: 11200,
    origDA: 14500,
    rating: 4.9,
    reviews: 46,
    stock: 9,
    isFeatured: false,
    isFlash: false,
    variants: ['Marbre Blanc', 'Bois Noyer', 'Noir Géométrique'],
    desc: "Pot géométrique flottant et tournant doucement dans les airs pour vos petites plantes succulentes ou bonsaïs. L'objet de bureau le plus captivant.",
    svgHero: `
      <svg viewBox="0 0 360 300" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <!-- Plant -->
        <circle cx="180" cy="80" r="30" fill="#10b981"/>
        <circle cx="160" cy="65" r="20" fill="#34d399"/>
        <circle cx="200" cy="70" r="22" fill="#059669"/>
        <!-- Floating Pot -->
        <polygon points="150,110 210,110 195,160 165,160" fill="#f8fafc" stroke="#c084fc" stroke-width="2"/>
        <!-- Base -->
        <rect x="110" y="210" width="140" height="30" rx="8" fill="#18181b" stroke="#3f3f46" stroke-width="2"/>
      </svg>
    `
  }
];

const CURRENCIES = {
  DA: { symbol: 'DA', rate: 1, position: 'after' }
};

// ==========================================================================
// 2. STATE MANAGER
// ==========================================================================
class AppState {
  constructor() {
    this.currentHeroIndex = 0;
    this.currentVariant = '';
    this.currentQuantity = 1;
    this.currentCurrency = 'DA';
    this.sfxEnabled = true;
    this.cart = [];
    this.activeFilter = 'all';
    this.searchQuery = '';
    this.sortMethod = 'featured';
    this.isPhoneSimActive = false;
  }
}

const state = new AppState();

// ==========================================================================
// 3. SOUND SYNTHESIZER
// ==========================================================================
class SoundSynth {
  constructor() { this.ctx = null; }
  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  }
  playSwoosh() {
    if (!state.sfxEnabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();
      const now = this.ctx.currentTime;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(160, now);
      osc.frequency.exponentialRampToValueAtTime(540, now + 0.15);
      osc.frequency.exponentialRampToValueAtTime(100, now + 0.35);
      gain.gain.setValueAtTime(0.01, now);
      gain.gain.linearRampToValueAtTime(0.2, now + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.35);
    } catch(e) {}
  }
  playClick() {
    if (!state.sfxEnabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const now = this.ctx.currentTime;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(900, now);
      osc.frequency.exponentialRampToValueAtTime(1400, now + 0.04);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.05);
    } catch(e) {}
  }
  playSuccess() {
    if (!state.sfxEnabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      const notes = [440, 554.37, 659.25];
      const now = this.ctx.currentTime;
      notes.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.frequency.setValueAtTime(freq, now + idx * 0.06);
        gain.gain.setValueAtTime(0.01, now + idx * 0.06);
        gain.gain.linearRampToValueAtTime(0.15, now + idx * 0.06 + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.35);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + idx * 0.06);
        osc.stop(now + idx * 0.06 + 0.35);
      });
    } catch(e) {}
  }
}
const audioSynth = new SoundSynth();

// ==========================================================================
// 4. PRICE FORMATTER (STRICTLY DINAR ALGÉRIEN DA) & LIVE BLINK SYNC ENGINE
// ==========================================================================
function formatPrice(amountDA) {
  if (typeof amountDA !== 'number') amountDA = Number(amountDA) || 0;
  return `${amountDA.toLocaleString('fr-DZ')} DA`;
}

function triggerProductBlink(prod, customMsg = '') {
  // 1. Play success audio chime
  audioSynth.playSuccess();

  // 2. If the product is currently active in the Hero section, blink the Hero elements
  const currentHero = HERO_DROPS[state.currentHeroIndex];
  if (currentHero && (currentHero.id === prod.id || currentHero.dbId === prod.dbId)) {
    const infoPanel = document.getElementById('productInfoPanel');
    const priceEl = document.getElementById('currentPrice');
    const viewport = document.getElementById('productViewport');

    [infoPanel, priceEl, viewport].forEach(el => {
      if (el) {
        el.classList.remove('blink-update');
        void el.offsetWidth; // Force CSS reflow
        el.classList.add('blink-update');
      }
    });

    setTimeout(() => {
      [infoPanel, priceEl, viewport].forEach(el => el && el.classList.remove('blink-update'));
    }, 4500);
  }

  // 3. Find card in catalog grid and blink it
  const card = document.querySelector(`.product-card[data-id="${prod.id}"]`);
  if (card) {
    card.classList.remove('blink-update');
    void card.offsetWidth;
    card.classList.add('blink-update');
    setTimeout(() => {
      card.classList.remove('blink-update');
    }, 4500);
  }

  // 4. Floating Live Toast
  showLiveSyncToast(prod, customMsg);
}

function showLiveSyncToast(prod, customMsg = '') {
  const existing = document.querySelector('.live-sync-toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'live-sync-toast';
  toast.innerHTML = `
    <div class="toast-icon">⚡</div>
    <div class="toast-content">
      <div class="toast-title">LIVE SYNC • DASHBOARD ANDROID</div>
      <div class="toast-body">${customMsg || `<strong>${prod.title}</strong> actualisé : ${formatPrice(prod.priceDA)} | Stock : ${prod.stock} unités.`}</div>
    </div>
  `;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('fade-out');
    setTimeout(() => toast.remove(), 400);
  }, 4500);
}

// ==========================================================================
// 5. HERO 3D SHOWCASE ENGINE (TIKTOK WORLD-SHIFT)
// ==========================================================================
const HERO_DROPS = CATALOG.filter(p => p.isFeatured);

function renderHeroProduct(index, direction = 1) {
  const product = HERO_DROPS[index];
  state.currentHeroIndex = index;

  // 1. Theme and Scenery shift
  document.documentElement.setAttribute('data-theme', product.theme);
  audioSynth.playSwoosh();

  document.querySelectorAll('.scene-layer').forEach(l => {
    l.classList.toggle('active', l.dataset.scene === product.theme);
  });
  document.querySelectorAll('.orbital-group').forEach(g => {
    g.classList.toggle('active', g.dataset.orbital === product.theme);
  });
  document.querySelectorAll('.variant-chips .variant-chip').forEach((c, i) => {
    c.classList.toggle('active', i === index);
  });
  document.querySelectorAll('.pagination-thumbs .thumb-pill').forEach((t, i) => {
    t.classList.toggle('active', i === index);
  });

  // 2. Smooth 3D Exit & Enter
  const wrapper = document.getElementById('hoodie3DWrapper');
  wrapper.style.transition = 'transform 0.4s var(--ease-spring), opacity 0.3s ease';
  wrapper.style.transform = `scale(0.85) translateY(${direction * 30}px) rotate(${direction * 4}deg)`;
  wrapper.style.opacity = '0.3';

  setTimeout(() => {
    const resolvedHeroImg = window.resolveMediaUrl ? window.resolveMediaUrl(product.imageUrl) : product.imageUrl;
    if (resolvedHeroImg) {
      document.getElementById('heroSvgDisplay').innerHTML = `<img src="${resolvedHeroImg}" alt="${product.title}" style="width: 100%; height: 100%; object-fit: contain; filter: drop-shadow(0 20px 30px rgba(0,0,0,0.6));">`;
    } else {
      document.getElementById('heroSvgDisplay').innerHTML = product.svgHero;
    }
    wrapper.style.transform = 'scale(1) translateY(0) rotate(0deg)';
    wrapper.style.opacity = '1';
  }, 200);

  // 3. Product Info Update
  document.getElementById('productAnimeTag').querySelector('.tag-text').textContent = product.badge;
  document.getElementById('productTitle').textContent = product.title;
  document.getElementById('currentPrice').textContent = formatPrice(product.priceDA);
  document.getElementById('originalPrice').textContent = formatPrice(product.origDA);
  document.getElementById('productDesc').textContent = product.desc;

  // 4. Variant Pills
  const sizePillsContainer = document.getElementById('sizePills');
  sizePillsContainer.innerHTML = '';
  if (product.variants && product.variants.length > 0) {
    state.currentVariant = product.variants[0];
    product.variants.forEach((v, i) => {
      const btn = document.createElement('button');
      btn.className = `size-pill ${i === 0 ? 'active' : ''}`;
      btn.textContent = v;
      btn.dataset.variant = v;
      btn.addEventListener('click', () => {
        audioSynth.playClick();
        document.querySelectorAll('#sizePills .size-pill').forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        state.currentVariant = v;
      });
      sizePillsContainer.appendChild(btn);
    });
  }

  // 5. Stock Badge
  const stockBadge = document.querySelector('.stock-badge');
  if (product.stock <= 0) {
    stockBadge.textContent = 'RUPTURE DE STOCK';
    stockBadge.style.background = 'rgba(239, 68, 68, 0.25)';
    stockBadge.style.color = '#f87171';
    document.getElementById('addToCartBtn').classList.add('is-disabled');
    document.getElementById('addToCartBtn').querySelector('.btn-text').textContent = 'RUPTURE DE STOCK';
  } else if (product.stock <= 3) {
    stockBadge.textContent = `DERNIÈRES PIÈCES (${product.stock} restants)`;
    stockBadge.style.background = 'rgba(249, 115, 22, 0.25)';
    stockBadge.style.color = '#fb923c';
    document.getElementById('addToCartBtn').classList.remove('is-disabled');
    document.getElementById('addToCartBtn').querySelector('.btn-text').textContent = 'AJOUTER AU PANIER →';
  } else {
    stockBadge.textContent = `STOCK DISPONIBLE (${product.stock} restants)`;
    stockBadge.style.background = 'rgba(16, 185, 129, 0.2)';
    stockBadge.style.color = '#34d399';
    document.getElementById('addToCartBtn').classList.remove('is-disabled');
    document.getElementById('addToCartBtn').querySelector('.btn-text').textContent = 'AJOUTER AU PANIER →';
  }

  updatePhoneMirror();
}

function updatePhoneMirror() {
  if (!state.isPhoneSimActive) return;
  const p = HERO_DROPS[state.currentHeroIndex];
  document.getElementById('phoneContentMirror').innerHTML = `
    <div style="width: 100%; text-align: center; color: white;">
      <div style="font-size: 0.65rem; color: var(--accent-color); font-weight: 800;">${p.badge}</div>
      <div style="font-size: 1.15rem; font-weight: 900; margin: 4px 0 12px;">${p.title}</div>
      <div style="width: 220px; height: 220px; margin: 0 auto; filter: drop-shadow(0 15px 25px rgba(0,0,0,0.8));">
        ${p.svgHero}
      </div>
      <div style="font-size: 1.4rem; font-weight: 900; color: var(--accent-color); margin-top: 10px;">${formatPrice(p.priceDA)}</div>
      <button style="width: 100%; padding: 12px; margin-top: 14px; border-radius: 12px; background: var(--accent-color); color: var(--accent-text); font-weight: 900;">
        COMMANDER RAPIDEMENT
      </button>
    </div>
  `;
}

// 3D Tilt Mouse Parallax
function setup3DParallax() {
  let mouseX = 0, mouseY = 0, curX = 0, curY = 0;
  const stage = document.getElementById('showcaseStage');
  const wrapper = document.getElementById('hoodie3DWrapper');

  window.addEventListener('mousemove', (e) => {
    const rect = stage.getBoundingClientRect();
    mouseX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    mouseY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
  });

  function renderTilt() {
    curX += (mouseX * 12 - curX) * 0.08;
    curY += (-mouseY * 10 - curY) * 0.08;
    wrapper.style.transform = `perspective(1000px) rotateX(${curY.toFixed(2)}deg) rotateY(${curX.toFixed(2)}deg) translateZ(10px)`;

    document.querySelectorAll('.prop-item').forEach(prop => {
      const depth = parseFloat(prop.dataset.depth) || 0.3;
      prop.style.transform = `translate3d(${(mouseX * depth * 60).toFixed(1)}px, ${(mouseY * depth * 60).toFixed(1)}px, 0)`;
    });
    requestAnimationFrame(renderTilt);
  }
  requestAnimationFrame(renderTilt);
}

// ==========================================================================
// 6. ANIMATED CATALOG & FILTERING ENGINE
// ==========================================================================
function renderCatalogGrid() {
  const grid = document.getElementById('productsGrid');
  grid.innerHTML = '';

  // 1. Filter
  let filtered = CATALOG.filter(item => {
    const matchCat = state.activeFilter === 'all' || item.category === state.activeFilter;
    const matchSearch = !state.searchQuery || 
      item.title.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
      item.desc.toLowerCase().includes(state.searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  // 2. Sort
  if (state.sortMethod === 'price-asc') {
    filtered.sort((a, b) => a.priceDA - b.priceDA);
  } else if (state.sortMethod === 'price-desc') {
    filtered.sort((a, b) => b.priceDA - a.priceDA);
  } else if (state.sortMethod === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  // 3. Render Cards
  filtered.forEach(prod => {
    const card = document.createElement('div');
    card.className = 'product-card-3d';
    
    const stockClass = prod.stock <= 0 ? 'out' : prod.stock <= 3 ? 'low' : '';
    const stockLabel = prod.stock <= 0 ? 'Rupture' : prod.stock <= 3 ? `Plus que ${prod.stock}` : `En stock (${prod.stock})`;

    card.innerHTML = `
      <div class="card-top-row">
        <span class="card-cat-tag">${prod.category}</span>
        <span class="card-stock-pill ${stockClass}">${stockLabel}</span>
      </div>
      <div class="card-visual-box">
        ${(prod.imageUrl && window.resolveMediaUrl) ? `<img src="${window.resolveMediaUrl(prod.imageUrl)}" alt="${prod.title}" loading="lazy" style="width: 100%; height: 100%; object-fit: contain;">` : prod.imageUrl ? `<img src="${prod.imageUrl}" alt="${prod.title}" loading="lazy" style="width: 100%; height: 100%; object-fit: contain;">` : prod.svgHero}
      </div>
      <div class="card-info">
        <div class="card-title">${prod.title}</div>
        <div class="card-rating">★ ${prod.rating} <span>(${prod.reviews} avis)</span></div>
        <p class="card-desc">${prod.desc}</p>
      </div>
      <div class="card-footer-row">
        <div class="card-price-wrap">
          <span class="card-price">${formatPrice(prod.priceDA)}</span>
          <span class="card-orig-price">${formatPrice(prod.origDA)}</span>
        </div>
        <div class="card-actions-wrap">
          <button class="btn-card-preview" data-id="${prod.id}" title="Inspecter en 3D dans le Hero">👁️ 3D</button>
          <button class="btn-card-buy" data-id="${prod.id}">+ Panier</button>
        </div>
      </div>
    `;

    // Click 3D Preview
    card.querySelector('.btn-card-preview').addEventListener('click', () => {
      audioSynth.playClick();
      const heroIdx = HERO_DROPS.findIndex(p => p.id === prod.id);
      if (heroIdx > -1) {
        renderHeroProduct(heroIdx);
      } else {
        // Temporary load non-hero item in hero display
        document.getElementById('heroSvgDisplay').innerHTML = prod.svgHero;
        document.getElementById('productTitle').textContent = prod.title;
        document.getElementById('currentPrice').textContent = formatPrice(prod.priceDA);
        document.getElementById('originalPrice').textContent = formatPrice(prod.origDA);
        document.getElementById('productDesc').textContent = prod.desc;
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Click Add to Cart
    card.querySelector('.btn-card-buy').addEventListener('click', () => {
      addToCart(prod, prod.variants[0] || 'Standard', 1);
    });

    grid.appendChild(card);
  });

  // Update counter badges
  document.getElementById('count-all').textContent = CATALOG.length;
  document.getElementById('count-hightech').textContent = CATALOG.filter(p => p.category === 'hightech').length;
  document.getElementById('count-fashion').textContent = CATALOG.filter(p => p.category === 'fashion').length;
  document.getElementById('count-wearables').textContent = CATALOG.filter(p => p.category === 'wearables').length;
  document.getElementById('count-living').textContent = CATALOG.filter(p => p.category === 'living').length;
}

// ==========================================================================
// 7. CART SYSTEM & CHECKOUT MODAL
// ==========================================================================
function addToCart(product, variant, qty = 1) {
  if (product.stock <= 0) {
    alert('Désolé, ce produit est en rupture de stock.');
    return;
  }
  audioSynth.playSuccess();
  const existing = state.cart.find(i => i.id === product.id && i.variant === variant);
  if (existing) {
    existing.quantity += qty;
  } else {
    state.cart.push({
      id: product.id,
      dbId: product.dbId,
      title: product.title,
      variant: variant,
      quantity: qty,
      priceDA: product.priceDA,
      svg: product.svgHero
    });
  }

  // Animate badge
  const badge = document.getElementById('cartBadge');
  badge.style.transform = 'scale(1.5)';
  setTimeout(() => badge.style.transform = 'scale(1)', 250);

  updateCartDrawer();
  document.getElementById('cartBackdrop').classList.add('is-open');
}

function updateCartDrawer() {
  const count = state.cart.reduce((s, i) => s + i.quantity, 0);
  document.getElementById('cartBadge').textContent = count;
  document.getElementById('drawerCartCount').textContent = `(${count} article${count > 1 ? 's' : ''})`;

  const list = document.getElementById('cartItemsList');
  list.querySelectorAll('.cart-item-card').forEach(c => c.remove());

  if (state.cart.length === 0) {
    document.getElementById('emptyCartState').style.display = 'block';
    document.getElementById('cartSubtotal').textContent = formatPrice(0);
    document.getElementById('cartTotal').textContent = formatPrice(0);
    return;
  }

  document.getElementById('emptyCartState').style.display = 'none';
  const totalDA = state.cart.reduce((s, i) => s + (i.priceDA * i.quantity), 0);
  document.getElementById('cartSubtotal').textContent = formatPrice(totalDA);
  document.getElementById('cartTotal').textContent = formatPrice(totalDA);

  state.cart.forEach((item, idx) => {
    const el = document.createElement('div');
    el.className = 'cart-item-card';
    el.innerHTML = `
      <div class="cart-item-img">${item.svg}</div>
      <div class="cart-item-details">
        <div class="cart-item-title">${item.title}</div>
        <div class="cart-item-variant">Option: <strong>${item.variant}</strong> • Qté: <strong>${item.quantity}</strong></div>
        <div class="cart-item-footer">
          <span class="cart-item-price">${formatPrice(item.priceDA * item.quantity)}</span>
          <button class="cart-item-remove" data-index="${idx}">Supprimer</button>
        </div>
      </div>
    `;
    list.appendChild(el);
  });

  list.querySelectorAll('.cart-item-remove').forEach(b => {
    b.addEventListener('click', () => {
      state.cart.splice(parseInt(b.dataset.index, 10), 1);
      audioSynth.playClick();
      updateCartDrawer();
    });
  });
}

// ==========================================================================
// 8. FLASH SALE COUNTDOWN TIMER
// ==========================================================================
function startCountdown() {
  let seconds = 4 * 3600 + 28 * 60 + 45;
  setInterval(() => {
    if (seconds > 0) seconds--;
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    document.getElementById('countHours').textContent = String(h).padStart(2, '0');
    document.getElementById('countMinutes').textContent = String(m).padStart(2, '0');
    document.getElementById('countSeconds').textContent = String(s).padStart(2, '0');
  }, 1000);
}

// ==========================================================================
// 9. BRANDING & SUPABASE + CLOUDFLARE R2 REALTIME SYNC
// ==========================================================================
function applyStoreBranding(settings) {
  const cfg = window.STORE_CONFIG || {};
  const name = settings?.store_name || cfg.storeName || 'NOVA_STORE';
  const accent = settings?.primary_color || cfg.theme?.accentColor;
  const bgDepth = settings?.bg_depth_color || cfg.theme?.bgDepthColor;

  document.title = `${name} — Boutique Officielle`;
  document.querySelectorAll('.brand-name').forEach(el => {
    el.textContent = name;
  });

  if (accent) {
    document.documentElement.style.setProperty('--accent-color', accent);
  }
  if (bgDepth) {
    document.documentElement.style.setProperty('--bg-depth', bgDepth);
  }
  if (settings?.r2_public_url && window.STORE_CONFIG) {
    window.STORE_CONFIG.r2PublicUrl = settings.r2_public_url;
  }
}

function mapDbProductToLocal(dbItem, existing = null) {
  const rawImg = dbItem.image_url || dbItem.photo_url || existing?.imageUrl || '';
  const resolvedImg = window.resolveMediaUrl ? window.resolveMediaUrl(rawImg) : rawImg;
  const variants = Array.isArray(dbItem.variants) && dbItem.variants.length > 0
    ? dbItem.variants
    : (existing?.variants || ['Standard']);

  return {
    id: dbItem.slug || existing?.id || `prod-${dbItem.id}`,
    dbId: dbItem.id,
    category: dbItem.category_slug || existing?.category || 'hightech',
    theme: dbItem.category_slug || existing?.theme || 'hightech',
    badge: dbItem.badge || existing?.badge || 'NOUVEAU PRODUIT',
    title: dbItem.title || existing?.title || 'Produit',
    priceDA: dbItem.price_da !== undefined ? dbItem.price_da : (existing?.priceDA || 0),
    origDA: dbItem.original_price_da !== undefined ? dbItem.original_price_da : (existing?.origDA || 0),
    rating: dbItem.rating || existing?.rating || 5.0,
    reviews: dbItem.reviews_count || existing?.reviews || 0,
    stock: dbItem.stock_quantity !== undefined ? dbItem.stock_quantity : (existing?.stock || 0),
    isFeatured: dbItem.is_featured !== undefined ? dbItem.is_featured : (existing?.isFeatured || false),
    isFlash: dbItem.is_flash_sale !== undefined ? dbItem.is_flash_sale : (existing?.isFlash || false),
    variants,
    desc: dbItem.description || existing?.desc || '',
    imageUrl: resolvedImg,
    galleryUrls: Array.isArray(dbItem.gallery_urls) ? dbItem.gallery_urls : [],
    svgHero: existing?.svgHero || CATALOG[0].svgHero
  };
}

async function initSupabaseLiveSync() {
  applyStoreBranding(null);
  if (!window.supabaseSync) return;
  const ok = await window.supabaseSync.init();
  if (ok && window.supabaseSync.client) {
    try {
      const [settings, dbCategories, dbProducts] = await Promise.all([
        window.supabaseSync.fetchStoreSettings(),
        window.supabaseSync.fetchCategories(),
        window.supabaseSync.fetchProducts()
      ]);

      if (settings) applyStoreBranding(settings);

      if (Array.isArray(dbCategories) && dbCategories.length > 0) {
        const filterBar = document.getElementById('categoryFilterBar');
        if (filterBar) {
          const allBtn = filterBar.querySelector('[data-category="all"]');
          filterBar.innerHTML = '';
          if (allBtn) filterBar.appendChild(allBtn);
          dbCategories.forEach(cat => {
            const btn = document.createElement('button');
            btn.className = `cat-pill ${state.activeFilter === cat.slug ? 'active' : ''}`;
            btn.dataset.category = cat.slug;
            btn.innerHTML = `
              <span class="cat-icon">${cat.icon || '📦'}</span>
              <span class="cat-name">${cat.name}</span>
              <span class="cat-badge" id="count-${cat.slug}">0</span>
            `;
            btn.addEventListener('click', () => {
              audioSynth.playClick();
              document.querySelectorAll('.category-filter-bar .cat-pill').forEach(b => b.classList.remove('active'));
              btn.classList.add('active');
              state.activeFilter = cat.slug;
              renderCatalogGrid();
            });
            filterBar.appendChild(btn);
          });
        }
      }

      if (Array.isArray(dbProducts) && dbProducts.length > 0) {
        dbProducts.forEach(dbItem => {
          const idx = CATALOG.findIndex(p => p.dbId === dbItem.id || p.id === dbItem.slug);
          if (idx !== -1) {
            CATALOG[idx] = mapDbProductToLocal(dbItem, CATALOG[idx]);
          } else {
            CATALOG.push(mapDbProductToLocal(dbItem));
          }
        });
        renderHeroProduct(state.currentHeroIndex);
        renderCatalogGrid();
      }
    } catch (e) {
      console.warn('Initial sync warning:', e);
    }

    // Listen to changes on products from Android App (UPDATE, INSERT, DELETE)
    window.addEventListener('supabase:product_changed', (e) => {
      const eventType = e.detail?.eventType;
      const updated = e.detail?.new;
      const oldRec = e.detail?.old;

      if (eventType === 'DELETE' && oldRec) {
        CATALOG = CATALOG.filter(p => p.dbId !== oldRec.id);
        renderCatalogGrid();
        showLiveSyncToast({ title: 'Catalogue', priceDA: 0, stock: 0 }, '⚡ Produit supprimé depuis l\'application Android.');
        return;
      }

      if (updated) {
        const idx = CATALOG.findIndex(p => p.dbId === updated.id || p.id === updated.slug);
        if (idx !== -1) {
          CATALOG[idx] = mapDbProductToLocal(updated, CATALOG[idx]);
          renderHeroProduct(state.currentHeroIndex);
          renderCatalogGrid();
          triggerProductBlink(CATALOG[idx], `⚡ Produit actualisé depuis Android : <strong>${CATALOG[idx].title}</strong> (${formatPrice(CATALOG[idx].priceDA)}) !`);
        } else if (eventType === 'INSERT') {
          const newProd = mapDbProductToLocal(updated);
          CATALOG.unshift(newProd);
          renderCatalogGrid();
          triggerProductBlink(newProd, `⚡ Nouveau produit ajouté depuis Android : <strong>${newProd.title}</strong> !`);
        }
      }
    });

    // Listen to dynamic category additions from Android
    window.addEventListener('supabase:category_changed', () => {
      initSupabaseLiveSync();
    });

    // Listen to branding / theme updates from Android
    window.addEventListener('supabase:store_changed', (e) => {
      const updatedSettings = e.detail?.new;
      if (updatedSettings) {
        applyStoreBranding(updatedSettings);
        audioSynth.playSuccess();
        showLiveSyncToast({ title: updatedSettings.store_name }, `🎨 Boutique actualisée en direct : <strong>${updatedSettings.store_name}</strong> !`);
      }
    });

    // Listen to orders changes
    window.addEventListener('supabase:order_changed', () => {
      loadAdminOrders();
    });
  }
}

// ==========================================================================
// 9.B ADMIN ORDERS & WHATSAPP AGENT MANAGER
// ==========================================================================
window.LOCAL_ORDERS = [
  {
    id: 'ord-101',
    customer_name: 'Amine Benali',
    customer_phone: '0555123456',
    wilaya: '16 - Alger',
    commune: 'Bab Ezzouar',
    address: 'Cité 5 Juillet, Bât 12',
    items: [{ title: 'AURASOUND PRO MAX WIRELESS', variant: 'Noir Sidéral', quantity: 1, priceDA: 14900 }],
    total_price_da: 14900,
    status: 'pending',
    whatsapp_status: 'pending',
    call_required: false
  },
  {
    id: 'ord-102',
    customer_name: 'Karim Ziani',
    customer_phone: '0770987654',
    wilaya: '31 - Oran',
    commune: 'Es Senia',
    address: 'Rue Didouche Mourad n°45',
    items: [{ title: 'HYPERFLIGHT GEN-3 CARBON', variant: 'Taille 42', quantity: 1, priceDA: 12500 }],
    total_price_da: 12500,
    status: 'pending',
    whatsapp_status: 'no_whatsapp',
    call_required: true,
    agent_notes: 'Numéro non enregistré sur WhatsApp -> Appel direct obligatoire'
  }
];

function escapeHtml(str) {
  if (!str) return '';
  return String(str).replace(/'/g, "\\'").replace(/"/g, '&quot;');
}

async function loadAdminOrders() {
  const container = document.getElementById('adminOrdersList');
  if (!container) return;

  let orders = [];
  if (window.supabaseSync?.isLive && window.supabaseSync.client) {
    try {
      const { data, error } = await window.supabaseSync.client
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(20);
      if (!error && data && data.length > 0) {
        orders = data;
      }
    } catch(err) {
      console.warn('Orders fetch error:', err);
    }
  }

  if (orders.length === 0) {
    orders = window.LOCAL_ORDERS;
  }

  const badgeEl = document.getElementById('adminOrdersBadge');
  if (badgeEl) badgeEl.textContent = orders.length;

  container.innerHTML = orders.map(ord => {
    const itemsText = Array.isArray(ord.items)
      ? ord.items.map(i => `${i.title || i.name} (${i.variant || 'Standard'}) x${i.quantity}`).join(', ')
      : 'Articles divers';
    const totalDA = ord.total_price_da || 0;
    const isCallRequired = ord.call_required;
    const cleanPhone = (ord.customer_phone || '').replace(/\D/g, '');
    const intlPhone = cleanPhone.startsWith('0') ? '213' + cleanPhone.substring(1) : cleanPhone;

    return `
      <div class="order-admin-card" id="order-card-${ord.id}">
        <div class="order-header-row">
          <div class="order-client-name">👤 ${ord.customer_name}</div>
          <span class="order-status-badge status-${ord.status}">${ord.status}</span>
        </div>
        <div class="order-info-line">📍 <strong>Wilaya :</strong> ${ord.wilaya} • <strong>Adresse :</strong> ${ord.commune ? ord.commune + ', ' : ''}${ord.address}</div>
        <div class="order-info-line">📞 <strong>Téléphone :</strong> ${ord.customer_phone}</div>
        <div class="order-info-line">📦 <strong>Articles :</strong> ${itemsText}</div>
        <div class="order-info-line">💵 <strong>Total :</strong> <span style="color: #facc15; font-weight: 800;">${formatPrice(totalDA)} (Paiement C.O.D)</span></div>

        ${isCallRequired ? `
          <div class="call-fallback-alert">
            <span>⚠️ <strong>ALERTE AGENT :</strong> Le client n'a pas WhatsApp ! Appel direct requis.</span>
            <a href="tel:${ord.customer_phone}" class="btn-call-client">📞 Appeler le client (${ord.customer_phone})</a>
          </div>
        ` : ''}

        <div class="order-actions-bar">
          <button class="btn-whatsapp-agent" onclick="window.sendWhatsAppVerification('${ord.id}', '${escapeHtml(ord.customer_name)}', '${intlPhone}', '${escapeHtml(ord.wilaya)}', '${escapeHtml(ord.address)}', '${escapeHtml(itemsText)}', ${totalDA})">
            📲 Confirmation WhatsApp (Agent)
          </button>
          
          ${!isCallRequired ? `
            <button class="btn-sm-refresh" style="color: #f87171;" onclick="window.flagNoWhatsApp('${ord.id}')">
              ❌ Pas de WhatsApp (Déclencher Appel)
            </button>
          ` : ''}

          <button class="btn-sm-refresh" style="color: #34d399;" onclick="window.updateOrderStatus('${ord.id}', 'confirmed')">
            ✅ Valider Commande
          </button>
        </div>
      </div>
    `;
  }).join('');
}

window.sendWhatsAppVerification = function(orderId, name, intlPhone, wilaya, address, items, total) {
  const msg = `Salam ${name} ! Ici l'équipe NOVA_STORE Algérie. 
Nous confirmons votre commande :
📦 Articles : ${items}
💵 Total à la livraison : ${Number(total).toLocaleString('fr-DZ')} DA
🚚 Destination : ${wilaya} (${address}) - Livraison Express 69 Wilayas 24 à 48h.

Confirmez-vous la disponibilité pour réceptionner le colis ? Répondez OUI pour expédition immédiate.`;
  const url = `https://api.whatsapp.com/send?phone=${intlPhone}&text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
};

window.flagNoWhatsApp = async function(orderId) {
  if (window.supabaseSync?.isLive && window.supabaseSync.client) {
    try {
      await window.supabaseSync.client
        .from('orders')
        .update({
          call_required: true,
          whatsapp_status: 'no_whatsapp',
          agent_notes: 'Client non joignable sur WhatsApp -> Appel direct obligatoire'
        })
        .eq('id', orderId);
    } catch(e) {}
  }
  const o = window.LOCAL_ORDERS.find(i => i.id === orderId);
  if (o) {
    o.call_required = true;
    o.whatsapp_status = 'no_whatsapp';
  }
  audioSynth.playClick();
  loadAdminOrders();
  alert(`⚠️ Notification Agent : Le client n'a pas WhatsApp !\nUn bouton d'appel direct a été activé pour appeler immédiatement le client.`);
};

window.updateOrderStatus = async function(orderId, newStatus) {
  if (window.supabaseSync?.isLive && window.supabaseSync.client) {
    try {
      await window.supabaseSync.client
        .from('orders')
        .update({ status: newStatus, updated_at: new Date().toISOString() })
        .eq('id', orderId);
    } catch(e) {}
  }
  const o = window.LOCAL_ORDERS.find(i => i.id === orderId);
  if (o) o.status = newStatus;
  audioSynth.playSuccess();
  loadAdminOrders();
  alert(`✅ Statut de la commande mis à jour : ${newStatus}`);
};

// ==========================================================================
// 10. INITIALIZATION
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  renderHeroProduct(0);
  setup3DParallax();
  renderCatalogGrid();
  startCountdown();
  initSupabaseLiveSync();

  // Navigation arrows
  document.getElementById('nextSlideBtn').addEventListener('click', () => {
    const next = (state.currentHeroIndex + 1) % HERO_DROPS.length;
    renderHeroProduct(next, 1);
  });
  document.getElementById('prevSlideBtn').addEventListener('click', () => {
    const prev = (state.currentHeroIndex - 1 + HERO_DROPS.length) % HERO_DROPS.length;
    renderHeroProduct(prev, -1);
  });

  // Variant Chips in Hero
  document.querySelectorAll('.variant-chips .variant-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.index, 10);
      renderHeroProduct(idx);
    });
  });

  // Pagination Thumbs
  document.querySelectorAll('.pagination-thumbs .thumb-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.index, 10);
      renderHeroProduct(idx);
    });
  });

  // Category Filter Pills
  document.querySelectorAll('.category-filter-bar .cat-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      audioSynth.playClick();
      document.querySelectorAll('.category-filter-bar .cat-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.activeFilter = btn.dataset.category;
      renderCatalogGrid();
    });
  });

  // Search input
  document.getElementById('catalogSearchInput').addEventListener('input', (e) => {
    state.searchQuery = e.target.value.trim();
    renderCatalogGrid();
  });

  // Sort selector
  document.getElementById('catalogSortSelect').addEventListener('change', (e) => {
    state.sortMethod = e.target.value;
    renderCatalogGrid();
  });

  // Stepper
  document.getElementById('qtyMinus').addEventListener('click', () => {
    if (state.currentQuantity > 1) {
      state.currentQuantity--;
      document.getElementById('qtyVal').textContent = state.currentQuantity;
    }
  });
  document.getElementById('qtyPlus').addEventListener('click', () => {
    const p = HERO_DROPS[state.currentHeroIndex];
    if (state.currentQuantity < p.stock) {
      state.currentQuantity++;
      document.getElementById('qtyVal').textContent = state.currentQuantity;
    }
  });

  // Add to Cart from Hero
  document.getElementById('addToCartBtn').addEventListener('click', () => {
    const p = HERO_DROPS[state.currentHeroIndex];
    addToCart(p, state.currentVariant || 'Standard', state.currentQuantity);
    state.currentQuantity = 1;
    document.getElementById('qtyVal').textContent = 1;
  });

  // Flash Sale Buy
  document.getElementById('flashBuyBtn').addEventListener('click', () => {
    const p = CATALOG.find(i => i.isFlash);
    if (p) addToCart(p, p.variants[0] || 'Standard', 1);
  });

  // Cart open / close
  document.getElementById('cartOpenBtn').addEventListener('click', () => {
    document.getElementById('cartBackdrop').classList.add('is-open');
  });
  document.getElementById('cartCloseBtn').addEventListener('click', () => {
    document.getElementById('cartBackdrop').classList.remove('is-open');
  });
  document.getElementById('cartBackdrop').addEventListener('click', (e) => {
    if (e.target === document.getElementById('cartBackdrop')) {
      document.getElementById('cartBackdrop').classList.remove('is-open');
    }
  });
  document.getElementById('emptyCartExploreBtn').addEventListener('click', () => {
    document.getElementById('cartBackdrop').classList.remove('is-open');
    document.getElementById('catalogSection').scrollIntoView({ behavior: 'smooth' });
  });

  // Checkout Modal
  document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (state.cart.length === 0) return;
    document.getElementById('cartBackdrop').classList.remove('is-open');
    const totalDA = state.cart.reduce((s, i) => s + (i.priceDA * i.quantity), 0);
    document.getElementById('orderSummaryBox').innerHTML = `
      <div><strong>Articles commandés :</strong></div>
      <ul style="padding-left: 20px; margin: 6px 0;">
        ${state.cart.map(i => `<li>${i.title} (${i.variant}) x ${i.quantity} — ${formatPrice(i.priceDA * i.quantity)}</li>`).join('')}
      </ul>
      <div style="font-size: 1.1rem; color: var(--accent-color); font-weight: 900; margin-top: 6px;">
        Total : ${formatPrice(totalDA)} (Livraison gratuite 58 Wilayas)
      </div>
    `;
    document.getElementById('orderModal').classList.remove('hidden');
  });

  document.getElementById('closeOrderModal').addEventListener('click', () => {
    document.getElementById('orderModal').classList.add('hidden');
  });

  document.getElementById('orderForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const orderData = {
      name: document.getElementById('orderCustName').value.trim(),
      phone: document.getElementById('orderCustPhone').value.trim(),
      wilaya: document.getElementById('orderCustWilaya').value,
      commune: document.getElementById('orderCustCommune').value.trim(),
      address: document.getElementById('orderCustAddress').value.trim(),
      items: state.cart.map(i => ({ title: i.title, variant: i.variant, quantity: i.quantity, priceDA: i.priceDA })),
      totalDA: state.cart.reduce((s, i) => s + (i.priceDA * i.quantity), 0)
    };

    const submitBtn = document.getElementById('orderSubmitBtn');
    submitBtn.disabled = true;
    submitBtn.querySelector('.btn-text').textContent = 'ENREGISTREMENT...';

    const res = await window.supabaseSync.submitOrder(orderData);
    submitBtn.disabled = false;
    submitBtn.querySelector('.btn-text').textContent = 'CONFIRMER MA COMMANDE';

    if (res.success) {
      audioSynth.playSuccess();
      alert(`🎉 Félicitations ${orderData.name} !\nVotre commande a été transmise.\nNotre équipe vous appellera sur le ${orderData.phone} pour confirmer l'expédition vers ${orderData.wilaya}.`);
      state.cart = [];
      updateCartDrawer();
      document.getElementById('orderModal').classList.add('hidden');
      document.getElementById('orderForm').reset();
    } else {
      alert('Erreur lors de la commande: ' + (res.error || 'Veuillez réessayer.'));
    }
  });

  // Currency Switcher
  document.querySelectorAll('.currency-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      audioSynth.playClick();
      document.querySelectorAll('.currency-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.currentCurrency = btn.dataset.currency;
      renderHeroProduct(state.currentHeroIndex);
      renderCatalogGrid();
      updateCartDrawer();
    });
  });

  // Sound Toggle (Optional)
  const sfxBtn = document.getElementById('sfxToggle');
  if (sfxBtn) {
    sfxBtn.addEventListener('click', () => {
      state.sfxEnabled = !state.sfxEnabled;
      document.querySelector('.sfx-on-icon')?.classList.toggle('hidden', !state.sfxEnabled);
      document.querySelector('.sfx-off-icon')?.classList.toggle('hidden', state.sfxEnabled);
      if (state.sfxEnabled) audioSynth.playClick();
    });
  }

  // Phone Simulator Toggle (Optional)
  const phoneBtn = document.getElementById('phoneSimToggle');
  if (phoneBtn) {
    phoneBtn.addEventListener('click', () => {
      state.isPhoneSimActive = !state.isPhoneSimActive;
      document.getElementById('phoneSimulatorOverlay')?.classList.toggle('hidden', !state.isPhoneSimActive);
      audioSynth.playClick();
      if (state.isPhoneSimActive) updatePhoneMirror();
    });
  }
  document.getElementById('closePhoneSimBtn')?.addEventListener('click', () => {
    state.isPhoneSimActive = false;
    document.getElementById('phoneSimulatorOverlay')?.classList.add('hidden');
  });

  // Admin Modal
  const adminSelect = document.getElementById('adminProductSelect');
  if (adminSelect) {
    CATALOG.forEach((p, idx) => {
      const opt = document.createElement('option');
      opt.value = idx;
      opt.textContent = `${p.category.toUpperCase()} — ${p.title}`;
      adminSelect.appendChild(opt);
    });

    function populateAdminForm(idx) {
      const p = CATALOG[idx];
      if (!p) return;
      const priceInput = document.getElementById('adminPriceInput');
      const origInput = document.getElementById('adminOrigPriceInput');
      const stockInput = document.getElementById('adminStockInput');
      if (priceInput) priceInput.value = p.priceDA;
      if (origInput) origInput.value = p.origDA;
      if (stockInput) stockInput.value = p.stock;
    }
    populateAdminForm(0);

    adminSelect.addEventListener('change', (e) => populateAdminForm(parseInt(e.target.value, 10)));
  }

  const adminBtn = document.getElementById('adminModalBtn');
  if (adminBtn) {
    adminBtn.addEventListener('click', () => {
      document.getElementById('adminModal')?.classList.remove('hidden');
      loadAdminOrders();
      audioSynth.playClick();
    });
  }
  document.getElementById('closeAdminModal')?.addEventListener('click', () => {
    document.getElementById('adminModal')?.classList.add('hidden');
  });

  const refreshBtn = document.getElementById('refreshOrdersBtn');
  if (refreshBtn) {
    refreshBtn.addEventListener('click', () => {
      audioSynth.playClick();
      loadAdminOrders();
    });
  }

  document.querySelectorAll('.admin-tab-btn').forEach(tab => {
    tab.addEventListener('click', () => {
      audioSynth.playClick();
      document.querySelectorAll('.admin-tab-btn').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.admin-tab-content').forEach(c => c.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(`tab-${tab.dataset.tab}`).classList.add('active');
      if (tab.dataset.tab === 'orders') {
        loadAdminOrders();
      }
    });
  });

  document.getElementById('adminSaveBtn').addEventListener('click', async () => {
    const idx = parseInt(adminSelect.value, 10);
    const prod = CATALOG[idx];
    const newPrice = parseInt(document.getElementById('adminPriceInput').value, 10);
    const newOrig = parseInt(document.getElementById('adminOrigPriceInput').value, 10);
    const newStock = parseInt(document.getElementById('adminStockInput').value, 10);

    prod.priceDA = newPrice;
    prod.origDA = newOrig;
    prod.stock = newStock;

    if (window.supabaseSync?.isLive && window.supabaseSync.client) {
      try {
        await window.supabaseSync.client.from('products').update({
          price_da: newPrice,
          original_price_da: newOrig,
          stock_quantity: newStock,
          updated_at: new Date().toISOString()
        }).eq('id', prod.dbId);
      } catch(e) {
        console.warn('Sync error:', e);
      }
    }

    renderHeroProduct(state.currentHeroIndex);
    renderCatalogGrid();
    triggerProductBlink(prod, `⚡ Modification enregistrée pour <strong>${prod.title}</strong> (Prix: ${formatPrice(newPrice)} | Stock: ${newStock}) !`);
    document.getElementById('adminModal').classList.add('hidden');
  });
});
