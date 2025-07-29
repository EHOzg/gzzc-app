<template>
  <view class="feedback-panel">
    <view class="title">审批反馈</view>
    <sar-form ref="formRef" :model="form" :rules="rules" label-width="160rpx">
      <view class="panel-body">
        <sar-form-item label="审批状态">
          <view class="form-content">
            <SegmentedControl v-model="form.status" :options="statusOptions" maxWidth="300rpx" />
          </view>
        </sar-form-item>

        <sar-form-item label="原因" name="reason">
          <sar-input v-model="form.reason" type="textarea" placeholder="请输入" />
        </sar-form-item>

        <!-- 二级审批人（仅通过且多级审批） -->
        <sar-form-item label="二级审批人" name="approvers" v-if="show_approval_user && form.status">
          <view class="form-content approver-box">
            <sar-button root-class="btn" inline type="mild" size="mini" color="#1F2024" @click="handleSelectApprover">
              <template #default>
                <zui-svg-icon icon="common-plus" :height="10" :width="10" />
                <text class="btn-text">添加审批人</text>
              </template>
            </sar-button>

            <template v-if="form.approvers.length">
              <view class="selected-list">
                <template v-for="(user, i) in form.approvers" :key="user.id">
                  <view class="user-tag" @click.stop>
                    {{ user.userName }}
                    <text class="close-btn" @click.stop="removeApprover(i)">×</text>
                  </view>
                </template>
              </view>
            </template>
          </view>
        </sar-form-item>
      </view>
    </sar-form>
  </view>
  <sar-toast-agent />
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue';
import { onLoad, onUnload } from '@dcloudio/uni-app';
import { toast, type FormExpose, type FormRules } from 'sard-uniapp';
import SegmentedControl from '@/components/SegmentedControl/index.vue';
import eventBus from '@/utils/eventBus';
import { checkApprovalEnabled } from '@/api/approval/index';
import type { ApprovalUser } from '@/api/common/type';

const props = defineProps({
  // 审批
  row_id: { type: Number, default: 0 },
  // 是否显示二级审批
  show_approval_user: { type: Boolean, default: false },
  // 批量 列表id集合
  row_ids: { type: Array<Number>, default: [] },
  // 审批类型
  approvalType: { type: Number, default: 0 }
});

const emit = defineEmits<{
  (e: 'submit', payload: { status: boolean; approvers: number[]; reason: string }): void;
}>();

const formRef = ref<FormExpose>();
const form = reactive<{
  status: boolean;
  reason: string;
  approvers: ApprovalUser[];
}>({
  status: true,
  reason: '',
  approvers: []
});
const statusOptions = [
  { label: '通过xx', value: true },
  { label: '不通过', value: false }
];

const rules: FormRules = {
  reason: [{ required: true, message: '请输入原因', trigger: 'blur' }],
  approvers: [
    {
      validator: (val: ApprovalUser[]) => {
        if (props.show_approval_user && form.status && (!val || !val.length)) {
          return '请选择二级审批人';
        }
        return true;
      },
      trigger: 'blur'
    }
  ]
};

const handleSelectApprover = async () => {
  try {
    // 检查是否开启审批
    const res = await checkApprovalEnabled({ approvalType: props.approvalType });

    if (!res) {
      toast('当前审批类型未开启，无法添加审批人');
      return;
    }

    const selectedIds = form.approvers.map((u) => u.id).join(',');
    uni.navigateTo({
      url: `/pages/common/choose-user/index?row_id=${props.row_id}&selected_ids=${selectedIds}&approvalType=${props.approvalType}`
    });
  } catch (error) {
    toast('检查审批状态失败，请稍后重试');
    console.error('checkApprovalEnabled error:', error);
  }
};
const removeApprover = (index: number) => {
  form.approvers.splice(index, 1);
};

// 提交校验并传出数据
const submit = async () => {
  try {
    await formRef.value?.validate();
    emit('submit', {
      status: form.status,
      approvers: form.approvers.map((u) => u.id),
      reason: form.reason
    });
  } catch (e) {
    // 校验失败，toast 自动由 form-item 提供
  }
};

const handleApprovers = (users: ApprovalUser[]) => {
  form.approvers = users;
};

const resetForm = () => {
  formRef.value?.reset();
};

onLoad(() => {
  eventBus.on('approval:select-approvers', handleApprovers);
});

onUnload(() => {
  eventBus.off('approval:select-approvers', handleApprovers);
});

defineExpose({ submit, resetForm });
</script>

<style scoped lang="scss">
.feedback-panel {
  background-color: #fff;
  box-shadow: 0 -8rpx 16rpx rgba(0, 0, 0, 0.04);
  border-top: 1px solid #eee;
  padding: 16rpx 32rpx;
}

.title {
  @include text-style($font-size-xbase, #333, 600);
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

  .selected-list {
    display: flex;
    flex-wrap: wrap;
    gap: 12rpx;

    .user-tag {
      margin-top: 12rpx;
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
</style>
