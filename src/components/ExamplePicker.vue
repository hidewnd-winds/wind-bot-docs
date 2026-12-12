<script setup lang="ts">
import { nextTick, ref, useId } from "vue";
import type { Example } from "../content/demo.ts";
import Icon from "./Icon.vue";

const props = defineProps<{ examples: Example[] }>();
const selected = defineModel<number>({ required: true });
const listId = useId();
const trigger = ref<HTMLButtonElement>();
const list = ref<HTMLElement>();
const open = defineModel<boolean>("open", { required: true });
const active = ref(0);
const above = ref(false);
const height = ref(0);

function show() {
  const el = trigger.value!;
  el.focus({ preventScroll: true });
  // 选项跟随示例行，靠近底部时向上展开，并避开吸顶搜索栏。
  const rect = el.getBoundingClientRect();
  const top = rect.top - parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) - 10;
  const bottom = window.innerHeight - rect.bottom - 12;
  const desired = Math.min(336, props.examples.length * 46 + 12);
  above.value = bottom < desired && top > bottom;
  height.value = Math.min(336, above.value ? top : bottom);
  active.value = selected.value;
  open.value = true;
  nextTick(revealActive);
}

function revealActive() {
  list.value?.children[active.value]?.scrollIntoView({ block: "nearest" });
}

function choose(index: number) {
  selected.value = index;
  open.value = false;
}

function navigate(event: KeyboardEvent) {
  if (event.key === "Escape") {
    open.value = false;
    return;
  }
  if (open.value && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    choose(active.value);
    return;
  }
  if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
  event.preventDefault();
  if (!open.value) show();
  const last = props.examples.length - 1;
  if (event.key === "Home") active.value = 0;
  else if (event.key === "End") active.value = last;
  else active.value = Math.min(last, Math.max(0, active.value + (event.key === "ArrowDown" ? 1 : -1)));
  nextTick(revealActive);
}
</script>

<template>
  <button
    ref="trigger"
    type="button"
    class="example-trigger"
    role="combobox"
    aria-label="选择发送示例"
    aria-haspopup="listbox"
    :aria-expanded="open"
    :aria-controls="open ? listId : undefined"
    :aria-activedescendant="open ? listId + '-' + active : undefined"
    @click="open ? (open = false) : show()"
    @blur="open = false"
    @keydown="navigate"
  >
    <span class="example-value">
      <code v-for="(item, index) in examples" :key="item.command" :aria-hidden="index !== selected">{{
        item.command
      }}</code>
    </span>
    <Icon name="down" />
  </button>
  <div
    v-if="open"
    ref="list"
    :id="listId"
    class="example-menu"
    :class="{ above }"
    role="listbox"
    aria-label="发送示例"
    :style="{ maxHeight: height + 'px' }"
    @mousedown.prevent
  >
    <button
      v-for="(item, index) in examples"
      :key="item.command"
      :id="listId + '-' + index"
      type="button"
      role="option"
      tabindex="-1"
      :aria-selected="selected === index"
      :class="{ active: active === index }"
      @pointermove="active = index"
      @click="choose(index)"
    >
      <code>{{ item.command }}</code>
      <Icon v-if="index === selected" name="check" />
    </button>
  </div>
</template>
