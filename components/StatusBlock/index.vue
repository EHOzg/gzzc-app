<template>
  <view class="status-block">
    <template v-for="(item, _index) in statusList" :key="_index">
      <view class="status-line" v-if="item.status !== 1">
        <!-- 等级始终固定在左侧 -->
        <text class="field level">{{ item.levelTxt }}</text>

        <!-- 其他内容使用容器包裹 -->
        <view class="content-group">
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
  @include text-style($font-size-xbase, #6f6f6f, 400);
  display: flex;
  flex-direction: column;
  gap: 16rpx;
  margin-bottom: 20rpx;
}

.status-line {
  display: grid;
  grid-template-columns: auto 1fr; /* 第一列自适应等级宽度，剩余空间给内容 */
  gap: 10rpx;
  padding: 16rpx;
  background-color: #f6f6f6;
  border-radius: 8rpx;
  align-items: center;
}

.content-group {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10rpx;
  min-width: 0; /* 防止内容溢出 */
}

.field {
  flex-shrink: 0;
}

.level {
  display: inline-flex;
  align-items: center;
  padding-right: 8rpx; /* 与内容组的间隔 */

  &::after {
    content: '';
    display: inline-block;
    width: 2rpx;
    height: 20rpx;
    background-color: #ccc;
    margin-left: 8rpx;
  }
}

.user {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.content {
  color: #ff4d4f;
  width: 100%; /* 换行时占满整行 */
  cursor: pointer;

  &.folded {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  &:not(.folded) {
    white-space: normal;
    word-break: break-word;
  }
}

/* 状态颜色保持不变 */
.status.approved {
  color: #52c41a;
}
.status.rejected {
  color: #ff4d4f;
}
.status.pending {
  color: #999;
}
</style>
