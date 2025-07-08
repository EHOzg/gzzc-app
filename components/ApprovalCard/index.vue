<template>
  <view class="approval-card">
    <!-- 头部区域：左上 + 右上 -->
    <view class="card-header">
      <view class="header-left">
        <!-- 左上① 勾选框 -->
        <slot name="checkbox">
          <sar-checkbox v-if="showCheckbox" :modelValue="modelValue" @update:modelValue="emit('update:modelValue', $event)" />
        </slot>
        <!-- 左上② 标题 -->
        <slot name="title">
          <text class="title">{{ title }}</text>
        </slot>
      </view>

      <!-- 右上 按钮 -->
      <view class="header-right">
        <slot name="headerRight">
          <sar-button type="primary" size="mini">{{ actionText }}</sar-button>
        </slot>
      </view>
    </view>

    <!-- 信息展示区 -->
    <view class="card-content">
      <slot />
    </view>

    <!-- 审批状态 -->
    <view v-if="statusVisible" class="card-status">
      <slot name="status" />
    </view>

    <!-- 底部图文信息 -->
    <view class="card-footer">
      <slot name="footer" />
    </view>
  </view>
</template>

<script setup lang="ts">
const props = defineProps({
  modelValue: Boolean,
  title: String,
  actionText: { type: String, default: '审批' },
  showCheckbox: Boolean,
  statusVisible: Boolean
});
const emit = defineEmits(['update:modelValue']);
</script>

<style scoped lang="scss">
.approval-card {
  padding: 24rpx;
  margin-bottom: 20rpx;
  border-radius: 12rpx;
  border: 1px solid #ddd;
  background-color: #fff;
}

.card-header {
  @include flex(row, space-between, center);
  margin-bottom: 16rpx;

  .header-left {
    @include flex(row, start, center);
    gap: 16rpx;

    .title {
      font-weight: bold;
      font-size: 30rpx;
      color: #333;
    }
  }

  .header-right {
    color: #165dff;
  }
}

.card-content {
  padding: 10rpx 0;
}

.card-status {
  margin-top: 12rpx;
  background-color: #f5f5f5;
  padding: 12rpx;
  border-radius: 8rpx;
  color: #333;
}

.card-footer {
  margin-top: 12rpx;
  color: #888;
  font-size: 24rpx;
}
</style>
