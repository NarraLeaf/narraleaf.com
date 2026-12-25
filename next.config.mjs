import { networkInterfaces } from 'node:os';
import path from 'node:path';
import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

/**
 * How long a browser may keep an image under `/static/img` before asking again.
 *
 * Next serves `public/` with `max-age=0, must-revalidate`, which is why nothing
 * on the site appeared instantly on a second visit: every picture cost a round
 * trip to be told it had not changed.
 *
 * What is left under this path is the docs screenshots and the brand mark. The
 * demo captures used to be here too and are now imported from `src/assets`, so
 * the build emits them to `/_next/static/media` under a content hash and Next
 * gives them a year and `immutable` on its own — see `src/assets/studio-slides`.
 *
 * Thirty days here, and deliberately not `immutable`, because these paths still
 * carry no hash: publishing a new docs screenshot under an old name means
 * waiting the window out, and `immutable` would extend that to a reload the
 * visitor has to think to perform. Renaming the file busts it at once, and
 * `vercel cache invalidate --srcimg <path>` clears the optimizer's copy — though
 * neither reaches a browser that already has one.
 */
const IMAGE_MAX_AGE_SECONDS = 60 * 60 * 24 * 30;

// Set only for local preview (`NEXT_PREVIEW_DYNAMIC=1`); production builds leave it unset.
const previewDynamic = process.env.NEXT_PREVIEW_DYNAMIC === '1';

/**
 * `yarn build` runs `next build --webpack`, not Next 16's default Turbopack,
 * for memory. Vercel builds the site on a machine with 4 cores and 8 GB, and
 * Turbopack's compile of it - some 930 MDX pages, reached from most routes
 * through `@/lib/source` - peaks right at that ceiling, so whether a build
 * survives is chance: on a copy of that machine, the tree Vercel last built
 * was killed for memory and the one it then failed on went through. Webpack
 * builds the same site in about 5 GB, taking roughly a quarter longer.
 *
 * The bundler is chosen on the command line, which is why the switch lives in
 * `package.json`. To try Turbopack again, build on a machine held to 4 cores
 * and 8 GB with no swap, a few times over: a single pass proves little.
 */
/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  ...(previewDynamic
    ? {
        turbopack: { resolveAlias: { 'collections/server': './.source/dynamic.ts' } },
        // Keep recently previewed pages compiled in dev instead of dropping them
        // after Next's default 60s of inactivity (which forces a recompile next visit).
        onDemandEntries: { maxInactiveAge: 30 * 60 * 1000, pagesBufferLength: 8 },
      }
    : {}),
  // With -H 0.0.0.0, browsers still use the machine's actual IP for dev requests.
  allowedDevOrigins: [
    '127.0.0.1',
    ...Object.values(networkInterfaces())
      .flat()
      .filter((entry) => entry?.family === 'IPv4' && !entry.internal)
      .map((entry) => entry.address),
  ],
  images: {
    // The floor for what the optimizer puts on `/_next/image` responses. Without
    // it the optimizer inherits the upstream `max-age=0` and re-validates every
    // derivative too, however long the source is good for. Safe to keep long for
    // the hashed sources, whose URL changes whenever the picture does.
    minimumCacheTTL: IMAGE_MAX_AGE_SECONDS,
    // Next 16 only answers `/_next/image` for qualities named here, and defaults
    // to `[75]` alone — a `quality={60}` that is not on the list is not merely
    // ignored, the request 400s and the picture never arrives. 60 is here for
    // the screenshots, whose flat UI panels lose nothing visible at it while
    // shedding roughly a third of their bytes; 75 stays for everything that has
    // not been looked at individually.
    qualities: [60, 75],
  },
  // Preview mode only: resolve the generated server collections from the
  // on-demand (dynamic) collection entry point. Production builds never set
  // NEXT_PREVIEW_DYNAMIC, so they keep using the static collections.
  webpack(config, { webpack }) {
    if (process.env.NEXT_PREVIEW_DYNAMIC === '1') {
      config.plugins.push(
        new webpack.NormalModuleReplacementPlugin(/^collections\/server$/, (resource) => {
          resource.request = path.join(process.cwd(), '.source/dynamic.ts');
        }),
      );
    }
    return config;
  },
  async rewrites() {
    if (process.env.NODE_ENV !== 'development') return [];
    // Local previews can start while the translated clips are still being exported.
    return {
      fallback: [
        {
          source: '/home/:lang(zh|en|ja)/:name.:ext(mp4|webp)',
          destination: '/home/:name.:ext',
        },
      ],
    };
  },
  async headers() {
    return [
      {
        // These files can change in place. Keep repeat visits fast without
        // pinning an older demo in the browser for more than an hour.
        source: '/home/:path*.:ext(mp4|webm|webp|png|svg|woff2)',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=3600' }],
      },
      {
        source: '/static/img/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: `public, max-age=${IMAGE_MAX_AGE_SECONDS}, stale-while-revalidate=86400`,
          },
        ],
      },
    ];
  },
  async redirects() {
    const legacyReactRedirects = [
      {
        source: '/react',
        destination: '/narraleaf-react',
        statusCode: 301,
      },
      {
        source: '/react/:path*',
        destination: '/narraleaf-react/:path*',
        statusCode: 301,
      },
    ];
    const docsRedirects = [
      {
        source: '/projects',
        destination: '/project',
        permanent: true,
      },
      // Team's pages lived under Studio's until they became a tab of their own.
      {
        source: '/docs/studio/team',
        destination: '/docs/team',
        permanent: true,
      },
      {
        source: '/docs/studio/team/:path*',
        destination: '/docs/team/:path*',
        permanent: true,
      },
      {
        source: '/docs/narraleaf/project',
        destination: '/docs/narraleaf-project',
        permanent: false,
      },
      {
        source: '/docs/narraleaf/project/:path*',
        destination: '/docs/narraleaf-project/:path*',
        permanent: false,
      },
      {
        source: '/docs/narraleaf/main',
        destination: '/docs/narraleaf/library/main',
        permanent: false,
      },
      {
        source: '/docs/narraleaf/main/:path*',
        destination: '/docs/narraleaf/library/main/:path*',
        permanent: false,
      },
      {
        source: '/docs/narraleaf/renderer',
        destination: '/docs/narraleaf/library/renderer',
        permanent: false,
      },
      {
        source: '/docs/narraleaf/renderer/:path*',
        destination: '/docs/narraleaf/library/renderer/:path*',
        permanent: false,
      },
      {
        source: '/docs/narraleaf/cli',
        destination: '/docs/narraleaf/library/cli',
        permanent: false,
      },
      {
        source: '/docs/narraleaf/cli/:path*',
        destination: '/docs/narraleaf/library/cli/:path*',
        permanent: false,
      },
    ];

    return [
      ...legacyReactRedirects,
      ...legacyReactRedirects.map((redirect) => ({
        ...redirect,
        source: `/:lang(en|zh|ja)${redirect.source}`,
        destination: `/:lang${redirect.destination}`,
      })),
      ...docsRedirects,
      ...docsRedirects.map((redirect) => ({
        ...redirect,
        source: `/:lang(en|zh|ja)${redirect.source}`,
        destination: `/:lang${redirect.destination}`,
      })),
    ];
  },
};

export default withMDX(config);
