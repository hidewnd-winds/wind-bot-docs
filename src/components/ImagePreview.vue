<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from "vue";
import { images } from "../content/catalog.ts";
import Icon from "./Icon.vue";

const base = import.meta.env.BASE_URL;
const props = defineProps<{ image: string; alt: string }>();
defineEmits<{ close: [] }>();
const dialog = ref<HTMLDialogElement>();
const frame = ref<HTMLElement>();
const zoom = ref(1);
const fit = ref(1);
const original = computed(() => images[props.image]);
const percent = computed(() => Math.round(100 * zoom.value * fit.value));
const failed = ref(false);

// 横竖屏切换后重新适应窗口，已放大的原图尽量保持当前倍率。
function fitFrame() {
  const { clientWidth, clientHeight } = frame.value!;
  if (!clientWidth || !clientHeight) return;
  const previous = zoom.value * fit.value;
  fit.value = Math.min(1, clientWidth / original.value.width, clientHeight / original.value.height);
  if (zoom.value > 1) zoom.value = Math.max(1, previous / fit.value);
}
const size = new ResizeObserver(fitFrame);
onMounted(() => {
  dialog.value!.showModal();
  fitFrame();
  size.observe(frame.value!);
});
onBeforeUnmount(() => size.disconnect());

async function scale(to: number, event?: MouseEvent) {
  const target = frame.value!;
  const rect = target.getBoundingClientRect();
  const x = event ? event.clientX - rect.left : target.clientWidth / 2;
  const y = event ? event.clientY - rect.top : target.clientHeight / 2;
  const previous = zoom.value;
  const next = Math.max(1, Math.min(2 / fit.value, to));
  const width = original.value.width * fit.value;
  const height = original.value.height * fit.value;
  // 缩放前后保持点击位置，图片小于容器时要扣除居中留白。
  const px = (target.scrollLeft + x - Math.max(0, (target.clientWidth - width * previous) / 2)) / previous;
  const py = (target.scrollTop + y - Math.max(0, (target.clientHeight - height * previous) / 2)) / previous;
  zoom.value = next;
  await nextTick();
  target.scrollTo(px * next - x, py * next - y);
}
</script>

<template>
  <dialog ref="dialog" aria-label="查看原图" class="image-preview" @close="$emit('close')">
    <header>
      <button aria-label="缩小" :disabled="zoom <= 1" @click="scale(zoom / 1.5)"><Icon name="minus" /></button>
      <span>{{ percent }}%</span>
      <button aria-label="放大" :disabled="percent >= 200" @click="scale(zoom * 1.5)">
        <Icon name="plus" />
      </button>
      <button @click="scale(1 / fit)">原图</button>
      <button @click="scale(1)">适应</button>
      <button autofocus aria-label="关闭图片" @click="dialog?.close()"><Icon name="close" /></button>
    </header>
    <div ref="frame" class="preview-frame" @click.self="dialog?.close()">
      <p v-if="failed" role="alert">图片加载失败，请稍后重试。</p>
      <img
        v-else
        :src="`${base}demos/${original.file}`"
        :alt="alt"
        :style="{ width: original.width * fit * zoom + 'px', cursor: zoom > 1 ? 'zoom-out' : 'zoom-in' }"
        @error="failed = true"
        @click="scale(zoom > 1 ? 1 : Math.max(2, 1 / fit), $event)"
      />
    </div>
  </dialog>
</template>
