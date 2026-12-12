<script setup lang="ts">
import Icon from "../components/Icon.vue";
import { docsPath } from "../router/paths.ts";

const shortcuts = [
  { id: "daily", icon: "calendar", title: "日常查询" },
  { id: "role", icon: "person", title: "角色信息" },
  { id: "create", icon: "flag", title: "副本开团" },
  { id: "subscriptions", icon: "bell", title: "推送订阅" },
] as const;
</script>

<template>
  <main class="cover">
    <div class="cover-content">
      <h1><Icon name="paw" />王二喵命令手册</h1>
      <slot />
      <nav class="shortcuts" aria-label="常用命令">
        <RouterLink v-for="item in shortcuts" :key="item.id" :to="docsPath('group', '/command/' + item.id)">
          <Icon :name="item.icon" />{{ item.title }}
        </RouterLink>
      </nav>
    </div>
  </main>
</template>
