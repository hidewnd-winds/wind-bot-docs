<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import Icon from "./Icon.vue";

const visible = ref(false);

function update() {
  visible.value = window.scrollY > 120;
}

function backToTop() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduce ? "instant" : "smooth" });
}

onMounted(() => {
  update();
  window.addEventListener("scroll", update, { passive: true });
});
onBeforeUnmount(() => window.removeEventListener("scroll", update));
</script>

<template>
  <button
    v-show="visible"
    type="button"
    class="back-to-top"
    aria-label="返回顶部"
    title="返回顶部"
    @click="backToTop"
  >
    <Icon name="up" />
  </button>
</template>
