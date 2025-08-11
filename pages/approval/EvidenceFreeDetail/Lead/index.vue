<!-- 新增审批详情 -->
<template>
  <view class="page-container">
    <view class="status_bar"></view>
    <view class="top">
      <view class="title">审批详情</view>
    </view>

    <scroll-view class="content" scroll-y scroll-with-animation>
      <LabelValueItem label="线索名称">{{ display(detail?.zdmgClueName) }}</LabelValueItem>
      <LabelValueItem label="任务描述">{{ display(detail?.zdmgClueDesc) }}</LabelValueItem>
      <LabelValueItem label="关联警情案件">{{ display(detail?.zdmgRelNo) }}</LabelValueItem>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { onLoad } from '@dcloudio/uni-app';
import { getApprovalZDMGClueDetail } from '@/api/approval/index';
import { display, previewImage } from '@/utils/common';
import type { IZDMGDetail } from '@/api/approval/type';

import LabelValueItem from '@/components/LabelValueItem/index.vue';

const detail = ref<IZDMGDetail>();

const getDetail = (id: number) => {
  getApprovalZDMGClueDetail({ id }).then((res) => {
    detail.value = res;
  });
};

onLoad((options) => {
  getDetail(options!.dz_record_id);
});
</script>

<style lang="scss" scoped>
.page-container {
  @include flex(column);
  @include text-style($font-size-lg);
  height: 100vh;

  .top {
    height: 50rpx;
    @include flex(row, center, center);
    @include text-style($font-size-base, #1f2024, 700);
  }

  .content {
    overflow: hidden;
    margin-top: 32rpx;
    padding: 16rpx 32rpx;
    box-sizing: border-box;
  }

  .section-img {
    width: 200rpx;
    height: 200rpx;
  }
}
</style>
