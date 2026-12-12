<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import BackToTop from "./components/BackToTop.vue";
import CommandSearch from "./components/CommandSearch.vue";
import Directory from "./components/Directory.vue";
import Icon from "./components/Icon.vue";
import { docsPath } from "./router/paths.ts";
import { catalogs } from "./content/catalog.ts";
import { guides } from "./content/guides/index.ts";
import type { Scene } from "./content/demo.ts";

const route = useRoute();
const router = useRouter();
const home = computed(() => route.name === "home");
const scene = computed(() => route.meta.scene as Scene);
const page = computed(() => route.params.page as "start" | "faq" | undefined);
const id = computed(() => String(route.params.id || "help"));
const current = ref("");
const drawer = ref<HTMLDialogElement>();
const search = ref<InstanceType<typeof CommandSearch>>();
const breakpoint = window.matchMedia("(max-width: 850px)");
const narrow = ref(breakpoint.matches);

watch(
  () => route.fullPath,
  () => {
    current.value = home.value || page.value ? "" : id.value;
    const title = page.value
      ? guides[scene.value][page.value].title
      : catalogs[scene.value].byId.get(id.value)?.title;
    document.title = home.value ? "王二喵 · 使用指南" : `${title} · 王二喵使用指南`;
    drawer.value?.close();
  },
  { immediate: true },
);

function select(command: string) {
  drawer.value?.close();
  current.value = command;
  router.push(docsPath(scene.value, "/command/" + command));
}
function resize() {
  if (!breakpoint.matches) drawer.value?.close();
  narrow.value = breakpoint.matches;
}
function shortcut(event: KeyboardEvent) {
  if (
    (event.metaKey || event.ctrlKey) &&
    event.key.toLowerCase() === "k" &&
    !document.querySelector("dialog[open]")
  ) {
    event.preventDefault();
    search.value?.focus();
  }
}
onMounted(() => {
  breakpoint.addEventListener("change", resize);
  document.addEventListener("keydown", shortcut);
});
onBeforeUnmount(() => {
  breakpoint.removeEventListener("change", resize);
  document.removeEventListener("keydown", shortcut);
});
</script>

<template>
  <header class="site-header" :class="{ 'home-header': home }">
    <div class="header-inner">
      <RouterLink :to="docsPath(scene)" class="brand">王二喵<span>使用指南</span></RouterLink>
      <nav aria-label="帮助">
        <RouterLink v-if="home" :to="docsPath(scene, '/command/help')">浏览命令</RouterLink>
        <template v-if="!narrow">
          <RouterLink :to="docsPath(scene, '/start')">{{ guides[scene].start.title }}</RouterLink>
          <RouterLink :to="docsPath(scene, '/faq')">常见问题</RouterLink>
        </template>
        <button v-else class="text-action" aria-label="命令目录" @click="drawer?.showModal()">
          <span v-if="!home">命令目录</span><Icon name="menu" />
        </button>
      </nav>
    </div>
  </header>
  <RouterView v-if="home" v-slot="{ Component }">
    <component :is="Component">
      <CommandSearch ref="search" :scene="scene" home @select="select" />
    </component>
  </RouterView>
  <div v-else class="layout">
    <aside v-if="!narrow" class="panel sidebar">
      <CommandSearch ref="search" :scene="scene" @select="select" />
      <Directory :scene="scene" :current="current" @select="select" />
    </aside>
    <div v-else class="mobile-toolbar">
      <CommandSearch ref="search" :scene="scene" @select="select" />
    </div>
    <main>
      <RouterView v-slot="{ Component }">
        <component
          :is="Component"
          :scene="scene"
          v-bind="page ? { page } : { id }"
          @current="current = $event"
        />
      </RouterView>
    </main>
  </div>
  <BackToTop />
  <dialog v-if="narrow" class="drawer" ref="drawer" aria-label="命令目录" @click.self="drawer?.close()">
    <div>
      <div class="section-line">
        <h2>命令目录</h2>
        <button autofocus aria-label="收起目录" class="text-action" @click="drawer?.close()">
          <Icon name="close" />
        </button>
      </div>
      <nav class="guide-menu">
        <RouterLink :to="docsPath(scene, '/start')" @click="drawer?.close()">{{
          guides[scene].start.title
        }}</RouterLink>
        <RouterLink :to="docsPath(scene, '/faq')" @click="drawer?.close()">常见问题</RouterLink>
      </nav>
      <Directory :scene="scene" :current="current" @select="select" />
    </div>
  </dialog>
</template>
