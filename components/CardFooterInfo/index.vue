<template>
  <view class="card-footer">
    <text class="creator">申请人：{{ item.creator_name }}</text>

    <slot name="extra">
      <!-- 默认按钮插槽 -->
      <sar-button v-if="item.operable && item.approval_status === 1" type="primary" size="small" @click="$emit('approve', item)">去审批</sar-button>
    </slot>
  </view>
</template>

<script setup lang="ts">
defineProps<{ item: any }>();
defineEmits(['approve']);
</script>

<style scoped lang="scss">
.card-footer {
  @include flex(row, space-between, center);
  font-size: 24rpx;
  color: #666;

  .creator {
    flex: 1;
  }
}
</style>
