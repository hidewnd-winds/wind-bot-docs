<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, watch } from "vue";
import { catalogs } from "../content/catalog.ts";
import type { Scene } from "../content/demo.ts";
import CommandSection from "../components/CommandSection.vue";

const props = defineProps<{ scene: Scene; id: string }>();
const emit = defineEmits<{ current: [id: string] }>();
const commands = computed(() => {
  const catalog = catalogs[props.scene];
  if (props.id === "help") return catalog.common;
  const selected = catalog.byId.get(props.id)!;
  return catalog.categories
    .find((c) => c.name === selected.category)!
    .sections.find((s) => s.name === selected.section)!.commands;
});

let observer: IntersectionObserver;
function observeCommands() {
  // 用视口高度换算观察线，IntersectionObserver 的百分比边距以宽度为基准。
  observer?.disconnect();
  const offset = Math.max(80, Math.round(window.innerHeight * 0.25));
  const bottom = Math.max(0, window.innerHeight - offset - 24);
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) emit("current", entry.target.id);
      }
    },
    { rootMargin: `-${offset}px 0px -${bottom}px 0px` },
  );
  document.querySelectorAll("main .command").forEach((node) => observer.observe(node));
}
watch(commands, observeCommands, { flush: "post" });
onMounted(() => {
  observeCommands();
  window.addEventListener("resize", observeCommands);
});
onBeforeUnmount(() => {
  observer.disconnect();
  window.removeEventListener("resize", observeCommands);
});
</script>

<template>
  <div class="command-list">
    <CommandSection v-for="item in commands" :key="scene + '-' + item.id" :command="item" :scene="scene" />
  </div>
</template>
