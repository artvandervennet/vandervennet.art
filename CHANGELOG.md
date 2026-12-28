# Changelog

## 1.3.3

### Patch Changes

- 378f2b5: Use Gesso 2.1.1. What changed: https://github.com/artvandervennet/gesso/blob/v2.1.1/CHANGELOG.md

## 1.3.2

### Patch Changes

- d4a4fa4: Use Gesso 2.1.0. What changed: https://github.com/artvandervennet/gesso/blob/v2.1.0/CHANGELOG.md

## 1.3.1

### Patch Changes

- a54c6bf: The Artui card says what Artui is today: custom elements for plain HTML and any framework, with a typed layer for React and Vue.

## 1.3.0

### Minor Changes

- bf9de0b: The site's header menu, buttons, scheme switch and cards are now [artui](https://github.com/artvandervennet/artui) components painted by Gesso 2, which no longer has elements of its own. The pages look and work as before; the drips, tape and brushstrokes are new drawings.

### Patch Changes

- 6081343: Use Gesso 2.0.0. What changed: https://github.com/artvandervennet/gesso/blob/v2.0.0/CHANGELOG.md
- 9126151: The year in the footer's signature now turns over at New Year. It was read once when the server started, so it stayed on the old year until the next restart.

## 1.2.2

### Patch Changes

- 7a4d365: Use Gesso 1.10.4. What changed: https://github.com/artvandervennet/gesso/blob/v1.10.4/CHANGELOG.md

## 1.2.1

### Patch Changes

- 3e746a4: Use Gesso 1.10.3. What changed: https://github.com/artvandervennet/gesso/blob/v1.10.3/CHANGELOG.md

## 1.2.0

### Minor Changes

- 611c5b7: Put the pun on the name in two headings: the timeline is now "Art history" and the projects are "Works of Art".

### Patch Changes

- 5479459: Use Gesso 1.10.2. What changed: https://github.com/artvandervennet/gesso/blob/v1.10.2/CHANGELOG.md

## 1.1.3

### Patch Changes

- 83a7aaf: Use Gesso 1.10.1. What changed: https://github.com/artvandervennet/gesso/blob/v1.10.1/CHANGELOG.md

## 1.1.2

### Patch Changes

- caaa1a2: Let a remembered light or dark choice reach the page before its stylesheet does. The script that applies the choice also sets the `color-scheme` meta tag, but it ran before that tag existed, so a visitor who chose light on a dark system got a dark canvas until the stylesheet had loaded.

## 1.1.1 — 2026-11-30

- chore: use Gesso 1.10.0
- fix: say what is missing when a browser has JavaScript off
- chore: ignore Vim's swap files
- chore: write a changelog with every release

## 1.1.0 — 2026-11-29

- feat: open every external link in a new tab
- feat: drop the GitHub link from the Bobber card
- chore: remove a Vim swap file committed by mistake

## 1.0.0 — 2026-11-27

The first release.
