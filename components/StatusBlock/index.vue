<template>
  <view class="status-block">
    <template v-for="(item, _index) in statusList" :key="_index">
      <view class="status-line" v-if="item.status !== 1">
        <text class="field level">{{ item.levelTxt }}</text>
        <text class="field status" :class="statusClass(item.status)">
          {{ item.status_txt || '未审批' }}
        </text>
        <text class="field user">{{ item.approver_name }} ({{ item.approver_organ_name }})</text>

        <template v-if="item.status === 3">
          <text class="field content" :class="{ folded: !showContentMap[_index] && item.content.length > foldLimit }" @click="toggleFold(_index)">
            {{ item.content }}
          </text>
        </template>

        <template v-else>
          <text class="field time">{{ item.approval_time }}</text>
        </template>
      </view>
    </template>
  </view>
</template>

<script setup lang="ts">
import { reactive } from 'vue';
import type { Info } from '@/api/approval/type';

const props = defineProps<{
  statusList: Info[];
}>();

const foldLimit = 30;

const showContentMap = reactive<Record<number, boolean>>({});

const toggleFold = (index: number) => {
  showContentMap[index] = !showContentMap[index];
};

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
  @include text-style($font-size-xs, #6f6f6f, 400);
  display: flex;
  flex-direction: column;
  gap: 10rpx;
}

.status-line {
  @include flex(row, start, center);
  gap: 10rpx;
  padding: 12rpx;
  background-color: #f6f6f6;
  border-radius: 8rpx;
}

.field {
  flex-shrink: 0;
  max-width: 100%;
}

.user {
  max-width: 70%;
}

.level {
  display: inline-flex;
  align-items: center;

  &::after {
    content: '';
    display: inline-block;
    width: 2rpx;
    height: 20rpx;
    background-color: #ccc;
    margin-left: 8rpx;
    vertical-align: middle;
  }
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
  color: #ff4d4f;
  max-width: 30%;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  cursor: pointer;

  &.folded {
    max-width: 30%;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  &:not(.folded) {
    white-space: normal;
    word-break: break-word;
  }
}
</style>
