<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { catalogs } from "../content/catalog.ts";

// 只读演示层：取用文档里的发送示例，不向搜索框写值。
const samples = ["daily", "role", "open", "armor", "pet"].map(
  (id) => catalogs.group.byId.get(id)!.examples[0].command,
);
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
const text = ref(samples[0].slice(0, 1));
let typing = true;
let index = 0;
let timer: number;

function tick() {
  const sample = samples[index];
  if (typing) {
    text.value = sample.slice(0, text.value.length + 1);
    if (text.value === sample) typing = false;
  } else {
    text.value = text.value.slice(0, -1);
    if (!text.value) {
      index = (index + 1) % samples.length;
      typing = true;
    }
  }
  const delay = text.value === sample ? 2400 : typing ? 145 : 65;
  timer = window.setTimeout(tick, delay);
}

function playback() {
  clearTimeout(timer);
  if (reduce.matches) {
    text.value = samples[index];
    typing = false;
  } else if (!document.hidden) {
    tick();
  }
}

onMounted(() => {
  playback();
  reduce.addEventListener("change", playback);
  document.addEventListener("visibilitychange", playback);
});
onBeforeUnmount(() => {
  clearTimeout(timer);
  reduce.removeEventListener("change", playback);
  document.removeEventListener("visibilitychange", playback);
});
</script>

<template>
  <span class="command-prompt" aria-hidden="true">{{ text }}</span>
</template>
