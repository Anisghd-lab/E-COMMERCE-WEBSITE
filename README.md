# ⚡ E-COMMERCE-WEBSITE — Template Boutique 3D Temps Réel (Supabase + Cloudflare R2)

Template e-commerce **White-Label** prêt à être vendu et déployé pour plusieurs clients :
- **Nom, couleurs, clés Supabase et URL Cloudflare R2** centralisés dans un **seul fichier** : [`config.js`](config.js).
- **Stockage Médias Cloudflare R2 (10 Go gratuits, zéro frais de bande passante)** via Worker CDN [`cloudflare-r2/worker.js`](cloudflare-r2/worker.js).
- **Base de Données & Temps Réel Supabase** via un script SQL autonome : [`supabase/clean_migration.sql`](supabase/clean_migration.sql).
- **Synchronisation Instantanée (Effet Blink Néon)** : chaque modification (prix, stock, photo R2, nouveau produit, nom/couleur) effectuée depuis l'application Android [**E-COMMERCE WEB-GESTION**](https://github.com/Anisghd-lab/E-COMMERCE-WEB-GESTION) met à jour la vitrine en temps réel sans rechargement de page.
- **Devise 100% Dinar Algérien (`DA`)** & formulaire de commande Cash On Delivery couvrant les **69 Wilayas d'Algérie**.

---

## 🛠️ Déploiement pour un Nouveau Client (2 Minutes)

### 1. Initialiser Supabase
Dans le **SQL Editor** du nouveau projet Supabase client, exécutez le fichier unique :
```text
supabase/clean_migration.sql
```
Il crée proprement les 4 tables (`store_settings`, `categories`, `products`, `orders`), les index, les règles RLS et active `supabase_realtime`.

### 2. Configurer le Stockage Cloudflare R2 (10 Go)
Déployez le Worker dans `cloudflare-r2/` (`wrangler deploy`) avec le secret `R2_UPLOAD_TOKEN` et liez un bucket R2 (ex. `e-commerce-website-media`).

### 3. Personnaliser `config.js`
Modifiez **uniquement** [`config.js`](config.js) :
```js
window.STORE_CONFIG = {
  storeName: 'NOM_BOUTIQUE_CLIENT',
  theme: { accentColor: '#38bdf8', bgDepthColor: '#03131e' },
  supabaseUrl: 'https://VOTRE_PROJET.supabase.co',
  supabaseAnonKey: 'VOTRE_ANON_KEY',
  r2PublicUrl: 'https://pub-VOTRE_BUCKET.r2.dev'
};
```

---

## 📂 Structure Clean du Projet

```text
E-COMMERCE-WEBSITE/
├── config.js                   # Configuration client unique (Nom, Couleurs, Clés API)
├── index.html                  # Showcase 3D Hero, Catalogue filtrable & Checkout 69 Wilayas
├── styles.css                  # Design System Dark OLED, Liquid Glass & Animation Blink
├── app.js                      # Moteur Parallaxe 3D, Panier C.O.D & Sync Realtime
├── supabase-client.js          # Connecteur Supabase Multi-Tables & WebSocket Realtime
├── cloudflare-r2/
│   ├── worker.js               # API Upload sécurisée + CDN R2 avec Cache-Control immutable
│   └── wrangler.toml           # Configuration Cloudflare Workers + Binding R2
└── supabase/
    └── clean_migration.sql     # Migration SQL propre et autonome pour tout nouveau client
```

---

## 🚀 Aperçu Local

```bash
python3 -m http.server 5500
```
Ouvrir **`http://127.0.0.1:5500`**.
