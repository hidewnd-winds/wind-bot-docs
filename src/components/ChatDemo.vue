<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, shallowRef, watch } from "vue";
import { catalogs } from "../content/catalog.ts";
import { followUp, type Action, type Example, type Scene } from "../content/demo.ts";
import { playback } from "./playback.ts";
import ChatMessage from "./ChatMessage.vue";
import ImagePreview from "./ImagePreview.vue";
import Icon from "./Icon.vue";

const props = defineProps<{
  title: string;
  scene: Scene;
  examples: Example[];
  hold: boolean;
  admin: boolean;
  privateOnly: boolean;
}>();
const selected = defineModel<number>({ required: true });
const example = computed(() => props.examples[selected.value]);
const stage = ref<HTMLElement>();
const messages = shallowRef(example.value.messages);
const shown = ref(0);
const preview = ref("");
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
const player = playback(
  async (count) => {
    shown.value = count;
    await nextTick();
    const pane = stage.value?.children[selected.value] as HTMLElement | undefined;
    if (!pane) return;
    const last = pane.children[count - 1] as HTMLElement | undefined;
    const bottom = last ? last.offsetTop + last.offsetHeight + 14 : 0;
    if (!last) pane.scrollTop = 0;
    else if (bottom > pane.clientHeight + pane.scrollTop) pane.scrollTop = bottom - pane.clientHeight;
  },
  () => {
    if (props.examples.length === 1) replay();
    else selected.value = (selected.value + 1) % props.examples.length;
  },
);

function replay() {
  messages.value = example.value.messages;
  player.play(messages.value.length);
}
function act(action: Action, index: number) {
  // 重选旧按钮时只保留分支点以前的对话，不让上一次的延迟回复串入新分支。
  const after = followUp(action, catalogs[props.scene].byId);
  messages.value = [...messages.value.slice(0, index + 1), ...after];
  player.play(messages.value.length, index + 1);
  // 在窗口边缘点击后，给新回复留出可见空间，避免被当作已滑出而暂停。
  nextTick(() => stage.value?.scrollIntoView({ block: "nearest" }));
}

let inView = false;
function updateVisibility() {
  player.view(inView && !document.hidden && !preview.value);
}
function motion() {
  player.reduce(reduce.matches);
}
const observer = new IntersectionObserver(
  ([entry]) => {
    inView = entry.isIntersecting && entry.intersectionRatio >= 0.3;
    updateVisibility();
  },
  { threshold: [0, 0.3] },
);

watch(example, replay);
watch(
  () => props.hold,
  (hold) => player.loop(!hold),
);
watch(preview, updateVisibility);
onMounted(() => {
  motion();
  replay();
  observer.observe(stage.value!);
  reduce.addEventListener("change", motion);
  document.addEventListener("visibilitychange", updateVisibility);
});
onBeforeUnmount(() => {
  observer.disconnect();
  player.stop();
  reduce.removeEventListener("change", motion);
  document.removeEventListener("visibilitychange", updateVisibility);
});
</script>

<template>
  <div class="section-line demo-heading">
    <h3>对话演示</h3>
    <button class="text-action" @click="replay"><Icon name="replay" />重播</button>
  </div>
  <!-- 各示例在同一网格占位，只有当前项加载回复图片、接收焦点和点击。 -->
  <div ref="stage" class="demo-stage">
    <div
      v-for="(sample, n) in examples"
      :key="sample.command"
      class="chat-pane"
      :class="{ conversation: n === selected }"
      :inert="n !== selected"
      :role="n === selected ? 'log' : undefined"
      :aria-live="messages === example.messages ? 'off' : 'polite'"
      :aria-label="title + '对话演示'"
      tabindex="0"
    >
      <ChatMessage
        v-for="(msg, i) in n === selected ? messages : sample.messages"
        :key="i + '-' + (msg.image || '') + (msg.text || '')"
        :class="{ waiting: i >= shown || n !== selected }"
        :aria-hidden="i >= shown"
        :inert="i >= shown"
        :message="msg"
        :sizing="n !== selected"
        :group="scene === 'group' && !privateOnly"
        :admin="admin"
        :title="title"
        @action="act($event, i)"
        @preview="preview = $event"
      />
    </div>
  </div>
  <p class="caption">示例对话，不会发送到 QQ。</p>
  <ImagePreview v-if="preview" :image="preview" :alt="title + '原图'" @close="preview = ''" />
</template>
