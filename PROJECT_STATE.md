# 📋 PROJECT STATE : E-COMMERCE-WEBSITE & E-COMMERCE WEB-GESTION

> **Vitrine Web** : `E-COMMERCE-WEBSITE` — Boutique 3D Temps Réel (Dinar Algérien `DA`, Checkout 69 Wilayas, Effet Blink Néon)  
> **Application Android Admin** : `E-COMMERCE WEB-GESTION` (Kotlin + Jetpack Compose)  
> **Stockage Médias (10 Go)** : Cloudflare R2 Bucket `e-commerce-website-media` + Worker CDN `e-commerce-website-r2`  
> **Base de Données & Realtime** : Supabase (`hihqkfltbirmgueaiiby`) — Tables `store_settings`, `categories`, `products`, `orders`  
> **Date de mise à jour** : 1 Décembre 2026  

---

## 1. 🏗️ Architecture White-Label (Plug & Play Client)

Pour dupliquer ce système complet chez un nouveau client, **seuls 2 fichiers de configuration** sont à modifier :
1. **Site Web ([`config.js`](file:///root/E-COMMERCE-WEBSITE/config.js))** : Nom de boutique, couleurs du thème, URL/Anon Key Supabase et URL publique R2.
2. **App Android ([`ClientConfig.kt`](file:///root/E-COMMERCE-WEB-GESTION/app/src/main/java/com/novastore/admin/config/ClientConfig.kt))** : Clés Supabase et jeton Worker Cloudflare R2.
3. **Migration SQL Clean ([`clean_migration.sql`](file:///root/E-COMMERCE-WEBSITE/supabase/clean_migration.sql))** : Script autonome pour initialiser la base Supabase en 1 clic.

---

## 2. 🌐 Dépôts GitHub & Ressources Déployées

- **Dépôt Site Web** : `https://github.com/Anisghd-lab/E-COMMERCE-WEBSITE`
- **Dépôt App Android** : [Anisghd-lab/E-COMMERCE-WEB-GESTION](https://github.com/Anisghd-lab/E-COMMERCE-WEB-GESTION)
- **Cloudflare R2 Public CDN** : `https://pub-e7030705943746398d9ad29859efb92e.r2.dev`
- **Cloudflare Worker Upload/CDN** : `https://e-commerce-website-r2.dili-express-notifications-dispatcher.workers.dev`
- **Aperçu Local Web** : `http://127.0.0.1:5500`

### Fichiers Clés
- [`index.html`](file:///root/E-COMMERCE-WEBSITE/index.html)
- [`styles.css`](file:///root/E-COMMERCE-WEBSITE/styles.css)
- [`config.js`](file:///root/E-COMMERCE-WEBSITE/config.js)
- [`supabase-client.js`](file:///root/E-COMMERCE-WEBSITE/supabase-client.js)
- [`app.js`](file:///root/E-COMMERCE-WEBSITE/app.js)
- [`cloudflare-r2/worker.js`](file:///root/E-COMMERCE-WEBSITE/cloudflare-r2/worker.js)
- [`supabase/clean_migration.sql`](file:///root/E-COMMERCE-WEBSITE/supabase/clean_migration.sql)
