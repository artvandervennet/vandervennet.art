<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const missing = computed(() => props.error.statusCode === 404)

// The status code already keeps an error out of search results; noindex says so in the page too.
useSeoMeta({
  title: () => (missing.value ? 'Page not found' : 'Something went wrong'),
  robots: 'noindex',
})
</script>

<template>
  <main class="error-page" data-paint="1">
    <span class="splatter" data-pigment="complement" style="--splatter-size: 18rem" />
    <h1>{{ missing ? 'Nothing on this canvas' : 'Something went wrong' }}</h1>
    <p>{{ missing ? 'This page doesn’t exist. The portfolio is a single page, so the way back is short.' : 'Reload the page, or go back to the start.' }}</p>
    <a class="button" href="/" @click.prevent="clearError({ redirect: '/' })">Go to the portfolio</a>
  </main>
</template>
