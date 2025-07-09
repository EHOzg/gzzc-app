<template>
  <view class="feedback-panel">
    <view class="title">审批反馈</view>
    <view class="panel-body">
      <view class="form-item">
        <text class="label required">审批状态：</text>
        <view class="form-content">
          <SegmentedControl v-model="status" :options="statusOptions" maxWidth="300rpx" />
        </view>
      </view>

      <!-- 通过：二级审批人 -->
      <view class="form-item" v-if="status === 'pass'">
        <text class="label required">二级审批人：</text>
        <view class="form-content approver-box">
          <sar-button v-if="!approverList.length" root-class="btn" inline type="mild" size="mini" color="#1F2024" @click="handleSelectApprover">
            <template #default>
              <zui-svg-icon icon="common-plus" :height="10" :width="10" />
              <text class="btn-text">添加审批人</text>
            </template>
          </sar-button>

          <view v-else class="selected-list">
            <view v-for="(user, i) in approverList" :key="i" class="user-tag" @click.stop>
              {{ user.name }}
              <text class="close-btn" @click.stop="removeApprover(i)">×</text>
            </view>
          </view>
        </view>
      </view>

      <!-- 不通过：填写原因 -->
      <view class="form-item" v-if="status === 'reject'">
        <text class="label required">不通过原因：</text>
        <view class="form-content">
          <sar-input placeholder="请输入" type="textarea" />
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, defineEmits } from 'vue';
import SegmentedControl from '@/components/SegmentedControl/index.vue';

const props = defineProps({
  row_id: {
    type: Number,
    default: 0
  }
});

const emit = defineEmits<{
  (e: 'submit', payload: { status: 'pass' | 'reject'; approvers: any[]; reason: string }): void;
}>();

const status = ref<'pass' | 'reject'>('pass');
const statusIndex = ref(0);
const reason = ref('');
const approverList = ref<{ name: string; id: number }[]>([]);

const statusOptions = [
  { label: '通过xx', value: 'pass' },
  { label: '不通过', value: 'reject' }
];

const selectStatus = (value: 'pass' | 'reject', index: number) => {
  status.value = value;
  statusIndex.value = index;
};

const handleSelectApprover = () => {
  uni.navigateTo({
    url: `/pages/common/choose-user/index?row_id=${props.row_id}`
  });
};

const removeApprover = (index: number) => {
  approverList.value.splice(index, 1);
};

// 父组件调用
const submit = () => {
  if (status.value === 'pass' && !approverList.value.length) {
    return uni.showToast({ title: '请选择二级审批人', icon: 'none' });
  }
  if (status.value === 'reject' && !reason.value.trim()) {
    return uni.showToast({ title: '请输入不通过原因', icon: 'none' });
  }

  emit('submit', {
    status: status.value,
    approvers: approverList.value,
    reason: reason.value
  });
};

defineExpose({ submit });
</script>

<style scoped lang="scss">
.feedback-panel {
  background-color: #fff;
  box-shadow: 0 -8rpx 16rpx rgba(0, 0, 0, 0.04);
  border-top: 1px solid #eee;
  padding: 16rpx 32rpx;
}

.title {
  @include text-style($font-size-base, #333, 600);
}

.panel-body {
  padding: 15rpx 5rpx;

  .form-item {
    @include flex(row, flex-start);
    margin-bottom: 16rpx;

    .label {
      @include text-style($font-size-sm, #000, 600);
      width: 170rpx;

      &.required::before {
        content: '*';
        color: red;
        margin-right: 6rpx;
      }
    }

    .form-content {
      flex: 1;
    }

    .approver-box {
      min-height: 100rpx;
      // padding: 20rpx;
      // border: 1px dashed #ccc;
      border-radius: 8rpx;

      .placeholder {
        color: #86909c;
      }

      .selected-list {
        display: flex;
        flex-wrap: wrap;
        gap: 12rpx;

        .user-tag {
          background-color: #f0f0f0;
          padding: 6rpx 12rpx;
          border-radius: 8rpx;
          font-size: 26rpx;
          display: flex;
          align-items: center;

          .close-btn {
            margin-left: 8rpx;
            color: #888;
          }
        }
      }
    }

    .reason-textarea {
      @include text-style($font-size-base, #86909c);
      width: 100%;
      height: 100rpx;
      border: 1px solid #ddd;
      padding: 4rpx 12rpx;
      border-radius: 8rpx;
    }
  }

  .segmented-wrapper {
    display: flex;
    justify-content: center;
    margin-top: 16rpx;
  }

  .segmented-control {
    position: relative;
    display: inline-flex;
    background-color: #f2f3f5;
    padding: 6rpx;
    overflow: hidden;
    height: 64rpx;
    max-width: 300rpx;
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
    width: calc(50% - 12rpx);
    top: 6rpx;
    bottom: 6rpx;
    background-color: #ffffff;

    transition: transform 0.3s;
  }
}
</style>
