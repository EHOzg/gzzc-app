// 签章类型 审批弹窗
<template>
  <view class="feedback-panel">
    <view class="title">签章审批反馈</view>
    <sar-form ref="formRef" :model="form" :rules="rules" label-width="160rpx">
      <view class="panel-body">
        <!--  <sar-form-item label="姓名" name="userName">
          <sar-input v-model="form.userName" disabled />
        </sar-form-item> -->
        <!--   <sar-form-item label="警号" name="userNum">
          <sar-input v-model="form.userNum" disabled />
        </sar-form-item> -->
        <!-- <sar-form-item label="单位" name="organName">
          <sar-input v-model="form.organName" disabled />
        </sar-form-item> -->
        <sar-form-item label="提交人" name="creatorName">
          <sar-input v-model="form.creatorName" disabled />
        </sar-form-item>
        <sar-form-item label="提交时间" name="createdAt">
          <sar-input v-model="form.createdAt" disabled />
        </sar-form-item>
        <sar-form-item label="签名预览" name="qm">
          <image :src="form.gz" mode="aspectFill" class="section-img" @click="previewImage(form.qm)" />
        </sar-form-item>
        <sar-form-item label="审批状态">
          <view class="form-content">
            <SegmentedControl v-model="form.status" :options="statusOptions" maxWidth="300rpx" />
          </view>
        </sar-form-item>

        <sar-form-item label="原因" name="reason">
          <sar-input v-model="form.reason" type="textarea" placeholder="请输入" />
        </sar-form-item>
      </view>
    </sar-form>
  </view>
  <sar-toast-agent />
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue';
import { toast, type FormExpose, type FormRules } from 'sard-uniapp';
import SegmentedControl from '@/components/SegmentedControl/index.vue';
import { getApprovalSignatureAndSigningDetail } from '@/api/approval/index';
import type { ISignDetail } from '@/api/approval/type';
import { previewImage } from '@/utils/common';

interface ISignDetailExtended extends ISignDetail {
  status: boolean;
  reason: string;
}

const props = defineProps({
  // 审批
  row_id: { type: Number, default: 0 },
  // 批量 列表id集合
  row_ids: { type: Array<Number>, default: [] },
  // 审批类型
  approvalType: { type: Number, default: 0 },
  row_dz_record_id: { type: Number, default: 0 }
});

const formRef = ref<FormExpose>();
const form = reactive<ISignDetailExtended>({
  createdAt: '',
  creatorName: '',
  gz: '',
  organName: '',
  qm: '' as `data:image/${string};base64,${string}`,
  type: 0,
  userName: '',
  userNum: '',
  status: true,
  reason: ''
});

const statusOptions = [
  { label: '通过xx', value: true },
  { label: '不通过', value: false }
];

const rules: FormRules = {
  reason: [{ required: true, message: '请输入原因', trigger: 'blur' }]
};

const getDetail = async () => {
  getApprovalSignatureAndSigningDetail({ id: props.row_dz_record_id }).then((res) => {
    Object.assign(form, res, {
      status: true,
      reason: ''
    });
  });
};

const resetForm = () => {
  formRef.value?.reset();
};

defineExpose({ resetForm, form });

onMounted(async () => {
  await getDetail();
});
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

  .section-img {
    width: 100rpx;
    height: 100rpx;
  }
}
</style>
