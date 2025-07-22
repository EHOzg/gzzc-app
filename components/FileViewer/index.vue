<template>
  <div class="file-viewer">
    <div v-if="Array.isArray(fileList) && fileList.length">
      <div v-for="(file, idx) in fileList" :key="idx" class="file-item">
        <template v-if="isImageFile(file[fileNameField])">
          <image :src="file[fileUrlField]" mode="aspectFill" class="file-img" @click="previewImage(file[fileUrlField])" />
        </template>

        <template v-else>
          <div class="file-info">
            <span class="file-name">{{ file[fileNameField] }}</span>
            <span class="file-link" @click="openFile(file[fileUrlField])">查看</span>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, PropType } from 'vue';
import { previewImage, openFile, isImageFile } from '@/utils/common';

interface FileInfo {
  [key: string]: any;
}

const props = defineProps({
  fileList: {
    type: Array as PropType<FileInfo[]>,
    required: true
  },
  // 动态字段名称配置，允许传入自定义字段名
  fileTypeField: {
    type: String,
    default: 'fileGeneratedType' // 默认为 fileGeneratedType
  },
  fileNameField: {
    type: String,
    default: 'fileName' // 默认为 fileName
  },
  fileUrlField: {
    type: String,
    default: 'fileUrl' // 默认为 fileUrl
  }
});
</script>

<style lang="scss" scoped>
.file-viewer {
  .file-item {
    margin-bottom: 16rpx;
    display: flex;
    align-items: center;
    .file-img {
      width: 120rpx;
      height: 120rpx;
      border-radius: 8rpx;
      object-fit: cover;
    }

    .file-info {
      display: flex;
      align-items: center;
      .file-name {
        max-width: 300rpx;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .file-link {
        margin-left: 8rpx;
        color: #006ffd;
        cursor: pointer;
      }
    }
  }

  .notice-info {
    font-size: 28rpx;
    color: #333;
    margin-top: 16rpx;
  }
}
</style>
