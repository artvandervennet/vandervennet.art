<script setup lang="ts">
import { site } from "~/data/site";
</script>

<template>
  <div class="contact">
    <p class="lead">
      Want to talk about accessibility, Solid, or a project of your own? Send me
      an email.
    </p>
    <div class="actions">
      <a class="button" :href="`mailto:${site.email}`">Email {{ site.email }}</a>
      <a class="button" data-variant="secondary" :href="site.github" target="_blank" rel="me">GitHub</a>
      <a class="button" data-variant="secondary" :href="site.linkedin" target="_blank" rel="me">LinkedIn</a>
    </div>
  </div>
</template>
