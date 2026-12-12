<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { search } from "../content/catalog.ts";
import type { Scene } from "../content/demo.ts";
import CommandPrompt from "./CommandPrompt.vue";
import Icon from "./Icon.vue";

const props = defineProps<{ scene: Scene; home?: boolean }>();
const shortcut = /Mac|iPhone|iPad/.test(navigator.platform) ? "⌘ K" : "Ctrl K";
const emit = defineEmits<{ select: [id: string] }>();
const field = ref<HTMLInputElement>();
const focused = ref(false);
const query = ref("");
// 动画和原生占位符互斥，避免浏览器将两层文字绘制在同一位置。
const showPrompt = computed(() => props.home && !focused.value && !query.value);
const placeholder = computed(() => {
  if (showPrompt.value) return undefined;
  return props.home ? "搜索命令、别名或用法" : "搜索命令或别名";
});
const matches = computed(() => search(props.scene, query.value));
const active = ref(0);
const list = ref<HTMLElement>();
const open = computed(() => Boolean(query.value.trim()));

function reset() {
  query.value = "";
  active.value = 0;
}
function choose(id?: string) {
  if (!id) return;
  reset();
  field.value?.blur();
  emit("select", id);
}
function navigate(delta: number) {
  const size = matches.value.length;
  if (!size) return;
  active.value = (active.value + size + delta) % size;
  list.value?.children[active.value]?.scrollIntoView({ block: "nearest" });
}
function keydown(event: KeyboardEvent) {
  if (event.isComposing) return;
  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    event.preventDefault();
    navigate(event.key === "ArrowDown" ? 1 : -1);
  } else if (event.key === "Enter") choose(matches.value[active.value]?.id);
  else if (event.key === "Escape") {
    reset();
    if (props.home) field.value?.blur();
  }
}
function blur(event: FocusEvent) {
  if ((event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null)) return;
  focused.value = false;
  reset();
}
watch(query, () => {
  active.value = 0;
  if (list.value) list.value.scrollTop = 0;
});
watch(() => props.scene, reset);
defineExpose({ focus: () => field.value?.focus() });
</script>

<template>
  <div class="search" @focusout="blur">
    <Icon :name="home ? 'prompt' : 'search'" />
    <CommandPrompt v-if="showPrompt" />
    <input
      ref="field"
      v-model="query"
      type="search"
      :placeholder="placeholder"
      autocomplete="off"
      enterkeyhint="search"
      role="combobox"
      aria-label="搜索命令、别名或用法"
      :aria-expanded="open"
      :aria-controls="open ? 'results' : undefined"
      :aria-activedescendant="open && matches.length ? 'hit-' + active : undefined"
      @focus="focused = true"
      @keydown="keydown"
    />
    <div v-if="home" class="search-tools">
      <kbd v-if="!focused">{{ shortcut }}</kbd>
      <button
        type="button"
        :aria-label="matches.length ? '打开所选命令' : '搜索命令'"
        :title="matches.length ? '打开所选命令' : '搜索命令'"
        @mousedown.prevent
        @click="matches.length ? choose(matches[active]?.id) : field?.focus()"
      >
        <Icon name="search" />
      </button>
    </div>
    <div v-if="open" id="results" ref="list" role="listbox" class="results">
      <p v-if="!matches.length" role="status">没有匹配的命令，试试其他关键词或别名。</p>
      <button
        v-for="({ title, section, format, id }, i) in matches"
        :key="id"
        :id="'hit-' + i"
        role="option"
        tabindex="-1"
        :aria-selected="i === active"
        @mousedown.prevent
        @click="choose(id)"
      >
        <strong>{{ title }}</strong> · {{ section }}<small>{{ format }}</small>
      </button>
    </div>
  </div>
</template>
