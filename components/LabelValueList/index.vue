<template>
  <view class="label-value-list">
    <LabelValueItem v-for="(item, index) in items" :key="index" :labelKey="item.labelKey" :options="item.options" :value="item.value" :type="item.type" />
  </view>
</template>

<script lang="ts" setup>
import LabelValueItem from '../LabelValueItem/index.vue';

interface ItemData {
  labelKey: string | number;
  options: { label: string; value: string | number }[];
  value: string;
  type?: 'text' | 'textarea' | 'image' | 'file';
}

defineProps<{
  items: ItemData[];
}>();
</script>

<style scoped lang="scss">
.label-value-list {
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}
</style>
