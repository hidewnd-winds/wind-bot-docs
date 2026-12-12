<script setup lang="ts">
import { images } from "../content/catalog.ts";
import ImagePreview from "./ImagePreview.vue";

const preview = defineModel<boolean>({ required: true });
const card = import.meta.env.BASE_URL + "demos/" + images["qq-invite"].file;
</script>

<template>
  <section class="invite">
    <div>
      <h2>1 · 邀请王二喵加入群聊</h2>
      <h3>方法一　搜索机器人</h3>
      <p>在 QQ 搜索「王二喵」，打开带机器人标识的名片。点「添加到群聊」，选择目标群并确认邀请。</p>
      <h3>方法二　扫码邀请</h3>
      <p>用手机 QQ 扫描二维码，打开王二喵名片。点「添加到群聊」，选群并确认。</p>
      <p class="hint">在同一部手机上查看时，可先保存二维码，再从 QQ「扫一扫」的相册中选取。</p>
    </div>
    <div class="code">
      <button type="button" class="qr" aria-label="放大查看王二喵机器人二维码" @click="preview = true">
        <img :src="card" alt="王二喵 QQ 机器人二维码" width="1280" height="2276" />
      </button>
      <div class="qr-actions">
        <button type="button" @click="preview = true">查看原图</button>
        <a :href="card" download="王二喵QQ机器人.jpg">保存二维码</a>
      </div>
    </div>
    <ImagePreview v-if="preview" image="qq-invite" alt="王二喵 QQ 机器人名片及二维码" @close="preview = false" />
  </section>
</template>

<style scoped>
.invite {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 18px clamp(20px, 4vw, 52px);
  align-items: center;
}
.invite h3 {
  font-size: 1.05em;
  margin: 17px 0 5px;
}
.invite p {
  line-height: 1.75;
  color: #454c55;
  text-wrap: pretty;
}
.invite .hint {
  color: var(--muted);
  font-size: 0.9em;
  margin-top: 6px;
}
.code {
  width: clamp(182px, 16vw, 210px);
  margin-inline: auto;
}
.qr {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 1;
  overflow: hidden;
  border-radius: 10px;
  cursor: zoom-in;
}
/* QQ 名片中的码心位于原图高度的 55.8%，仅调整取景，预览和下载保留完整名片。 */
.qr img {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 126%;
  height: auto;
  transform: translate(-50%, -55.8%);
}
.qr-actions {
  display: flex;
  align-items: center;
  justify-content: space-evenly;
  gap: 8px;
  font-size: 14px;
  margin-top: 5px;
}
.qr-actions button,
.qr-actions a {
  line-height: 2.5;
  text-decoration: underline;
  text-underline-offset: 4px;
}
@media (max-width: 635px) {
  .invite {
    grid-template-columns: minmax(0, 1fr);
  }
  .code {
    width: min(210px, 100%);
  }
}
</style>
