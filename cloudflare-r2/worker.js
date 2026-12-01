/**
 * E-COMMERCE WEB-GESTION — Cloudflare R2 Media CDN & Upload Worker
 * Bucket: ecommerce-media (10 GB Free Storage, Zero Egress)
 * Performance: Cache-Control immutable + Edge Cache + WebP/AVIF ready
 */

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, HEAD, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Filename',
  'Access-Control-Max-Age': '86400',
};

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...CORS_HEADERS,
    },
  });
}

function isAuthorized(request, env) {
  const auth = request.headers.get('Authorization') || '';
  const token = auth.replace(/^Bearer\s+/i, '').trim();
  return Boolean(env.R2_UPLOAD_TOKEN && token && token === env.R2_UPLOAD_TOKEN);
}

export default {
  async fetch(request, env, ctx) {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    const url = new URL(request.url);
    const path = url.pathname.replace(/^\/+/, '');

    // Health check endpoint
    if (request.method === 'GET' && (path === '' || path === 'health')) {
      return jsonResponse({
        status: 'ok',
        service: 'e-commerce-website-r2',
        bucket: 'e-commerce-website-media',
        r2PublicUrl: env.R2_PUBLIC_URL || null,
        storageQuota: '10 GB Free Tier',
      });
    }

    // Public Cached Media Delivery (GET / HEAD)
    if (request.method === 'GET' || request.method === 'HEAD') {
      const key = path.startsWith('media/') ? path.slice('media/'.length) : path;
      if (!key) return jsonResponse({ error: 'Missing object key' }, 400);

      // Edge cache lookup first
      const cache = caches.default;
      const cacheKey = new Request(url.toString(), request);
      const cached = await cache.match(cacheKey);
      if (cached) return cached;

      const object = await env.MEDIA_BUCKET.get(key);
      if (!object) {
        return jsonResponse({ error: 'Media not found', key }, 404);
      }

      const headers = new Headers();
      object.writeHttpMetadata(headers);
      headers.set('etag', object.httpEtag);
      headers.set('Cache-Control', 'public, max-age=31536000, immutable');
      Object.entries(CORS_HEADERS).forEach(([k, v]) => headers.set(k, v));

      const response = new Response(request.method === 'HEAD' ? null : object.body, { headers });
      ctx.waitUntil(cache.put(cacheKey, response.clone()));
      return response;
    }

    // Authenticated Upload (POST /upload or PUT /upload)
    if ((request.method === 'POST' || request.method === 'PUT') && path.startsWith('upload')) {
      if (!isAuthorized(request, env)) {
        return jsonResponse({ error: 'Unauthorized: invalid or missing upload token' }, 401);
      }

      const contentType = request.headers.get('Content-Type') || 'application/octet-stream';
      let fileBytes;
      let key = url.searchParams.get('key') || '';

      if (contentType.includes('multipart/form-data')) {
        const formData = await request.formData();
        const file = formData.get('file');
        const customKey = formData.get('key');
        if (!file || typeof file === 'string') {
          return jsonResponse({ error: 'Missing file field in multipart form-data' }, 400);
        }
        fileBytes = await file.arrayBuffer();
        const ext = (file.name && file.name.includes('.')) ? file.name.split('.').pop().toLowerCase() : 'webp';
        key = (customKey && String(customKey).trim()) || `products/${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${ext}`;
        await env.MEDIA_BUCKET.put(key, fileBytes, {
          httpMetadata: {
            contentType: file.type || 'image/webp',
            cacheControl: 'public, max-age=31536000, immutable',
          },
        });
        const publicBase = (env.R2_PUBLIC_URL || url.origin).replace(/\/+$/, '');
        return jsonResponse({
          success: true,
          key,
          size: fileBytes.byteLength,
          contentType: file.type || 'image/webp',
          url: `${publicBase}/${key}`,
          workerUrl: `${url.origin}/${key}`,
        }, 201);
      } else {
        const rawName = request.headers.get('X-Filename') || 'upload.webp';
        const ext = rawName.includes('.') ? rawName.split('.').pop().toLowerCase() : 'webp';
        key = key.trim() || `products/${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${ext}`;
        fileBytes = await request.arrayBuffer();
        await env.MEDIA_BUCKET.put(key, fileBytes, {
          httpMetadata: {
            contentType,
            cacheControl: 'public, max-age=31536000, immutable',
          },
        });
        const publicBase = (env.R2_PUBLIC_URL || url.origin).replace(/\/+$/, '');
        return jsonResponse({
          success: true,
          key,
          size: fileBytes.byteLength,
          contentType,
          url: `${publicBase}/${key}`,
          workerUrl: `${url.origin}/${key}`,
        }, 201);
      }
    }

    // Authenticated Delete (DELETE /media/<key>)
    if (request.method === 'DELETE') {
      if (!isAuthorized(request, env)) {
        return jsonResponse({ error: 'Unauthorized' }, 401);
      }
      const key = path.startsWith('media/') ? path.slice('media/'.length) : path;
      if (!key) return jsonResponse({ error: 'Missing key' }, 400);
      await env.MEDIA_BUCKET.delete(key);
      return jsonResponse({ success: true, deleted: key });
    }

    return jsonResponse({ error: 'Method not allowed' }, 405);
  },
};
