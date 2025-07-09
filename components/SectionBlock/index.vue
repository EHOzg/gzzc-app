<template>
  <view class="section-block">
    <view class="title">{{ title }}</view>
    <view class="content">
      <slot />
    </view>
  </view>
</template>

<script lang="ts" setup>
defineProps<{
  title: string;
}>();
</script>

<style scoped lang="scss">
.section-block {
  margin-top: 24rpx;
  padding: 24rpx;
  background-color: #f5f7fa;
  border-radius: 12rpx;

  .title {
    font-weight: bold;
    margin-bottom: 16rpx;
  }

  .content {
    display: flex;
    flex-direction: column;
    gap: 16rpx;
  }
}
</style>
