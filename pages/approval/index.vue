<!-- 审批中心 -->
<template>
  <view class="page-container">
    <view class="status_bar"></view>
    <view class="top">
      <view class="title">审批中心</view>
    </view>

    <sar-tabs v-model:current="current">
      <sar-tab v-for="tab in tabList" :key="tab.name" :name="tab.name" :title="`${tab.label}(${tab.count})`" />
    </sar-tabs>

    <view class="search">
      <sar-button v-for="btn in searchButtons" :key="btn.label" root-class="btn" inline type="mild" size="mini" color="#1F2024">
        <template #default>
          <zui-svg-icon :icon="btn.icon" :height="10" :width="10" />
          <text class="btn-text">{{ btn.label }}</text>
          <zui-svg-icon v-if="btn.suffixIcon" :icon="btn.suffixIcon" :height="10" :width="10" />
        </template>
      </sar-button>

      <sar-input root-style="search-input" size="mini" placeholder="请输入" clearable>
        <template #append>
          <zui-svg-icon icon="common-search" :height="17" :width="17" />
        </template>
      </sar-input>
    </view>

    <view class="tab-content">
      <component :is="tabComponentMap[current]" />
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import PendingTab from './components/PendingTab/index.vue';
import ApprovedTab from './components/ApprovedTab/index.vue';
import SubmittedTab from './components/SubmittedTab/index.vue';

const current = ref('0');

const tabList = ref([
  { name: '0', label: '待审批', count: 139 },
  { name: '1', label: '已审批', count: 2098 },
  { name: '2', label: '我提交的', count: 2098 }
]);

// 搜索按钮列表
const searchButtons = [
  { label: '日期', icon: 'approval-calendar', suffixIcon: 'approval-arrow-down' },
  { label: '类型', icon: 'approval-type' }
];

const tabComponentMap: Record<string, any> = {
  '0': PendingTab,
  '1': ApprovedTab,
  '2': SubmittedTab
};
</script>

<style lang="scss" scoped>
.page-container {
  @include flex(column);
  height: 100vh;

  .top {
    height: 50rpx;
    @include flex(row, center, center);
    @include text-style($font-size-base, #1f2024, 700);
  }

  .search {
    @include flex(row);
    gap: 12rpx;
    padding: 16rpx 32rpx;

    .btn {
      height: 60rpx;
      width: 160rpx;
      margin-right: 12rpx;
    }

    .btn-text {
      @include text-style(10rpx);
      // margin-right: 15rpx;
      // margin-left: 5rpx;
    }

    .search-input {
      @include text-style(12rpx);
    }
  }

  .tab-content {
    height: calc(100% - var(--status-bar-height) - 50rpx - 42px - 45px);
  }

  :deep(.sar-tabs__tab_current) {
    color: #006ffd;
  }

  :deep(.sar-input) {
    height: 60rpx;
    font-size: $font-size-sm;
  }
}
</style>
