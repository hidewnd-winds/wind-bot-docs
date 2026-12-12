<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { catalogs } from "../content/catalog.ts";
import type { Scene } from "../content/demo.ts";
import Icon from "./Icon.vue";

const props = defineProps<{ scene: Scene; current: string }>();
defineEmits<{ select: [id: string] }>();
const catalog = computed(() => catalogs[props.scene]);
const directory = ref<HTMLElement>();
const open = ref("");
const part = ref("");
const labels: Record<string, string> = {
  help: "使用说明",
  role: "角色",
  daily: "日常",
  create: "开团",
  subscriptions: "订阅",
  profile: "个人主页",
  companion: "伙伴设置",
  push: "推送管理",
};
watch(
  () => [props.scene, props.current],
  () => {
    const selected = catalog.value.byId.get(props.current);
    open.value = selected?.category ?? "";
    part.value = selected?.section ?? "";
  },
  { immediate: true },
);

function revealCurrent() {
  const list = directory.value;
  if (!list?.clientHeight) return;
  const active = list.querySelector<HTMLElement>(".nav-section [aria-current]");
  if (!active) {
    list.scrollTop = 0;
    return;
  }
  // 仅在目录内部滚动，避免把正文刚定位好的标题再次带走。
  const bounds = list.getBoundingClientRect();
  const item = active.getBoundingClientRect();
  if (item.top < bounds.top) list.scrollTop += item.top - bounds.top - 12;
  else if (item.bottom > bounds.bottom) list.scrollTop += item.bottom - bounds.bottom + 12;
}

const size = new ResizeObserver(revealCurrent);
watch(() => props.current, revealCurrent, { flush: "post" });
onMounted(() => size.observe(directory.value!));
onBeforeUnmount(() => size.disconnect());
</script>

<template>
  <nav ref="directory" aria-label="命令目录" class="directory">
    <div class="nav-title">常用命令</div>
    <button
      v-for="cmd in catalog.common"
      :key="cmd.id"
      class="nav-item"
      :aria-current="current === cmd.id ? 'page' : undefined"
      @click="$emit('select', cmd.id)"
    >
      {{ labels[cmd.id] }}
    </button>
    <div class="nav-title all-title">全部命令</div>
    <div v-for="group in catalog.categories" :key="group.name" class="nav-group">
      <button
        class="expand"
        :aria-expanded="open === group.name"
        @click="
          open = open === group.name ? '' : group.name;
          part = '';
        "
      >
        {{ group.name }}<Icon name="down" />
      </button>
      <template v-if="open === group.name">
        <div v-for="section in group.sections" :key="section.name" class="nav-section">
          <button
            v-if="group.sections.length > 1"
            class="expand"
            :aria-expanded="part === section.name"
            @click="part = part === section.name ? '' : section.name"
          >
            {{ section.name }}<Icon name="down" />
          </button>
          <template v-if="part === section.name || group.sections.length === 1">
            <template v-for="(cmd, index) in section.commands" :key="cmd.id">
              <p v-if="cmd.heading && cmd.heading !== section.commands[index - 1]?.heading" class="subheading">
                {{ cmd.heading }}
              </p>
              <button
                class="nav-item"
                :aria-current="current === cmd.id ? 'page' : undefined"
                @click="$emit('select', cmd.id)"
              >
                {{ cmd.title }}
              </button>
            </template>
          </template>
        </div>
      </template>
    </div>
  </nav>
</template>
