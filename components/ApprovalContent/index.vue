<!-- components/ApprovalContent.vue -->
<template>
  <view class="approval-content" v-html="formattedContent" />
</template>

<script setup lang="ts">
import { computed } from 'vue';
const props = defineProps<{
  content: string;
}>();

// 注意：HTML 需要处理为换行兼容小程序或 HTML 环境
const formattedContent = computed(() => {
  // 替换成兼容样式（若在微信小程序则不能用 v-html）
  return props.content.replace(/\n/g, '<br>');
});
</script>

<style scoped lang="scss">
.approval-content {
  font-size: 26rpx;
  line-height: 1.8;
  color: #333;

  br {
    content: '';
    display: block;
    margin: 6rpx 0;
  }
}
</style>
