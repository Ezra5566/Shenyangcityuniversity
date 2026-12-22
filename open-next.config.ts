import { defineCloudflareConfig } from '@opennextjs/cloudflare';
import staticAssetsIncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache';

/**
 * Cloudflare OpenNext configuration.
 *
 * The portal is statically rendered per locale, so prerendered pages use the
 * read-only Workers Static Assets cache. No R2 bucket, queue or tag cache is
 * required. Vercel and local development do not read this file.
 */
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
