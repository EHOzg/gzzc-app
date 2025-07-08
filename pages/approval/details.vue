<!-- 审批详情 -->
<template>
  <view class="page-container">
    <view class="status_bar"></view>
    <view class="top">
      <view class="title">审批详情</view>
    </view>

    <!-- tabs -->
    <sar-tabs v-model:current="current" :list="initialTabList" scrollable @change="onTabChange" />

    <!-- 内容区域 -->
    <scroll-view class="content" scroll-y :scroll-into-view="scrollTarget" scroll-with-animation style="flex: 1" @scroll="onScroll">
      <view v-for="(tab, index) in initialTabList" :key="index" :id="`section-${index}`" class="section">
        <view class="section-title">{{ tab.title }}</view>
        <!-- 可在这里使用组件，如 PendingTab 等 -->
        <!-- <component :is="getComponentByIndex(index)" /> -->
        <LabelValueList :items="getItemList(index)" />
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import type { TabOption } from 'sard-uniapp';
import { useScrollTabs } from '@/hooks/useScrollTabs';

import LabelValueItem from '@/components/LabelValueItem/index.vue';
import LabelValueList from '@/components/LabelValueList/index.vue';

// const current = ref(0);
const scrollTarget = ref('');

const initialTabList: TabOption[] = [
  { title: '基本信息' },
  { title: '案件信息' },
  { title: '手续文书' },
  { title: '警官证' },
  { title: '查询对象' },
  { title: '签字附件' },
  { title: '佐证材料' }
];

const onTabChange = (index: number) => {
  scrollTarget.value = `section-${index}`;
};

const { onScroll, current } = useScrollTabs(initialTabList);

const itemList = [
  {
    labelKey: 'desc',
    options: [{ label: '描述信息', value: 'desc' }],
    value: '这是文字区域的内容',
    type: 'textarea'
  },
  {
    labelKey: 'img',
    options: [{ label: '头像', value: 'img' }],
    value: 'https://example.com/image.png',
    type: 'image'
  },
  {
    labelKey: 'doc',
    options: [{ label: '文件', value: 'doc' }],
    value: 'https://example.com/file.pdf',
    type: 'file'
  }
];

const getItemList = (index: number) => {
  console.log('index');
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

  .content {
    overflow: hidden;
  }

  .section {
    margin-top: 32rpx;
    padding: 16rpx 32rpx;
    border-bottom: 1px solid #f6f6f6;
  }

  .section-title {
    @include text-style($font-size-base, #1d2129, 500);
    margin-bottom: 10rpx;
  }

  :deep(.sar-tabs__tab_current) {
    color: #006ffd;
  }
}
</style>
