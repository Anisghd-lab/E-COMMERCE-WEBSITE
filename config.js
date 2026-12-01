/**
 * ============================================================================
 * E-COMMERCE-WEBSITE — CONFIGURATION CLIENT UNIQUE (PLUG & PLAY)
 * ============================================================================
 * Pour déployer cette boutique chez un nouveau client, modifiez UNIQUEMENT
 * ce fichier (nom, couleurs, clés Supabase et URL Cloudflare R2).
 * Aucune clé secrète R2 ne doit être placée ici (lecture CDN publique uniquement).
 */

window.STORE_CONFIG = {
  // 1. Identité de la Boutique
  storeName: 'NOVA_STORE',
  pageTitle: 'NOVA_STORE — Boutique Officielle',
  currency: 'DA',

  // 2. Couleurs Principales du Thème (surchargées aussi par Supabase store_settings)
  theme: {
    accentColor: '#38bdf8',
    bgDepthColor: '#03131e'
  },

  // 3. Connexion Supabase (Base de données & Realtime)
  supabaseUrl: 'https://hihqkfltbirmgueaiiby.supabase.co',
  supabaseAnonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhpaHFrZmx0YmlybWd1ZWFpaWJ5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU4ODQzNzMsImV4cCI6MjExMTQ2MDM3M30.q5Q3v07i4INLV7rsMempZzL485qKESLcjBss1rFz_l4',
  supabaseProjectId: 'hihqkfltbirmgueaiiby',

  // 4. Stockage Médias Cloudflare R2 (10 Go gratuits, zéro egress)
  r2PublicUrl: 'https://pub-e7030705943746398d9ad29859efb92e.r2.dev',
  r2WorkerCdnUrl: 'https://e-commerce-website-r2.dili-express-notifications-dispatcher.workers.dev',

  isConfigured: function () {
    return Boolean(this.supabaseUrl && this.supabaseAnonKey && this.supabaseUrl.startsWith('https://'));
  }
};

// Compatibilité rétroactive interne
window.SUPABASE_CONFIG = {
  url: window.STORE_CONFIG.supabaseUrl,
  anonKey: window.STORE_CONFIG.supabaseAnonKey,
  projectId: window.STORE_CONFIG.supabaseProjectId,
  r2PublicUrl: window.STORE_CONFIG.r2PublicUrl,
  isConfigured: () => window.STORE_CONFIG.isConfigured()
};

/**
 * Résout une URL complète (https://...) ou une clé R2 relative (ex: "products/casque.webp")
 * vers le CDN Cloudflare R2.
 */
window.resolveMediaUrl = function (pathOrUrl) {
  if (!pathOrUrl) return '';
  if (/^https?:\/\//i.test(pathOrUrl) || String(pathOrUrl).startsWith('data:')) {
    return pathOrUrl;
  }
  const base = (window.STORE_CONFIG.r2PublicUrl || window.STORE_CONFIG.r2WorkerCdnUrl || '').replace(/\/+$/, '');
  const cleanKey = String(pathOrUrl).replace(/^\/+/, '');
  return base ? `${base}/${cleanKey}` : cleanKey;
};
