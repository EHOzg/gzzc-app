<!-- 档案查询审批详情 -->
<template>
  <view class="page-container">
    <view class="status_bar"></view>
    <view class="top">
      <view class="title">审批详情</view>
    </view>

    <scroll-view class="content" scroll-y scroll-with-animation>
      <LabelValueItem label="账号/号码">-</LabelValueItem>
      <LabelValueItem label="警情编号">-</LabelValueItem>
      <LabelValueItem label="案件编号">-</LabelValueItem>
      <LabelValueItem label="案件名称">-</LabelValueItem>
      <LabelValueItem label="报警内容">-</LabelValueItem>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { onLoad } from '@dcloudio/uni-app';
import { getApprovalSignatureAndSigningDetail } from '@/api/approval/index';
import { display, previewImage } from '@/utils/common';
import type { ISignDetail } from '@/api/approval/type';

import LabelValueItem from '@/components/LabelValueItem/index.vue';

const detail = ref<ISignDetail>();

const getDetail = (id: number) => {
  getApprovalSignatureAndSigningDetail({ id }).then((res) => {
    detail.value = res;
  });
};

onLoad((options) => {
  // getDetail(options!.dz_record_id);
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
