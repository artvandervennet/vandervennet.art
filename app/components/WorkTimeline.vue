<script setup lang="ts">
import { paintGitflow } from '@vandervennet/gesso/components/gitflow.js'
import { timeline } from '~/data/timeline'

// Entries sit one level below the section title.
provideHeadingScope()

// The data is kept oldest first, which is the order you add to it. A git graph reads newest
// first, so the list is reversed here.
const entries = timeline.toReversed()

// paintGitflow() adds the graph and the branch names to the list, so it waits until Vue has
// hydrated the list the server sent.
const graph = useTemplateRef<HTMLElement>('graph')
let stopPainting: (() => void) | undefined
onMounted(() => {
  if (graph.value) stopPainting = paintGitflow(graph.value, { seed: 'art', newestFirst: true })
})
onBeforeUnmount(() => stopPainting?.())
</script>

<template>
  <!-- An ordinary ordered list. paintGitflow() paints the branches beside it once it is mounted. -->
  <div ref="graph" class="gitflow timeline">
    <ol>
      <li
        v-for="entry in entries"
        :key="`${entry.when}-${entry.title}`"
        :data-branch="entry.branch ?? 'main'"
        :data-pigment="entry.pigment"
        :data-open="entry.open ? '' : undefined"
        :data-current="entry.current ? '' : undefined"
      >
        <time v-if="entry.datetime" :datetime="entry.datetime">{{ entry.when }}</time>
        <span v-else class="when">{{ entry.when }}</span>
        <SectionHeading>{{ entry.title }}</SectionHeading>
        <p v-for="(line, i) in entry.text" :key="i"><GapText :text="line" /></p>
        <p v-if="entry.link"><a :href="entry.link.href" target="_blank">{{ entry.link.label }}</a></p>
      </li>
    </ol>
  </div>
</template>
