# vandervennet.art

The portfolio of Art Van der Vennet. One prerendered page, built with Nuxt 4 and painted with [Gesso](https://github.com/artvandervennet/gesso).

## Run it

```sh
pnpm install    # needs SSH access to the private Gesso repository
pnpm dev        # http://localhost:3000
pnpm build      # the server that renders the page and runs the guestbook, in .output
pnpm start      # run that build: node .output/server/index.mjs
pnpm typecheck
```

## Where things are

| Path | What |
|---|---|
| `app/data/` | Everything the page says: `site.ts`, `timeline.ts`, `projects.ts`, `interests.ts`. |
| `app/components/` | One component per part of the page. `PageSection` is a painted band; `SectionHeading` renders a heading at the level its nesting adds up to. |
| `app/composables/useHeadingLevel.ts` | Heading levels computed from nesting, standing in for the HTML `headingoffset` attribute until Chrome ships it. |
| `app/plugins/artui.client.ts` | Loads artui's custom elements in the browser. |
| `app/components/ui/`, `app/lib/artui/` | artui's controls, copied in as source by its CLI (`components.json`). |
| `app/app.vue` | The head for search engines and link previews: title, description, canonical URL, Open Graph, and the JSON-LD for the person and the site. |
| `server/routes/robots.txt.ts`, `sitemap.xml.ts` | `/robots.txt` and `/sitemap.xml`. Add a page's path to the sitemap when the site gets one. |
| `app/assets/scss/` | Only what is particular to this site: the project tags, the guestbook, the contact block. |
| `deploy/` | The auto-deploy for the Raspberry Pi. |

## What comes from Gesso

Nearly all of the look. Gesso's `fonts.css`, `core.css`, `base.css`, `layout.css`, `decor.css`, `artui.css` and `themes/studio.css` load first (see `nuxt.config.ts`), and the page uses Gesso's layout classes directly: `.band`, `.inner`, `.hero`, `.section` with its pinned title column, `.card`, `.card-grid`, `.page-footer`. The buttons, the navigation, the scheme switch and the linked cards are [artui](https://github.com/artvandervennet/artui)'s custom elements in Gesso's skin (`artui.css`). The drips, the brushstroke, the tape and the signature are classes from `decor.css`. Two functions of Gesso's do what needs a script: `paintHeader()` repaints the header as the page scrolls, and `paintGitflow()` draws the timeline's git graph.

The site's own SCSS uses Gesso's Sass kit (`@use '@vandervennet/gesso/scss' as *`): tokens as functions that fail the build on a wrong name, and mixins for breakpoints and cascade layers. It sits in one layer, `site.components`, declared after Gesso's, so it overrides by layer order.

## Newer CSS

Used where both Chrome and Firefox ship it:

- Cascade layers, subgrid, `:has()`, `color-mix()`, range media queries, `text-wrap`, the individual `scale` property.
- In Gesso: OKLCH gradients for the header's repaint, CSS masks for the drips, the brushstroke and the signature.

## The guestbook

The "Leave a mark" section is the one part with a backend. Nitro renders the page with the guestbook's entries in it and keeps that render for a minute. The forms work without JavaScript.

| Path | What |
|---|---|
| `server/routes/webmention.post.ts` | The webmention endpoint. It fetches the sender's page, checks that it really links here, and reads its microformats for the author, the kind of mention (reply, like, repost, bookmark) and an excerpt. Sending the same source again updates it; if the link is gone, the mention is removed. |
| `server/api/visitors.post.ts` | A visitor leaves their Solid WebID. The profile is read once to check it has a vCard name; only the address and that name are stored. |
| `server/api/*.get.ts`, `*.delete.ts` | The two lists, and deleting from them (owner only). |
| `server/utils/safe-fetch.ts` | Every address a stranger supplies is fetched through this: public addresses only, redirects re-checked, 8 seconds, 1 MB. |
| `app/composables/useVcardPaint.ts` | Repaints Kilian Leroy's `<solid-vcard-card>` with Gesso's tokens by adopting a stylesheet into its shadow root. |

Entries show up straight away once they pass those checks. Each list also has a per-address rate limit.

### Looking after it

```sh
node scripts/guestbook.mjs                                             # what is in it
NUXT_ADMIN_TOKEN=… node scripts/guestbook.mjs remove <address>         # take one entry out
```

The address is the first thing on an entry's line in the list: the post's address for a webmention, the WebID for a Solid card. Removing needs the owner's token. Set it once on the Pi:

```sh
ssh artvandervennet@artvandervennet.local
openssl rand -hex 32                      # make a token; keep it in your password manager
nano ~/.config/vandervennet.art.env       # put it after NUXT_ADMIN_TOKEN=
pm2 restart portfolio                     # the site reads the file when it starts
```

Without a token nothing can be removed, by anyone. The same thing with curl:

```sh
curl -X DELETE -H "Authorization: Bearer $TOKEN" "https://vandervennet.art/api/mentions?source=<address of the post>"
curl -X DELETE -H "Authorization: Bearer $TOKEN" "https://vandervennet.art/api/visitors?webid=<the WebID>"
```

### Telling another site you linked to it

```sh
node scripts/send-webmention.mjs https://michielvandevelde.com/
```

It checks that this site really links to that page, finds where the other site takes webmentions, and sends one. A site that doesn't take them is reported as such.

## Deploy

The site runs on the Raspberry Pi, under pm2, behind the Cloudflare Tunnel. It deploys itself, but only releases: tags named `vMAJOR.MINOR.PATCH`, not `main`. A timer on the Pi asks GitHub once a minute for the newest release, and if it isn't live yet, checks it out, builds and reloads. GitHub never has to reach the Pi. A tag with more after the version, such as `v1.2.0-rc.1`, is never deployed.

Releases are made with [Changesets](https://changesets.dev). A change that belongs in the changelog comes with a changeset:

```sh
pnpm changeset
```

It asks whether the change is a patch (a fix), a minor (something new) or a major (a bigger change), and for a sentence about it. It writes both to a file in `.changeset/`: commit that file with the change.

While `main` has changesets, the Release workflow (`.github/workflows/release.yml`) keeps a pull request named "Version Packages" open. It sets the next version in `package.json`, moves the sentences into `CHANGELOG.md` and deletes the files. Merging that pull request is the release: the workflow tags the merge `vMAJOR.MINOR.PATCH` and makes a release page on GitHub with the new part of the changelog. The Pi deploys it within a few minutes.

To take a release back, delete it with its tag (`gh release delete v1.2.4 --cleanup-tag`): the Pi deploys the newest release that is left. Until the fix is released, push nothing to `main` without a changeset: `package.json` still names the version you took back, and the workflow would tag it again.

| File | What |
|---|---|
| `deploy/deploy.sh` | The deploy: fetch, stop if the newest release is live, otherwise check it out, install, build and reload pm2. `--force` rebuilds anyway. |
| `.github/workflows/release.yml` | Keeps the "Version Packages" pull request up to date, and tags the release when it is merged. |
| `deploy/ecosystem.config.cjs` | How pm2 runs the site. |
| `deploy/portfolio-deploy.service`, `.timer` | systemd user units that run the script every minute. |
| `deploy/env.example` | The settings file, to copy to `~/.config/vandervennet.art.env` on the Pi. |

Settings:

- `PORT` and `HOST`: where the site listens. The tunnel points `vandervennet.art` at this port.
- `NUXT_PUBLIC_SITE_URL`: the public address. The canonical URL, Open Graph tags, JSON-LD, robots.txt and the sitemap are built on it, and webmentions must target it.
- `NUXT_GUESTBOOK_DIR`: where the two JSON lists live, outside the project folder so a deploy never touches them. It is read at build time, which is why the deploy script loads the settings file before building.
- `NUXT_ADMIN_TOKEN`: needed to delete guestbook entries.

On the Pi:

```sh
tail -50 ~/.local/share/vandervennet.art/deploy.log    # what the last deploys did
~/vandervennet.art/deploy/deploy.sh --force           # deploy now
pm2 logs portfolio                                    # the site's own log
```

The Pi installs Gesso from its private repository with a read-only deploy key.
