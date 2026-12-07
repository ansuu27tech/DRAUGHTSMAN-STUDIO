/**
 * Draughtsman Studio — Same-Domain Release, Media & Security Edge Worker
 *
 * Serves official ARCHI DRAFT installers (.apk, .exe), public release manifests,
 * and static SPA assets under draughtsmanstudio.com (www.draughtsmanstudio.com &
 * archidraft.draughtsmanstudio.com) with hardened HTTP security headers and
 * DPDP Act, 2023 Section 8(5) technical safeguards.
 */

const UPSTREAM_WORKER_ORIGIN = 'https://archi-draft-worker.imserratex.workers.dev';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Range, Accept',
  'Access-Control-Expose-Headers':
    'Content-Type, Content-Disposition, Content-Length, Content-Range, Accept-Ranges, ETag',
};

const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' data: blob: https://*.draughtsmanstudio.com https://res.cloudinary.com https://images.unsplash.com https://*.supabase.co",
  "media-src 'self' https://*.draughtsmanstudio.com https://archi-draft-worker.imserratex.workers.dev blob:",
  "connect-src 'self' https://*.draughtsmanstudio.com https://*.workers.dev https://*.pages.dev https://*.vercel.app https://formsubmit.co https://*.supabase.co https://fonts.googleapis.com https://fonts.gstatic.com",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self' https://formsubmit.co",
  'upgrade-insecure-requests',
].join('; ');

const BASE_SECURITY_HEADERS = {
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy':
    'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=(), browsing-topics=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'X-Permitted-Cross-Domain-Policies': 'none',
};

function withSecurityHeaders(response, { isBinaryOrApi = false } = {}) {
  const headers = new Headers(response.headers);
  for (const [key, value] of Object.entries(BASE_SECURITY_HEADERS)) {
    if (!headers.has(key)) {
      headers.set(key, value);
    }
  }
  if (!isBinaryOrApi && !headers.has('Content-Security-Policy')) {
    headers.set('Content-Security-Policy', CONTENT_SECURITY_POLICY);
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const pathname = url.pathname;

    if (request.method === 'OPTIONS' && (pathname.startsWith('/downloads/') || pathname.startsWith('/api/public/'))) {
      return withSecurityHeaders(new Response(null, { status: 204, headers: CORS_HEADERS }), {
        isBinaryOrApi: true,
      });
    }

    // 1. Public release manifest -> rewrite download URLs onto this draughtsmanstudio.com origin
    if ((request.method === 'GET' || request.method === 'HEAD') && pathname === '/api/public/downloads') {
      try {
        const upstreamRes = await fetch(`${UPSTREAM_WORKER_ORIGIN}/api/public/downloads`, {
          method: 'GET',
          headers: { Accept: 'application/json' },
        });
        if (!upstreamRes.ok) {
          return withSecurityHeaders(
            new Response(upstreamRes.body, {
              status: upstreamRes.status,
              headers: { ...CORS_HEADERS, 'Content-Type': 'application/json; charset=utf-8' },
            }),
            { isBinaryOrApi: true }
          );
        }
        const manifest = await upstreamRes.json();
        const publicOrigin = url.origin.includes('draughtsmanstudio.com')
          ? url.origin
          : 'https://archidraft.draughtsmanstudio.com';

        if (manifest && Array.isArray(manifest.releases)) {
          manifest.releases = manifest.releases.map((item) => ({
            ...item,
            url: `${publicOrigin}/downloads/${encodeURIComponent(item.slug || item.downloadName)}`,
          }));
        }

        return withSecurityHeaders(
          new Response(JSON.stringify(manifest), {
            status: 200,
            headers: {
              ...CORS_HEADERS,
              'Content-Type': 'application/json; charset=utf-8',
              'Cache-Control': 'no-store, max-age=0',
            },
          }),
          { isBinaryOrApi: true }
        );
      } catch {
        return withSecurityHeaders(
          new Response(JSON.stringify({ error: 'Upstream release registry unreachable' }), {
            status: 502,
            headers: { ...CORS_HEADERS, 'Content-Type': 'application/json; charset=utf-8' },
          }),
          { isBinaryOrApi: true }
        );
      }
    }

    // 2. Same-domain binary installer / APK stream (/downloads/:filename or /api/public/downloads/:filename)
    const isCleanDownload = pathname.startsWith('/downloads/');
    const isApiPublicAsset = pathname.startsWith('/api/public/');

    if ((request.method === 'GET' || request.method === 'HEAD') && (isCleanDownload || isApiPublicAsset)) {
      const candidateSegment = isCleanDownload
        ? pathname.slice('/downloads/'.length)
        : pathname.slice('/api/public/'.length);

      let decodedSegment = candidateSegment;
      try {
        decodedSegment = decodeURIComponent(candidateSegment);
      } catch {
        return withSecurityHeaders(
          new Response(JSON.stringify({ error: 'Malformed request path' }), {
            status: 400,
            headers: { ...CORS_HEADERS, 'Content-Type': 'application/json; charset=utf-8' },
          }),
          { isBinaryOrApi: true }
        );
      }

      if (
        !decodedSegment ||
        decodedSegment.includes('..') ||
        decodedSegment.includes('\\') ||
        decodedSegment.includes('\0')
      ) {
        return withSecurityHeaders(
          new Response(JSON.stringify({ error: 'Invalid resource path' }), {
            status: 400,
            headers: { ...CORS_HEADERS, 'Content-Type': 'application/json; charset=utf-8' },
          }),
          { isBinaryOrApi: true }
        );
      }

      const upstreamPath = isCleanDownload
        ? `/api/public/downloads/${pathname.slice('/downloads/'.length)}`
        : pathname;
      const upstreamUrl = `${UPSTREAM_WORKER_ORIGIN}${upstreamPath}${url.search}`;

      const forwardHeaders = new Headers();
      const range = request.headers.get('Range');
      if (range) forwardHeaders.set('Range', range);
      const ifNoneMatch = request.headers.get('If-None-Match');
      if (ifNoneMatch) forwardHeaders.set('If-None-Match', ifNoneMatch);

      const upstreamRes = await fetch(upstreamUrl, {
        method: request.method,
        headers: forwardHeaders,
      });

      const responseHeaders = new Headers(upstreamRes.headers);
      for (const [k, v] of Object.entries(CORS_HEADERS)) {
        responseHeaders.set(k, v);
      }

      return withSecurityHeaders(
        new Response(upstreamRes.body, {
          status: upstreamRes.status,
          statusText: upstreamRes.statusText,
          headers: responseHeaders,
        }),
        { isBinaryOrApi: true }
      );
    }

    // 3. Default static SPA assets
    if (env && env.ASSETS && typeof env.ASSETS.fetch === 'function') {
      const assetRes = await env.ASSETS.fetch(request);
      return withSecurityHeaders(assetRes, { isBinaryOrApi: false });
    }

    return withSecurityHeaders(new Response('Not Found', { status: 404 }), { isBinaryOrApi: false });
  },
};
