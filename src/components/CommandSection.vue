<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from "vue";
import { useRouter } from "vue-router";
import type { Command } from "../content/catalog.ts";
import type { Scene } from "../content/demo.ts";
import { docsPath } from "../router/paths.ts";
import ExamplePicker from "./ExamplePicker.vue";
import Icon from "./Icon.vue";
import ChatDemo from "./ChatDemo.vue";

const props = defineProps<{ command: Command; scene: Scene }>();
const router = useRouter();
const selected = ref(0);
const pickerOpen = ref(false);
const example = computed(() => props.command.examples[selected.value]);
const copied = ref<"命令" | "链接" | "">("");
let resetCopy: ReturnType<typeof setTimeout> | undefined;
const manual = ref("");
const parameterHint = computed(() => {
  if (props.command.id === "help") return "";
  if (props.command.parameters) return props.command.parameters;
  const groups = props.command.format.matchAll(/<([^<>]+)>|\[([^\[\]]+)\]/g);
  return [
    ...new Set(Array.from(groups, (match) => `${match[1] || match[2]}${match[1] ? "必填" : "可选"}`)),
  ].join("，");
});

watch(selected, () => {
  copied.value = "";
  manual.value = "";
});
onBeforeUnmount(() => clearTimeout(resetCopy));

async function copy(kind: "链接" | "命令") {
  const text =
    kind === "命令"
      ? example.value.command
      : new URL(router.resolve(docsPath(props.scene, "/command/" + props.command.id)).href, location.origin)
          .href;
  clearTimeout(resetCopy);
  manual.value = "";
  copied.value = "";
  try {
    await navigator.clipboard.writeText(text);
    copied.value = kind;
    resetCopy = setTimeout(() => {
      copied.value = "";
    }, 1800);
  } catch {
    manual.value = text;
  }
}
</script>

<template>
  <article :id="command.id" class="panel command" :aria-labelledby="command.id + '-title'">
    <div class="section-line">
      <h2 :id="command.id + '-title'">{{ command.title }}</h2>
      <button class="text-action copy-link" aria-label="复制链接" @click="copy('链接')">
        <template v-if="copied === '链接'"><Icon name="check" />已复制</template>
        <template v-else
          ><Icon class="desktop-icon" name="copy" /><Icon class="phone-icon" name="link" />复制链接</template
        >
      </button>
    </div>
    <p class="summary">{{ command.summary }}</p>
    <RouterLink v-if="command.id === 'adopt'" class="invite-guide" :to="docsPath(scene, '/start')">
      查看搜索和扫码邀请入群的步骤
    </RouterLink>
    <dl>
      <div>
        <dt>命令格式</dt>
        <dd>{{ command.format }}</dd>
      </div>
      <div v-if="command.aliases.length">
        <dt>别名</dt>
        <dd>{{ command.aliases.join("、") }}</dd>
      </div>
      <div v-if="parameterHint">
        <dt>参数说明</dt>
        <dd>{{ parameterHint }}</dd>
      </div>
      <div v-if="command.condition">
        <dt>使用条件</dt>
        <dd>{{ command.condition }}</dd>
      </div>
    </dl>
    <details v-if="command.note || command.introduction" class="notes">
      <summary>{{ command.section }}使用提示</summary>
      <p v-if="command.introduction">{{ command.introduction }}</p>
      <p v-if="command.note">{{ command.note }}</p>
    </details>
    <div class="example-block">
      <h3>发送示例</h3>
      <div class="examples">
        <ExamplePicker
          v-if="command.examples.length > 1"
          v-model="selected"
          v-model:open="pickerOpen"
          :examples="command.examples"
        />
        <code v-else class="single-example">{{ example.command }}</code>
        <button
          class="copy-command"
          type="button"
          aria-label="复制命令"
          :class="{ success: copied === '命令' }"
          :title="copied === '命令' ? '已复制' : '复制命令'"
          @click="copy('命令')"
        >
          <Icon :name="copied === '命令' ? 'check' : 'copy'" />
          <span v-if="copied === '命令'" class="copy-tip" role="status">已复制</span>
        </button>
      </div>
      <p v-if="manual" class="manual-copy" role="status">
        请长按或选中下方内容复制<code>{{ manual }}</code>
      </p>
    </div>
    <ChatDemo
      v-model="selected"
      :scene="scene"
      :examples="command.examples"
      :hold="pickerOpen || copied === '命令' || !!manual"
      :title="command.title"
      :private-only="command.id === 'set-token'"
      :admin="command.id === 'help' || command.id === 'status' || command.condition.includes('群管理')"
    />
  </article>
</template>

<style scoped>
.invite-guide {
  display: inline-block;
  margin-bottom: 14px;
  text-decoration: underline;
  text-underline-offset: 4px;
}
</style>
