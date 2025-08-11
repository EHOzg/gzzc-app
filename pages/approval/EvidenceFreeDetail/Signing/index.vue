<!-- 签名审批详情 -->
<template>
  <view class="page-container">
    <view class="status_bar"></view>
    <view class="top">
      <view class="title">审批详情</view>
    </view>

    <scroll-view class="content" scroll-y scroll-with-animation>
      <LabelValueItem label="姓名">{{ display(detail?.userName) }}</LabelValueItem>
      <LabelValueItem label="警号">{{ display(detail?.userNum) }}</LabelValueItem>
      <LabelValueItem label="单位">{{ display(detail?.organName) }}</LabelValueItem>
      <LabelValueItem label="提交人">{{ display(detail?.creatorName) }}</LabelValueItem>
      <LabelValueItem label="提交时间">{{ display(detail?.createdAt) }}</LabelValueItem>
      <LabelValueItem label="签名预览">
        <image :src="detail?.qm" mode="aspectFill" class="section-img" @click="previewImage(detail?.qm)" />
      </LabelValueItem>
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
