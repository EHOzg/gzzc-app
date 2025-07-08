<template>
  <view class="card-footer">
    <view v-for="item in cardFooterFields" :key="item.target" class="footer-item">
      <zui-svg-icon :icon="item.icon" :height="12" :width="12" />
      <text>{{ getText(item.target) }}</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import type { BasicInfo } from '@/constants/approval/index';
import { cardFooterFields, approvalStatusMap } from '@/constants/approval/index';

const props = defineProps<{ info: BasicInfo }>();

/**
 * 获取展示文本
 */
const getText = (target: keyof BasicInfo): string => {
  const value = props.info?.[target];

  if (target === 'multi_approval_status') {
    const num = Number(value);
    return approvalStatusMap[num] || '—';
  }

  return value || '—';
};
</script>

<style scoped lang="scss">
.card-footer {
  @include flex(row, start, center);
  @include text-style($font-size-xs, #333);
  flex-wrap: wrap;
  gap: 16rpx;
}

.footer-item {
  @include flex(row, start, center);
  gap: 6rpx;
}
</style>
