// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2026-11-01',
  devtools: { enabled: true },

  // Order matters: Gesso's fonts, core tokens, base styles, page layout and painted decoration,
  // then artui's controls with Gesso's skin for them after, this site's theme (Studio), and the
  // site's own styles on top.
  css: [
    '@vandervennet/gesso/fonts.css',
    '@vandervennet/gesso/core.css',
    '@vandervennet/gesso/base.css',
    '@vandervennet/gesso/layout.css',
    '@vandervennet/gesso/decor.css',
    '~/lib/artui/artui-tokens.css',
    '~/components/ui/button.css',
    '~/components/ui/card.css',
    '~/components/ui/nav.css',
    '~/components/ui/scheme.css',
    '@vandervennet/gesso/artui.css',
    '@vandervennet/gesso/themes/studio.css',
    '~/assets/scss/main.scss',
  ],

  vue: {
    compilerOptions: {
      // artui's controls and the Solid vCard card are native custom elements, not Vue components.
      isCustomElement: (tag) => tag.startsWith('artui-') || tag === 'solid-vcard-card',
    },
  },

  app: {
    head: {
      // data-scheme, which says light, dark or the visitor's system, is not here: the server
      // alone writes it (plugins/scheme.server.ts).
      htmlAttrs: { lang: 'en', 'data-theme': 'studio' },
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        // Tells the browser before any CSS arrives that the page has both schemes, so the
        // canvas, scrollbars and form controls start out in the visitor's scheme. The priority
        // puts it right after the viewport: Nuxt sorts a script ahead of an ordinary meta tag,
        // and the script below has to find this one.
        { name: 'color-scheme', content: 'light dark', tagPriority: -14 },
        // Lets Chrome scale 1rem with the text size set in the phone's settings. Everything is
        // sized in rem, so the page grows with it. Browsers that don't know it ignore it.
        { name: 'text-scale', content: 'scale' },
      ],
      script: [
        {
          // the remembered choice, applied before the first paint so the page never flashes.
          // The meta follows it, for the moment before the stylesheets have loaded.
          innerHTML:
            "try { const s = localStorage.getItem('gesso-scheme'); if (s) { document.documentElement.dataset.scheme = s; document.querySelector('meta[name=\"color-scheme\"]').content = s === 'auto' ? 'light dark' : s; } } catch {}",
        },
      ],
      // The server sends the whole page and the guestbook's forms post without JavaScript, but
      // the scheme switch and the git graph need a script. This line says what is missing. It
      // is first in <body>, above the header, on the error page too (.no-js in _no-js.scss).
      noscript: [
        {
          key: 'no-js',
          class: 'no-js',
          'data-paint': 'deep',
          textContent:
            'JavaScript is off, so the light and dark switch and the git graph are missing. Everything else is here, and the guestbook still works.',
          tagPosition: 'bodyOpen',
        },
      ],
    },
  },

  runtimeConfig: {
    // Set NUXT_ADMIN_TOKEN on the server to be able to delete guestbook entries.
    adminToken: '',
    public: {
      // The address the site is served from, set with NUXT_PUBLIC_SITE_URL. The canonical URL,
      // Open Graph, the JSON-LD, robots.txt and the sitemap are built on it, and webmention
      // targets must be on this host.
      siteUrl: 'https://vandervennet.art',
    },
  },

  // Nitro renders the page with the guestbook's entries in it, so they are there without
  // JavaScript, and keeps that render for a minute before making a fresh one.
  routeRules: {
    '/': { swr: 60, headers: { link: '</webmention>; rel="webmention"' } },
  },

  nitro: {
    // Where the guestbook keeps its two JSON lists. Point NUXT_GUESTBOOK_DIR somewhere
    // that survives a redeploy.
    storage: {
      guestbook: { driver: 'fs', base: process.env.NUXT_GUESTBOOK_DIR || './.data/guestbook' },
    },
    devStorage: {
      guestbook: { driver: 'fs', base: './.data/guestbook' },
    },
  },
})
