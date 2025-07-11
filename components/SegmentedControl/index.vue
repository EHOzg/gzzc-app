<!-- components/SegmentedControl.vue -->
<template>
  <view class="segmented-control" :style="{ maxWidth: maxWidth }">
    <view class="segment-track" :style="{ transform: `translateX(${activeIndex * 100}%)`, width: `calc(${100 / options.length}% - 12rpx) ` }" />
    <view v-for="(item, index) in options" :key="item.value" class="segment-btn" :class="{ active: modelValue === item.value }" @click="handleClick(item.value, index)">
      {{ item.label }}
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';

const props = defineProps<{
  modelValue: string | number | boolean;
  options: { label: string; value: string | number | boolean }[];
  maxWidth?: string;
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', val: string | number | boolean): void;
}>();

const activeIndex = ref(0);

watch(
  () => props.modelValue,
  (val) => {
    activeIndex.value = props.options.findIndex((item) => item.value === val);
  },
  { immediate: true }
);

const handleClick = (val: string | number, index: number) => {
  emit('update:modelValue', val);
  activeIndex.value = index;
};
</script>

<style scoped lang="scss">
.segmented-control {
  position: relative;
  display: inline-flex;
  background-color: #f2f3f5;
  padding: 6rpx;
  overflow: hidden;
  height: 56rpx;
}

.segment-btn {
  flex: 1;
  z-index: 2;
  text-align: center;
  padding: 0 32rpx;
  line-height: 52rpx;
  font-size: 28rpx;
  font-weight: 500;
  color: #4e5969;
  padding-top: 6rpx;
  transition: color 0.3s;

  &.active {
    color: #006ffd;
  }
}

.segment-track {
  position: absolute;
  z-index: 1;
  left: 12rpx;
  top: 6rpx;
  bottom: 6rpx;
  background-color: #ffffff;
  border-radius: 8rpx;
  transition: transform 0.3s;
}
</style>
