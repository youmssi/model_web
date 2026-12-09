import { defineCloudflareConfig } from "@opennextjs/cloudflare"

// The site is fully prerendered, so the default in-memory cache is enough.
// To add ISR across colos later, enable the R2 incremental cache:
// import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache"
// and pass `incrementalCache: r2IncrementalCache` below.
// See https://opennext.js.org/cloudflare/caching
export default defineCloudflareConfig({})
