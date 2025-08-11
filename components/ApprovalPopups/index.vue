<!-- 非调证弹窗 -->
<template>
  <sar-popout v-model:visible="popoutVisible" :show-footer="false" :show-close="false" :overlay-closable="false" @close="handleCancel">
    <!-- 不同组件 -->
    <component :is="componentMap[type]" ref="componentRef" :row_id="row_id" :row_ids="row_ids" :row_dz_record_id="row_dz_record_id" />
    <!-- 底部按钮 -->
    <view class="btn-row">
      <sar-button type="primary" @click="handleCancel">取消</sar-button>
      <sar-button @click="submitFeedback" :loading="loadingbtn" :disabled="disabledbtn">提交</sar-button>
    </view>
  </sar-popout>
  <sar-toast-agent />
</template>

<script setup lang="ts">
import { ref, computed, defineAsyncComponent } from 'vue';
import { toast } from 'sard-uniapp';
import { getApproval } from '@/api/approval/index';
import ArchiveQuery from './ArchiveQuery/index.vue';
import Lead from './Lead/index.vue';
import Signature from './Signature/index.vue';
import Signing from './Signing/index.vue';

const props = defineProps({
  type: {
    type: Number,
    required: true
  },
  row_id: {
    type: Number,
    required: true
  },
  row_ids: {
    type: Array<Number>,
    required: true
  },
  row_dz_record_id: {
    type: Number,
    required: true
  }
});

const emit = defineEmits(['refresh']);

const popoutVisible = ref(false);

const componentRef = ref();

const componentMap: Record<number, any> = {
  106: ArchiveQuery,
  101: Lead,
  103: Signature,
  102: Signing
};

const loadingbtn = ref(false);
const disabledbtn = ref(false);

const open = () => {
  popoutVisible.value = true;
};

const handleCancel = () => {
  componentRef.value.resetForm();

  popoutVisible.value = false;
};

const submitFeedback = () => {
  loadingbtn.value = true;
  disabledbtn.value = true;
  const param = {
    approval: componentRef.value.form.status,
    id: props.row_id,
    reason: componentRef.value.form.reason
  };
  getApproval(param)
    .then((_res) => {
      emit('refresh');
      toast('操作成功');
    })
    .catch((_err) => {})
    .finally(() => {
      popoutVisible.value = false;
      loadingbtn.value = false;
      disabledbtn.value = false;
    });
};

defineExpose({ open });
</script>

<style lang="scss" scoped>
.btn-row {
  display: flex;
  padding: 20rpx 32rpx;
  background-color: #fff;
  border-top: 1px solid #eee;
  z-index: 1;

  .sar-button {
    flex: 1;
    margin: 0 8rpx;
  }
}

:deep(.sar-popout__header_loose) {
  height: 0px;
}
</style>
