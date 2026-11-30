import { defineConfig } from 'vitepress'
import { applySeo, productSite, sitemapItems } from './seo'

// JSON-LD structured data (Organization + SoftwareApplication) so search
// engines and LLM crawlers can resolve the product's entity, ownership, and
// where it is published. Emitted once in the document <head> below.
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://strategy-ci.wickra.org/#organization',
      name: 'Wickra',
      url: 'https://strategy-ci.wickra.org/',
      logo: 'https://strategy-ci.wickra.org/wickra-mark.svg',
      sameAs: [
        'https://github.com/wickra-lib/wickra-strategy-ci',
        'https://github.com/wickra-lib/wickra',
        'https://wickra.org/',
      ],
    },
    {
      '@type': 'SoftwareApplication',
      '@id': 'https://strategy-ci.wickra.org/#software',
      name: 'Wickra Strategy-CI',
      url: 'https://strategy-ci.wickra.org/',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Windows, macOS, Linux, WebAssembly',
      programmingLanguage: ['Rust', 'Python', 'JavaScript', 'WebAssembly', 'C', 'C++', 'C#', 'Go', 'Java', 'R'],
      description:
        'Jest for trading strategies: golden-pin a backtest report, catch regressions in CI and property-test it against fuzzed market data, in ten languages.',
      license: 'https://github.com/wickra-lib/wickra-strategy-ci#license',
      publisher: { '@id': 'https://strategy-ci.wickra.org/#organization' },
    },
  ],
}

// Per-page canonical, title, description, og/twitter tags and JSON-LD; thin
// API/security/privacy pages leave the index. See seo.ts.
const SEO = productSite('https://strategy-ci.wickra.org', 'Wickra Strategy-CI')

