<script setup lang="ts">
import { computed, ref } from "vue";
import { images } from "../content/catalog.ts";
import type { Action, Message } from "../content/demo.ts";
import Icon from "./Icon.vue";

const base = import.meta.env.BASE_URL;
const props = defineProps<{
  message: Message;
  group: boolean;
  admin: boolean;
  title: string;
  sizing: boolean;
}>();
defineEmits<{ action: [action: Action]; preview: [key: string] }>();
const asset = computed(() => (props.message.image ? images[props.message.image] : undefined));
const broken = ref(false);
</script>

<template>
  <div class="message" :class="{ outgoing: message.user }">
    <img class="avatar" :src="base + (message.user ? 'avatars/user.jpg' : 'avatars/bot.jpg')" alt="" />
    <div class="body">
      <div class="sender">
        <template v-if="message.user">
          <span v-if="message.user === 'owner'" class="level owner">群主</span>
          <span v-else-if="group" class="level">{{ admin ? "LV23 管理员" : "LV23" }}</span>
          小侠客
        </template>
        <template v-else>王二喵 <Icon name="bot" /></template>
      </div>
      <div
        class="bubble"
        :class="{ 'with-image': asset, 'has-buttons': message.buttons }"
        :style="asset && { '--natural': asset.width + 'px', '--ratio': asset.width / asset.height }"
      >
        <strong v-if="message.heading">{{ message.heading }}</strong>
        <p v-if="message.text"><template v-if="message.user === 'owner'">@王二喵 </template>{{ message.text }}</p>
        <button
          v-if="asset && message.image"
          class="picture"
          :class="{ first: message.imageFirst }"
          :aria-label="`查看${title}原图`"
          @click="$emit('preview', message.image)"
        >
          <span v-if="broken">缩略图加载失败，点击查看原图</span>
          <img
            v-else-if="!sizing"
            :src="`${base}demos/${asset.preview}`"
            :alt="`${title}示例图片`"
            :width="asset.width"
            :height="asset.height"
            loading="lazy"
            decoding="async"
            @error="broken = true"
          />
        </button>
        <div v-if="message.links" class="quick-links">
          <button v-for="action in message.links" :key="action.label" @click="$emit('action', action)">
            {{ action.label }}
          </button>
        </div>
        <div v-for="(row, i) in message.buttons" :key="i" class="keys">
          <button
            v-for="action in row"
            :key="action.label"
            :class="{ 'auth-link': 'authorization' in action }"
            @click="$emit('action', action)"
          >
            {{ action.label }}
            <Icon v-if="'authorization' in action" name="link" />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
