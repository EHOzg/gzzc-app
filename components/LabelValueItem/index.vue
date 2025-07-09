<template>
  <view class="label-value-item">
    <view class="label">{{ label }}</view>
    <view class="value">
      <slot />
    </view>
  </view>
</template>

<script lang="ts" setup>
defineProps<{
  label: string;
}>();
</script>

<style scoped lang="scss">
.label-value-item {
  display: flex;
  padding: 12rpx 0;

  .label {
    width: 200rpx;
    color: #666;
  }
  .value {
    flex: 1;
    display: flex;
    justify-content: flex-end;
    flex-wrap: wrap;
    gap: 16rpx;
  }
}
</style>
