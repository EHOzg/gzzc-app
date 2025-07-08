<template>
  <view class="status-block">
    <view v-for="(item, index) in statusList" :key="index" class="status-line">
      <text class="field level">{{ item.levelTxt }}</text>
      <text class="field status" :class="statusClass(item.status)">
        {{ item.status_txt || '未审批' }}
      </text>
      <text class="field user">{{ item.approver_name || '—' }}</text>
      <text class="field time">{{ item.approval_time || '—' }}</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import type { Info } from '@/api/approval/type';

const props = defineProps<{
  statusList: Info[];
}>();

/**
 * 审批状态对应的样式类名
 */
const statusClass = (status: number) => {
  switch (status) {
    case 2:
      return 'approved';
    case 3:
      return 'rejected';
    default:
      return 'pending';
  }
};
</script>

<style scoped lang="scss">
.status-block {
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.status-line {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  gap: 8rpx;
  padding: 12rpx;
  background-color: #f6f6f6;
  border-radius: 8rpx;
  font-size: 24rpx;
  color: #333;
}

.field {
  flex-shrink: 0;
  max-width: 100%;
}

.level {
  font-weight: bold;
}

.status {
  font-weight: bold;
}

.status.approved {
  color: #52c41a;
}

.status.rejected {
  color: #ff4d4f;
}

.status.pending {
  color: #999;
}

.content {
  color: #555;
}
</style>
