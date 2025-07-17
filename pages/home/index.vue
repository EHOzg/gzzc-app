<template>
  <view class="page-container">
    <swiper :current="current" @change="current = $event.detail.current" autoplay :interval="3000">
      <swiper-item class="slide slide1">1</swiper-item>
    </swiper>
    <sar-swiper-dot :current="current" :type="type" field="title" />
  </view>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { type SwiperDotProps } from 'sard-uniapp';

const current = ref(0);

const type = ref<SwiperDotProps['type']>('dot');
const typeList = ['dot', 'dot-bar', 'index', 'title', 'fraction'];
</script>

<style lang="scss" scoped></style>
