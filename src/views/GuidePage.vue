<script setup lang="ts">
import { computed, ref } from "vue";
import ChatDemo from "../components/ChatDemo.vue";
import GroupInvite from "../components/GroupInvite.vue";
import { docsPath } from "../router/paths.ts";
import { guides } from "../content/guides/index.ts";
import { catalogs } from "../content/catalog.ts";
import type { Scene } from "../content/demo.ts";
const props = defineProps<{ scene: Scene; page: "start" | "faq" }>();
const groupStart = computed(() => props.scene === "group" && props.page === "start");
const authorization = catalogs.group.byId.get("authorize")!;
const selected = ref(0);
const preview = ref(false);
</script>

<template>
  <article class="panel guide">
    <h1>{{ guides[scene][page].title }}</h1>
    <p class="summary">{{ guides[scene][page].summary }}</p>
    <GroupInvite v-if="groupStart" v-model="preview" />
    <section v-for="([title, text, id], i) in guides[scene][page].steps" :key="id">
      <h2>{{ page === "start" ? i + (groupStart ? 2 : 1) + " · " : "" }}{{ title }}</h2>
      <div v-if="groupStart && id === 'authorize'" class="permission-guide">
        <div class="directions">
          <p>{{ text }}</p>
          <p>也可从「群设置 → 群机器人 → 王二喵 → 管理」进入，按需选择以下权限。</p>
          <ul>
            <li><strong>免 @</strong>　消息范围选「获取群内全部消息」，群成员就能直接发送命令。</li>
            <li><strong>主动发言</strong>　开启「机器人主动在群聊内发言」，用于订阅通知和定时提醒。</li>
            <li><strong>设为管理员</strong>　需要王二喵管理群聊时再开启。日常查询和订阅推送无需此权限。</li>
          </ul>
          <p>核对后点「同意授权」。回群发送「配置引导」，已有引导时可发送「下一步」继续。</p>
          <div class="guide-links">
            <RouterLink :to="docsPath(scene, '/command/authorize')">查看授权命令</RouterLink>
            <RouterLink :to="docsPath(scene, '/command/setup')">查看配置引导</RouterLink>
          </div>
        </div>
        <div class="permission-example">
          <ChatDemo
            v-model="selected"
            :title="authorization.title"
            scene="group"
            :examples="[authorization.examples[0]]"
            :hold="preview"
            :admin="true"
            :private-only="false"
          />
        </div>
      </div>
      <template v-else>
        <p>{{ text }}</p>
        <RouterLink :to="docsPath(scene, '/command/' + id)"
          >查看「{{ catalogs[scene].byId.get(id)?.title }}」演示</RouterLink
        >
      </template>
    </section>
  </article>
</template>

<style scoped>
.permission-guide {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 345px), 1fr));
  gap: 18px 32px;
  margin-top: 8px;
}
.directions {
  line-height: 1.8;
  color: #454c55;
}
.directions p + p {
  margin-top: 10px;
}
.directions ul {
  padding-left: 1.2em;
  margin: 14px 0;
}
.directions li + li {
  margin-top: 6px;
}
.directions strong,
.guide-links {
  color: var(--ink);
  font-weight: 500;
}
.guide-links {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 20px;
  margin-top: 12px;
}
.permission-example {
  min-width: 0;
}
.permission-example :deep(.demo-heading) {
  margin: 0 0 8px;
}
.permission-example :deep(h3) {
  font-size: 1em;
}
</style>
