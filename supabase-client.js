/**
 * E-COMMERCE-WEBSITE — SUPABASE CLIENT & REALTIME SYNC ENGINE
 * Connexion directe aux tables : categories, products, orders, store_settings
 */

class SupabaseSyncManager {
  constructor() {
    this.client = null;
    this.isLive = false;
    this.channel = null;
  }

  async init() {
    const config = window.STORE_CONFIG || window.SUPABASE_CONFIG;
    const url = config?.supabaseUrl || config?.url;
    const key = config?.supabaseAnonKey || config?.anonKey;

    if (url && key && url.startsWith('https://') && window.supabase) {
      try {
        this.client = window.supabase.createClient(url, key);
        this.isLive = true;
        console.log('⚡ [Supabase] Connecté à E-COMMERCE-WEBSITE:', url);
        this.subscribeRealtime();
        return true;
      } catch (err) {
        console.warn('⚠️ [Supabase] Échec initialisation, mode local actif:', err);
        this.isLive = false;
      }
    }
    return false;
  }

  // Récupération de la configuration branding du client (nom, couleurs, R2)
  async fetchStoreSettings() {
    if (!this.isLive || !this.client) return null;
    try {
      const { data, error } = await this.client
        .from('store_settings')
        .select('*')
        .limit(1)
        .maybeSingle();
      if (error) return null;
      return data;
    } catch {
      return null;
    }
  }

  // Récupération des catégories dynamiques
  async fetchCategories() {
    if (!this.isLive || !this.client) return null;
    try {
      const { data, error } = await this.client
        .from('categories')
        .select('id, slug, name, icon, accent_color, display_order')
        .order('display_order', { ascending: true });
      if (error) return null;
      return data;
    } catch {
      return null;
    }
  }

  // Récupération des produits actifs (colonnes exactes du schéma clean)
  async fetchProducts() {
    if (!this.isLive || !this.client) return null;
    try {
      const { data, error } = await this.client
        .from('products')
        .select(`
          id,
          slug,
          category_slug,
          badge,
          title,
          description,
          price_da,
          original_price_da,
          accent_color,
          rating,
          reviews_count,
          stock_quantity,
          is_featured,
          is_flash_sale,
          is_active,
          variants,
          display_order,
          image_url,
          photo_url,
          gallery_urls
        `)
        .eq('is_active', true)
        .order('display_order', { ascending: true });

      if (error) {
        console.warn('⚠️ [Supabase] Erreur récupération produits:', error.message);
        return null;
      }
      console.log(`✅ [Supabase] ${data.length} produits synchronisés.`);
      return data;
    } catch (err) {
      console.warn('⚠️ [Supabase] Exception réseau:', err);
      return null;
    }
  }

  // Abonnement Realtime multi-tables (Mises à jour instantanées depuis l'app mobile Android)
  subscribeRealtime() {
    if (!this.isLive || !this.client) return;

    try {
      this.channel = this.client
        .channel('ecommerce_website_realtime')
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: 'products' },
          (payload) => {
            console.log('⚡ [Realtime] Produit modifié:', payload);
            window.dispatchEvent(new CustomEvent('supabase:product_changed', { detail: payload }));
          }
        )
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: 'categories' },
          (payload) => {
            console.log('⚡ [Realtime] Catégorie modifiée:', payload);
            window.dispatchEvent(new CustomEvent('supabase:category_changed', { detail: payload }));
          }
        )
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: 'store_settings' },
          (payload) => {
            console.log('⚡ [Realtime] Paramètres boutique modifiés:', payload);
            window.dispatchEvent(new CustomEvent('supabase:store_changed', { detail: payload }));
          }
        )
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: 'orders' },
          (payload) => {
            console.log('⚡ [Realtime] Commande mise à jour:', payload);
            window.dispatchEvent(new CustomEvent('supabase:order_changed', { detail: payload }));
          }
        )
        .subscribe((status) => {
          console.log('📡 [Supabase Realtime] Statut:', status);
        });
    } catch (err) {
      console.error('Erreur inscription Realtime:', err);
    }
  }

  // Enregistrement d'une commande client (Cash On Delivery 69 Wilayas)
  async submitOrder(orderData) {
    if (!this.isLive || !this.client) {
      return { success: true, offline: true };
    }

    try {
      const { data, error } = await this.client
        .from('orders')
        .insert([{
          customer_name: orderData.name,
          customer_phone: orderData.phone,
          wilaya: orderData.wilaya,
          commune: orderData.commune || '',
          address: orderData.address,
          items: orderData.items,
          total_price_da: orderData.totalDA,
          status: 'pending',
          whatsapp_status: 'pending',
          call_required: false
        }])
        .select();

      if (error) throw error;
      return { success: true, data };
    } catch (err) {
      console.error('Erreur soumission commande Supabase:', err);
      return { success: false, error: err.message };
    }
  }
}

window.supabaseSync = new SupabaseSyncManager();
