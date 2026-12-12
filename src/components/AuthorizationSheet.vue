<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watchEffect } from "vue";
import Icon from "./Icon.vue";
import { playback } from "./playback.ts";

const props = defineProps<{ autoplay: boolean; playing: boolean }>();
const emit = defineEmits<{ finish: [summary?: string] }>();
const avatar = import.meta.env.BASE_URL + "avatars/bot.jpg";
const panel = ref<HTMLElement>();
const manual = ref(!props.autoplay);
const step = ref(0);
const mentionScope = "仅接收 @ 机器人的消息";
const groupScope = "获取群内全部消息";
const allMessages = ref(!props.autoplay);
const proactive = ref(!props.autoplay);
const manager = ref(false);

function agree() {
  const enabled = [
    allMessages.value && "免 @",
    proactive.value && "主动发言",
    manager.value && "管理员",
  ].filter(Boolean);
  emit("finish", enabled.length ? "演示已开启：" + enabled.join("、") : "演示中未开启额外权限");
}

// 沿用对话的可见性与阅读计时。用户接手后停止自动操作，等本人选择同意或暂不授权。
const player = playback(
  (frame) => {
    step.value = frame;
    if (frame === 2) allMessages.value = true;
    if (frame === 3) proactive.value = true;
    if (frame === 4) manager.value = true;
  },
  agree,
);
watchEffect(() => player.view(props.playing && props.autoplay && !manual.value));
onMounted(() => {
  if (props.autoplay) player.play(5);
  else panel.value?.focus({ preventScroll: true });
});
onBeforeUnmount(player.stop);
</script>

<template>
  <div class="auth-backdrop" @click.self="emit('finish')">
    <div
      ref="panel"
      class="auth-sheet"
      role="group"
      aria-label="王二喵群聊授权演示"
      tabindex="-1"
      :data-step="manual || !autoplay ? 0 : step"
      @keydown.esc.stop="emit('finish')"
      @pointerdown="manual = true"
      @focusin="manual = true"
      @click="manual = true"
    >
      <div class="applicant">
        <img :src="avatar" alt="" width="24" height="24" />王二喵 申请
        <small>仅演示</small>
      </div>
      <strong>获取群聊相关权限</strong>
      <label class="setting scope">
        <span aria-hidden="true">
          机器人可获取的群聊消息范围<small>{{ allMessages ? groupScope : mentionScope }}</small>
        </span>
        <Icon name="down" />
        <select v-model="allMessages" aria-label="机器人可获取的群聊消息范围">
          <option :value="false">{{ mentionScope }}</option>
          <option :value="true">{{ groupScope }}</option>
        </select>
      </label>
      <button class="setting proactive" role="switch" :aria-checked="proactive" @click="proactive = !proactive">
        <span>机器人主动在群聊内发言<small>可主动发送订阅通知、定时提醒等</small></span>
        <span class="switch"></span>
      </button>
      <button class="setting manager" role="switch" :aria-checked="manager" @click="manager = !manager">
        <span>设为管理员<small>机器人可管理群，按需开启</small></span>
        <span class="switch"></span>
      </button>
      <div class="actions">
        <button @click="emit('finish')">暂不授权</button>
        <button class="consent" @click="agree">同意授权</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.auth-backdrop {
  position: absolute;
  inset: 0;
  display: flex;
  justify-content: center;
  align-items: end;
  background: #000b;
  border-radius: 8px;
  overflow: hidden;
}
.auth-sheet {
  color: #fafafa;
  background: #262626;
  border-radius: 21px 21px 0 0;
  width: min(100%, 430px);
  max-height: 100%;
  overflow: auto;
  padding: 17px clamp(14px, 4%, 24px) 18px;
  font-size: 15px;
  line-height: 1.45;
  animation: slide-in 300ms ease-out;
  scrollbar-width: thin;
  scrollbar-color: #666 transparent;
}
.applicant,
.setting,
.actions {
  display: flex;
  align-items: center;
  gap: 9px;
}
.applicant {
  font-weight: 500;
}
.applicant img {
  border-radius: 50%;
}
.applicant small {
  margin-left: auto;
}
.auth-sheet strong {
  display: block;
  margin: 15px 0 9px;
  font-size: 1.38em;
}
.setting {
  text-align: left;
  justify-content: space-between;
  width: 100%;
  padding: 12px 0;
}
.setting + .setting {
  border-top: 1px solid #414141;
}
.auth-sheet small {
  display: block;
  margin-top: 3px;
  font-size: 0.85em;
  font-weight: 400;
  color: #b2b2b8;
}
.scope select {
  /* 让原生选单覆盖整行，点标题、当前值或右侧箭头都能打开。 */
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
  color-scheme: dark;
}
.scope:has(:focus-visible) {
  outline: 3px solid #78caff;
  outline-offset: 2px;
}
.scope svg {
  transform: rotate(-90deg);
  color: #919195;
  font-size: 19px;
}
.switch {
  position: relative;
  flex: none;
  width: 44px;
  height: 24px;
  border-radius: 16px;
  background: #56565c;
  transition: background 220ms;
}
.switch::before {
  content: "";
  display: block;
  position: absolute;
  top: 4px;
  left: 4px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #fff;
  transition: transform 220ms;
}
[aria-checked="true"] .switch {
  background: #0099ec;
}
[aria-checked="true"] .switch::before {
  transform: translateX(20px);
}
.actions {
  margin-top: 17px;
  gap: 12px;
}
.actions button {
  flex: 1;
  border: 1px solid #727278;
  border-radius: 13px;
  min-height: 44px;
  font-weight: 500;
  font-size: 16px;
}
.actions .consent {
  background: #007dcc;
  border-color: transparent;
}
.auth-sheet button,
.scope {
  position: relative;
  cursor: pointer;
}
.auth-sheet :focus-visible {
  outline-color: #78caff;
}
[data-step="1"] .scope,
[data-step="2"] .scope small,
[data-step="3"] .proactive,
[data-step="4"] .manager small {
  color: #72cbff;
}
[data-step="1"] .scope::after,
[data-step="3"] .proactive::after,
[data-step="4"] .manager::after,
[data-step="5"] .consent::after {
  content: "";
  position: absolute;
  top: 50%;
  right: 8px;
  border: 2px solid #79d3ff;
  background: #61c3ff48;
  border-radius: 50%;
  width: 22px;
  height: 22px;
  pointer-events: none;
  animation: tap 850ms ease-out infinite;
}
[data-step="5"] .consent::after {
  border-color: white;
}
@keyframes tap {
  from { transform: translateY(-50%) scale(0.5); }
  to { transform: translateY(-50%) scale(1.5); opacity: 0; }
}
@keyframes slide-in {
  from { transform: translateY(100%); }
}
@media (max-width: 520px) {
  .auth-sheet {
    font-size: 14px;
  }
  .actions button {
    font-size: 15px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .auth-sheet,
  .auth-sheet button::after,
  .auth-sheet .scope::after {
    animation: none;
  }
  .switch,
  .switch::before {
    transition: none;
  }
}
</style>
