<template>
  <scroll-view scroll-y class="scroll-wrapper" :throttle="false" @scroll="onScroll" @scrolltoupper="onScrolltoupper" @scrolltolower="$emit('load-more')">
    <sar-pull-down-refresh :loading="loading" ref="pullDownRefresh" :done-duration="500" @refresh="$emit('refresh')">
      <template #unready="{ progress }">
        <sar-loading size="48rpx" :animated="false" :progress="progress">
          <template #circular>
            <zui-svg-icon icon="common-reflesh" :height="20" :width="20" />
          </template>
          下拉刷新
        </sar-loading>
      </template>
      <template #ready>
        <sar-loading size="48rpx" :animated="false">
          <template #circular>
            <zui-svg-icon icon="common-reflesh" :height="20" :width="20" />
          </template>
          释放刷新
        </sar-loading>
      </template>
      <template #loading>
        <sar-loading size="48rpx">
          <template #circular>
            <zui-svg-icon icon="common-reflesh" :height="20" :width="20" />
          </template>
          加载中...
        </sar-loading>
      </template>
      <template #done>{{ doneText }}</template>
      <slot></slot>
      <sar-load-more :status="loadMoreStatus" @load-more="$emit('load-more')" @reload="$emit('load-more')" />
    </sar-pull-down-refresh>
    <view v-if="initialLoading" class="scroll-overlay">
      <sar-loading size="40rpx">
        <template #circular>
          <zui-svg-icon icon="common-reflesh" :height="20" :width="20" />
        </template>
      </sar-loading>
    </view>
  </scroll-view>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { type LoadMoreStatus, toast } from 'sard-uniapp';

const props = defineProps<{
  loading: boolean;
  initialLoading: boolean;
  loadMoreStatus: LoadMoreStatus;
  doneText: string;
}>();

const emit = defineEmits(['refresh', 'load-more']);

const pullDownRefresh = ref();
const onScroll = (event: any) => {
  pullDownRefresh.value?.enableToRefresh(event.detail.scrollTop === 0);
};
const onScrolltoupper = () => {
  pullDownRefresh.value?.enableToRefresh(true);
};
</script>

<style lang="scss" scoped>
.scroll-wrapper {
  height: 100%;
}

.scroll-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(255, 255, 255);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 10;
}
</style>
