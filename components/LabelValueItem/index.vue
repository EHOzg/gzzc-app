<template>
  <view class="label-value-item">
    <view class="label">{{ resolvedLabel }}</view>
    <view class="value">
      <template v-if="type === 'text'">
        {{ value }}
      </template>
      <template v-else-if="type === 'textarea'">
        <view class="text-area">{{ value }}</view>
      </template>
      <template v-else-if="type === 'image'">
        <image class="image" :src="value" mode="aspectFit" v-if="value" />
      </template>
      <template v-else-if="type === 'file'">
        <view class="file-link" @click="handleFileClick" v-if="value">{{ value }}查看文档</view>
      </template>
      <template v-else>
        {{ value }}
      </template>
    </view>
  </view>
</template>

<script lang="ts" setup>
import { computed } from 'vue';

interface OptionItem {
  label: string;
  value: string | number;
  [key: string]: any;
}

const props = defineProps<{
  labelKey: string | number;
  options: OptionItem[];
  value: string;
  type?: 'text' | 'textarea' | 'image' | 'file';
}>();

const resolvedLabel = computed(() => {
  const match = props.options.find((item) => item.value === props.labelKey);
  return match?.label || '';
});

// 点击打开文档链接
const handleFileClick = () => {
  if (!props.value) return;

  // 使用系统浏览器打开链接（仅适用于H5，小程序需改为下载+openDocument）
  // #ifdef H5
  window.open(props.value, '_blank');
  // #endif

  // #ifdef MP-WEIXIN || APP
  uni.downloadFile({
    url: props.value,
    success: (res) => {
      if (res.statusCode === 200) {
        uni.openDocument({
          filePath: res.tempFilePath,
          showMenu: true
        });
      }
    },
    fail: () => {
      uni.showToast({ title: '打开失败', icon: 'none' });
    }
  });
  // #endif
};
</script>

<style lang="scss" scoped>
.label-value-item {
  @include flex(row, space-between);
  padding: 16rpx 0;

  .label {
    @include text-style($font-size-base, #8a9199);
    flex: 1;
    text-align: left;
  }

  .value {
    @include text-style($font-size-base, #1d2129);
    flex: 2;
    text-align: right;

    .text-area {
      white-space: pre-wrap;
      word-break: break-word;
    }

    .image {
      width: 120rpx;
      height: 120rpx;
      border-radius: 8rpx;
      background-color: #f5f5f5;
    }

    .file-link {
      color: #007aff;
      text-decoration: underline;
    }
  }
}
</style>
