<template>
  <view class="approval-card">
    <!-- 头部区域：左上 + 右上 -->
    <view class="card-header">
      <view class="header-left">
        <!-- 左上① 勾选框 -->
        <slot name="checkbox"></slot>
        <!-- 左上② 标题 -->
        <slot name="title">
          <!-- <text class="title">{{ title }}</text>
          <text class="sub-title">{{ title }}</text> -->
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
    <view class="card-status">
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
  actionText: { type: String, default: '审批' }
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

  .card-header {
    @include flex(row, space-between, center);
    margin-bottom: 20rpx;

    .header-left {
      @include flex(row, start, center);
      gap: 16rpx;

      .title {
        @include text-style($font-size-xl, #333, 600);
        // @include flex(column, start, center);
      }
    }

    .header-right {
      color: #165dff;
    }
  }

  .card-content {
    margin-bottom: 20rpx;
  }

  .card-status {
    // margin-bottom: 20rpx;
  }

  .card-status,
  .card-footer {
    // padding-top: 20rpx;
  }
}
</style>
