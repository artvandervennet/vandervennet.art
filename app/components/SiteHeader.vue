<script setup lang="ts">
import { paintHeader } from '@vandervennet/gesso/components/header.js'
import { nav, site } from '~/data/site'

// Gesso paints the header as the page scrolls under it: the paint of the section above the one
// you are reading, its drips, and the hero's title that flies up into the wordmark. It only
// reads the page, so it starts once the header is there.
const header = useTemplateRef<HTMLElement>('header')
let stopPainting: (() => void) | undefined
onMounted(() => {
  if (header.value) stopPainting = paintHeader(header.value)
})
onBeforeUnmount(() => stopPainting?.())
</script>

<template>
  <!-- Gesso's sticky header around artui's navigation, which folds the links under "Menu" on a
       small screen and marks the link of the section you are reading. -->
  <header ref="header" class="header" data-paint="deep">
    <a class="wordmark" href="#top">{{ site.name }}</a>
    <artui-nav spy>
      <nav aria-label="Sections">
        <button type="button" commandfor="header-links" command="--toggle">Menu</button>
        <ul id="header-links">
          <li v-for="item in nav" :key="item.id"><a :href="`#${item.id}`">{{ item.label }}</a></li>
        </ul>
      </nav>
    </artui-nav>
    <div class="actions">
      <!-- light, dark or the visitor's system; every Gesso theme has both schemes. The key is
           the one the script in <head> reads (nuxt.config.ts). -->
      <artui-scheme remember storage-key="gesso-scheme">
        <button type="button">
          <span class="artui-scheme-indicator" aria-hidden="true" />
          <span class="artui-scheme-name" data-artui-when="auto">System</span>
          <span class="artui-scheme-name" data-artui-when="light">Light</span>
          <span class="artui-scheme-name" data-artui-when="dark">Dark</span>
        </button>
      </artui-scheme>
    </div>
  </header>
</template>
