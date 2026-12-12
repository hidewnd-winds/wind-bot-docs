<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, shallowRef, watch } from "vue";
import { catalogs } from "../content/catalog.ts";
import { followUp, type Action, type Example, type Message, type Scene } from "../content/demo.ts";
import { playback } from "./playback.ts";
import ChatMessage from "./ChatMessage.vue";
import AuthorizationSheet from "./AuthorizationSheet.vue";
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
const visible = ref(false);
const sheet = ref<"auto" | "manual">();
const authorization = computed(() =>
  messages.value.at(-1)?.buttons?.flat().find((action) => "authorization" in action),
);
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
    // 带群号的指引读完后进入 QQ 权限面板，完成演示才轮播下一条命令。
    if (authorization.value) sheet.value = "auto";
    else if (props.examples.length === 1) replay();
    else selected.value = (selected.value + 1) % props.examples.length;
  },
);

function replay() {
  sheet.value = undefined;
  messages.value = example.value.messages;
  player.play(messages.value.length);
}
function append(index: number, after: Message[]) {
  // 重选旧按钮时只保留分支点以前的对话，不让上一次的延迟回复串入新分支。
  messages.value = [...messages.value.slice(0, index + 1), ...after];
  player.play(messages.value.length, index + 1);
}
function act(action: Action, index: number) {
  if ("authorization" in action) {
    messages.value = messages.value.slice(0, index + 1);
    sheet.value = "manual";
  } else {
    append(index, followUp(action, catalogs[props.scene].byId));
  }
  // 在窗口边缘点击后，给新回复留出可见空间，避免被当作已滑出而暂停。
  nextTick(() => stage.value?.scrollIntoView({ block: "nearest" }));
}
function finishAuthorization(summary?: string) {
  const [reply] = followUp(authorization.value!, catalogs[props.scene].byId);
  const restoreFocus = stage.value?.querySelector(".auth-sheet:focus-within");
  sheet.value = undefined;
  append(messages.value.length - 1, [
    summary
      ? { ...reply, heading: summary }
      : { text: "暂不授权。稍后可再点「前往授权」，或从手机 QQ 的群设置进入群机器人管理。" },
  ]);
  if (restoreFocus) {
    nextTick(() => stage.value?.querySelector<HTMLElement>(".conversation .auth-link")?.focus({ preventScroll: true }));
  }
}

let inView = false;
function updateVisibility() {
  visible.value = inView && !document.hidden && !preview.value;
  player.view(visible.value && !sheet.value);
}
function motion() {
  if (reduce.matches && sheet.value === "auto") sheet.value = "manual";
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
watch([preview, sheet], updateVisibility);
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
  <div ref="stage" class="demo-stage" :class="{ 'auth-in-view': visible && messages.some((m) => m.user === 'owner') }">
    <div
      v-for="(sample, n) in examples"
      :key="sample.command"
      class="chat-pane"
      :class="{ conversation: n === selected }"
      :inert="n !== selected || !!sheet"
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
    <AuthorizationSheet
      v-if="sheet"
      :autoplay="sheet === 'auto'"
      :playing="visible && !hold"
      @finish="finishAuthorization"
    />
  </div>
  <p class="caption">{{ sheet ? "权限演示，可点击体验，不会修改 QQ 群设置。" : "示例对话，不会发送到 QQ。" }}</p>
  <ImagePreview v-if="preview" :image="preview" :alt="title + '原图'" @close="preview = ''" />
</template>
