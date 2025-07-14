<template>
  <sar-popout title="选择时间范围" v-model:visible="visible" @confirm="handleConfirm" @cancel="handleCancel" show-cancel cancel-text="重置" :show-close="false">
    <view class="popup-content">
      <sar-datetime-range-picker v-model="range" :tabs="['开始日期', '结束日期']" type="yMd" />
    </view>
  </sar-popout>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';

const props = defineProps<{
  visible: boolean;
}>();
const emit = defineEmits(['update:visible', 'confirm', 'reset']);

// 内部可编辑时间范围
const range = ref<[string, string]>(['', '']);

// 双向绑定 visible
const visible = ref(props.visible);
watch(
  () => props.visible,
  (val) => (visible.value = val)
);
watch(visible, (val) => emit('update:visible', val));

// 确认时向外抛出事件
const handleConfirm = () => {
  emit('confirm', range.value);
  visible.value = false;
};
const handleCancel = () => {
  console.log('点击重置');
  emit('reset');
};
</script>

<style scoped lang="scss">
.popup-content {
  padding: 0 32rpx;
}

.footer {
  margin-top: 24rpx;
  display: flex;
  justify-content: center;
}
</style>