export default defineConfig({
  title: 'Wickra Strategy-CI',
  description:
    'Jest for trading strategies: golden-pin a backtest report, catch regressions in CI and property-test it against fuzzed market data, in ten languages.',
  lang: 'en-US',
  cleanUrls: true,

  // VitePress prefetches the page chunk of every link in view
  // (/assets/<page>.md.<hash>.js). With Cloudflare's Speed Brain on, a prefetch
  // that misses the edge cache is answered 503, and Search Console counted those
  // as server errors on 40 % of Googlebot's requests. Pages load their chunk on
  // navigation instead.
  router: { prefetchLinks: false },

  // Served at the domain root (strategy-ci.wickra.org via Cloudflare Pages).
  base: '/',

  sitemap: { hostname: 'https://strategy-ci.wickra.org', transformItems: sitemapItems },

  // README.md is repo documentation, not a site page — keep it out of the build.
  srcExclude: ['README.md'],

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/wickra-mark.svg' }],
    ['link', { rel: 'icon', href: '/favicon.ico', sizes: 'any' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32.png' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16.png' }],
    ['link', { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' }],
    ['link', { rel: 'manifest', href: '/site.webmanifest' }],
    ['meta', { name: 'theme-color', content: '#0ea5e9' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:image', content: 'https://strategy-ci.wickra.org/og-card.jpg' }],
    ['meta', { property: 'og:image:type', content: 'image/jpeg' }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { property: 'og:image:alt', content: 'Wickra Strategy-CI — Jest for trading strategies.' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: 'https://strategy-ci.wickra.org/og-card.jpg' }],
    ['meta', { name: 'twitter:image:alt', content: 'Wickra Strategy-CI — Jest for trading strategies.' }],
    ['script', { type: 'application/ld+json' }, JSON.stringify(structuredData)],
  ],

  transformPageData(pageData, ctx) {
    applySeo(pageData, ctx, SEO)
  },

  themeConfig: {
    siteTitle: 'Wickra Strategy-CI',
    logo: { src: '/wickra-mark.svg', alt: 'Wickra Strategy-CI', width: 30, height: 30 },
    logoLink: 'https://wickra.org/',

    nav: [
      { text: 'Home', link: '/' },
      { text: 'Benchmarks', link: '/benchmarks' },
      {
        text: 'API',
        items: [
          { text: 'Rust API', link: '/api/rust' },
          { text: 'Python API', link: '/api/python' },
          { text: 'Node API', link: '/api/node' },
          { text: 'WASM API', link: '/api/wasm' },
          { text: 'C API', link: '/api/c' },
          { text: 'C# API', link: '/api/csharp' },
          { text: 'Go API', link: '/api/go' },
          { text: 'Java API', link: '/api/java' },
          { text: 'R API', link: '/api/r' },
        ],
      },
      { text: 'GitHub', link: 'https://github.com/wickra-lib/wickra-strategy-ci' },
      {
        text: 'Links',
        items: [
          { text: 'crates.io', link: 'https://crates.io/crates/wickra-strategy-ci-cli' },
          { text: 'PyPI', link: 'https://pypi.org/project/wickra-strategy-ci/' },
          { text: 'npm', link: 'https://www.npmjs.com/package/wickra-strategy-ci' },
          { text: 'NuGet', link: 'https://www.nuget.org/packages/Wickra.StrategyCi' },
          { text: 'Maven Central', link: 'https://central.sonatype.com/artifact/org.wickra/wickra-strategy-ci' },
          { text: 'Go module', link: 'https://pkg.go.dev/github.com/wickra-lib/wickra-strategy-ci-go' },
          { text: 'r-universe', link: 'https://wickra-lib.r-universe.dev' },
        ],
      },
      {
        text: 'v0.2.3',
        items: [
          { text: 'Release notes', link: 'https://github.com/wickra-lib/wickra-strategy-ci/releases' },
          { text: 'Changelog', link: 'https://github.com/wickra-lib/wickra-strategy-ci/blob/main/CHANGELOG.md' },
          { text: 'docs.rs', link: 'https://docs.rs/wickra-strategy-ci-core/latest/wickra_strategy_ci_core/' },
        ],
      },
      {
        text: 'Ecosystem',
        items: [
          {
            text: 'Core',
            items: [
              { text: 'Wickra', link: 'https://wickra.org' },
              { text: 'Docs', link: 'https://docs.wickra.org' },
              { text: 'Live demo', link: 'https://live.wickra.org' },
            ],
          },
          {
            text: 'Data',
            items: [
              { text: 'Exchange', link: 'https://exchange.wickra.org' },
              { text: 'Synth', link: 'https://synth.wickra.org' },
              { text: 'Time Machine', link: 'https://timemachine.wickra.org' },
              { text: 'Genome', link: 'https://genome.wickra.org' },
              { text: 'Feature Store', link: 'https://feature-store.wickra.org' },
            ],
          },
          {
            text: 'Research',
            items: [
              { text: 'Backtest', link: 'https://backtest.wickra.org' },
              { text: 'Screener', link: 'https://screener.wickra.org' },
              { text: 'Darwin', link: 'https://darwin.wickra.org' },
              { text: 'Gym', link: 'https://gym.wickra.org' },
              { text: 'Impact', link: 'https://impact.wickra.org' },
            ],
          },
          {
            text: 'Trust',
            items: [
              { text: 'Verify', link: 'https://verify.wickra.org' },
              { text: 'Proof', link: 'https://proof.wickra.org' },
              { text: 'ZK', link: 'https://zk.wickra.org' },
              { text: 'Strategy-CI', link: 'https://strategy-ci.wickra.org' },
              { text: 'Benchmark', link: 'https://benchmark.wickra.org' },
            ],
          },
          {
            text: 'Surface',
            items: [
              { text: 'Terminal', link: 'https://terminal.wickra.org' },
              { text: 'X-Ray', link: 'https://xray.wickra.org' },
              { text: 'Radar', link: 'https://radar.wickra.org' },
              { text: 'Copilot', link: 'https://copilot.wickra.org' },
              { text: 'Shazam', link: 'https://shazam.wickra.org' },
            ],
          },
          {
            text: 'Edge',
            items: [
              { text: 'Compile', link: 'https://compile.wickra.org' },
              { text: 'Embed', link: 'https://embed.wickra.org' },
              { text: 'Pico', link: 'https://pico.wickra.org' },
            ],
          },
        ],
      },
    ],

    sidebar: {
      '/api/': [
        {
          text: 'Bindings',
          items: [
            { text: 'Rust API', link: '/api/rust' },
            { text: 'Python API', link: '/api/python' },
            { text: 'Node API', link: '/api/node' },
            { text: 'WASM API', link: '/api/wasm' },
            { text: 'C API', link: '/api/c' },
            { text: 'C# API', link: '/api/csharp' },
            { text: 'Go API', link: '/api/go' },
            { text: 'Java API', link: '/api/java' },
            { text: 'R API', link: '/api/r' },
          ],
        },
      ],
    },

    socialLinks: [{ icon: 'github', link: 'https://github.com/wickra-lib/wickra-strategy-ci' }],

    search: { provider: 'local' },

    outline: { level: [2, 3], label: 'On this page' },

    lastUpdated: { text: 'Updated', formatOptions: { dateStyle: 'medium' } },
  },

  markdown: {
    // No permalink anchor in the H1: its zero-width-space symbol became part of
    // the heading text that search engines read.
    anchor: { level: [2, 3, 4, 5, 6] },
    theme: { light: 'github-light', dark: 'github-dark' },
    lineNumbers: false,
  },

})
