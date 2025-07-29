<template>
  <view class="card-footer">
    <view v-for="item in cardFooterFields" :key="item.target" class="footer-item" :class="{ 'last-item': isLastItem(item) }">
      <zui-svg-icon :icon="item.icon" :height="12" :width="12" />
      <text>{{ getText(item.target) }}</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import type { BasicInfo } from '@/constants/approval/index';
import { cardFooterFields } from '@/constants/approval/index';

const props = defineProps<{ info: BasicInfo }>();

const numberToChinese = (num: number) => {
  const chineseNumbers = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
  return chineseNumbers[num] || num;
};

/**
 * 判断是否是最后一个元素
 */
const isLastItem = (item: any) => {
  return cardFooterFields[cardFooterFields.length - 1] === item;
};

/**
 * 获取展示文本
 */
const getText = (target: keyof BasicInfo): string => {
  if (target === 'approval_level') {
    const value = props.info?.[target];
    const chineseLevel = numberToChinese(value);
    return chineseLevel + '级审批';
  }

  if (target === 'creator_name') {
    const value = props.info?.[target];
    return `${value}(${props.info.creator_organ_name})`;
  }

  const value = props.info?.[target];

  return value || '—';
};
</script>

<style scoped lang="scss">
.card-footer {
  @include flex(row, start, center);
  @include text-style($font-size-xbase, #333);
  flex-wrap: wrap;
  gap: 16rpx;
}

.footer-item {
  @include flex(row, start, center);
  gap: 6rpx;

  &.last-item {
    flex-basis: 100%;

    text {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  }
}
</style>
