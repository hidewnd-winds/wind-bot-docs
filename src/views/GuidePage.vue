<script setup lang="ts">
import { docsPath } from "../router/paths.ts";
import { guides } from "../content/guides/index.ts";
import { catalogs } from "../content/catalog.ts";
import type { Scene } from "../content/demo.ts";
defineProps<{ scene: Scene; page: "start" | "faq" }>();
</script>

<template>
  <article class="panel guide">
    <h1>{{ guides[scene][page].title }}</h1>
    <p class="summary">{{ guides[scene][page].summary }}</p>
    <section v-for="([title, text, id], i) in guides[scene][page].steps" :key="id">
      <h2>{{ page === "start" ? i + 1 + " · " : "" }}{{ title }}</h2>
      <p>{{ text }}</p>
      <RouterLink :to="docsPath(scene, '/command/' + id)"
        >查看「{{ catalogs[scene].byId.get(id)?.title }}」演示</RouterLink
      >
    </section>
  </article>
</template>
