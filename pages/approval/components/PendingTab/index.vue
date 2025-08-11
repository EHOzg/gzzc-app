<template>
  <view class="container">
    <view class="top">
      <view class="left">
        <view>
          待审批
          <view class="number">
            <sar-count-to :value="total" />
          </view>
          条
        </view>
        <view class="select-all" @click="handleToggleAll">
          {{ isAllSelected ? '取消全选' : '全选' }}
        </view>
      </view>

      <view class="right">
        <zui-svg-icon icon="approval-user-book" :height="12" :width="12" />
        <text @click="batchApproval">批量审批</text>
      </view>
    </view>
    <view class="content">
      <ScrollList :loading="loading" :initial-loading="initialLoading" :load-more-status="loadMoreStatus" :done-text="doneText" @refresh="onRefresh" @load-more="onLoadMore">
        <template #default>
          <view class="list">
            <ApprovalCard v-for="item in list" :key="item.id" :title="item.approval_type">
              <template #checkbox>
                <sar-checkbox size="12px" :checked="isChecked(item)" @update:checked="(val:any) => toggleItem(item, val)" />
              </template>

              <!-- 左上 标题 -->
              <template #title>
                <text class="title">{{ item.approval_type }}</text>
                <!-- <text class="sub-title" style="font-size: 10px">{{ item.offer_reason }}</text> -->
              </template>

              <!-- 右上按钮 -->
              <template #headerRight>
                <sar-button type="default" root-class="slot-btn" size="mini" @click="toDetail(item)">审批</sar-button>
              </template>

              <template #default>
                <ApprovalContent :content="item.approval_content" />
              </template>

              <!-- 状态信息 -->
              <template #status>
                <StatusBlock :statusList="item.approval_info" />
              </template>

              <!-- 底部 footer -->
              <template #footer>
                <CardFooterInfo
                  :info="{
                    created_at: item.created_at,
                    approval_level: item.approval_level,
                    creator_name: item.creator_name,
                    creator_organ_name: item.creator_organ_name
                  }"
                />
              </template>
            </ApprovalCard>
          </view>
        </template>
      </ScrollList>
    </view>
  </view>

  <!-- 调证审批 -->
  <sar-popout v-model:visible="popoutVisible" :show-footer="false" :show-close="false" :overlay-closable="false" @close="handleCancel">
    <ApprovalFeedback ref="feedbackRef" :row_id="row_id" :row_ids="row_ids" :show_approval_user="show_approval_user" :approvalType="approvalType" @submit="handleSubmit" />
    <view class="btn-row">
      <sar-button type="primary" @click="handleCancel">取消</sar-button>
      <sar-button @click="submitFeedback" :loading="loadingbtn" :disabled="disabledbtn">提交</sar-button>
    </view>
  </sar-popout>

  <!-- 非调证 -->
  <ApprovalPopups ref="ApprovalPopupsRef" @refresh="onRefresh" :type="approvalType" :row_id="row_id" :row_ids="row_ids" :row_dz_record_id="row_dz_record_id" />

  <sar-toast-agent />
</template>

<script lang="ts" setup>
import { ref, onMounted, computed } from 'vue';
import { toast } from 'sard-uniapp';
import { usePaginatedList } from '@/hooks/usePaginatedList';
import { useCheckboxList } from '@/hooks/useCheckboxList';
import { approvalListAdapter } from '@/api/approval/adapters';
import { getApproval } from '@/api/approval/index';
import { useApprovalStore } from '@/stores/approval';
import type { Item, _data } from '@/api/approval/type';
import ScrollList from '@/components/ScrollList/index.vue';
import ApprovalCard from '@/components/ApprovalCard/index.vue';
import ApprovalContent from '@/components/ApprovalContent/index.vue';
import StatusBlock from '@/components/StatusBlock/index.vue';
import CardFooterInfo from '@/components/CardFooterInfo/index.vue';
import ApprovalFeedback from '@/components/ApprovalFeedback/index.vue';
import ApprovalPopups from '@/components/ApprovalPopups/index.vue';

const { list, total, loading, initialLoading, extra, loadMoreStatus, refresh, loadMore, setParams } = usePaginatedList<Item, _data, Omit<_data, 'list' | 'total_rows'>>(
  approvalListAdapter.api,
  approvalListAdapter
);

const { isChecked, toggleItem, toggleAll, isAllSelected, checkedKeys, checkedList, clear, reverse } = useCheckboxList(list, (item) => item.id);

const panelHeight = ref(400);

const popoutVisible = ref(false);

const feedbackRef = ref();

const ApprovalPopupsRef = ref();

const row_id = ref(0);

const row_ids = ref<number[]>([]);

// 用于非调证类型的详情
const row_dz_record_id = ref(0);

const show_approval_user = ref(false);

const approvalType = ref(0);

const loadingbtn = ref(false);

const disabledbtn = ref(false);

const approvalStore = useApprovalStore();

const approvalTypeValuesForDetail = computed(() => {
  return approvalStore.approvalTypes.filter((item) => item?.value?.includes('调证')).map((item) => item);
});

const doneText = ref('');

const clearSelection = () => {
  toggleAll(false);
};

const handleToggleAll = () => {
  if (isAllSelected.value) {
    clearSelection();
  } else {
    toggleAll(true);
  }
};

const reverseSelection = () => {
  list.value.forEach((item) => {
    const isSelected = isChecked(item);
    toggleItem(item, !isSelected);
  });
};

const onLoadMore = () => {
  loadMore();
};

const onRefresh = async () => {
  try {
    await refresh();
    doneText.value = '刷新成功';
  } catch (e) {
    doneText.value = '刷新失败';
  }
};

const toDetail = (item: Item) => {
  const { id, dz_record_id, dz_list_ids, show_approval_user, approval_type_code } = item;

  row_dz_record_id.value = dz_record_id;

  approvalType.value = approval_type_code;

  const isEvidenceRequest = approvalTypeValuesForDetail.value.some((item) => item.code === approval_type_code.toString());

  if (!isEvidenceRequest) {
    row_id.value = id;
    ApprovalPopupsRef.value.open();
    return;
  }

  uni.navigateTo({
    url: `/pages/approval/details?target=${0}&id=${id}&dz_record_id=${dz_record_id}&dz_list_ids=${dz_list_ids}&show_approval_user=${show_approval_user}&approvalType=${approval_type_code}`
  });
};

const batchApproval = () => {
  if (checkedList.value.length <= 1) {
    toast('请选择多个申请');
    return;
  }

  // 检查所有选中的项的 approval_type_code 是否相同
  const firstApprovalTypeCode = checkedList.value[0]?.approval_type_code;
  const hasDifferentApprovalTypes = checkedList.value.some((item) => item.approval_type_code !== firstApprovalTypeCode);

  if (hasDifferentApprovalTypes) {
    toast('审批类型不一致，无法批量审批');
    return;
  }

  approvalType.value = firstApprovalTypeCode;

  row_ids.value = checkedList.value.map((item) => item.id);

  const firstWithApprovalUser = checkedList.value.find((item) => item.show_approval_user === true);

  show_approval_user.value = !!firstWithApprovalUser;

  const approvalUserId = firstWithApprovalUser?.id ?? null;

  row_id.value = approvalUserId!;

  // 非调证请求
  const isEvidenceRequest = approvalTypeValuesForDetail.value.some((item) => item.code === firstApprovalTypeCode.toString());

  if (!isEvidenceRequest) {
    row_ids.value = checkedList.value.map((item) => item.id);
    console.log('rows', row_ids.value);
    ApprovalPopupsRef.value.open();
    return;
  }

  // 调证请求;
  popoutVisible.value = true;
};

const handleSubmit = (data: { status: boolean; approvers: number[]; reason: string }) => {
  const param = {
    approval: data.status,
    approver: data.approvers,
    idList: row_ids.value,
    reason: data.reason
  };
  getApproval(param)
    .then(() => {
      popoutVisible.value = false;
      refresh();
    })
    .finally(() => {
      disabledbtn.value = false;
      disabledbtn.value = false;
    });
};

const handleCancel = () => {
  feedbackRef.value.resetForm();

  popoutVisible.value = false;
};

const submitFeedback = () => {
  feedbackRef.value?.submit();
};

onMounted(async () => {
  setParams({ approval_status: '0' });
  setTimeout(() => {
    if (extra.value) {
      approvalStore.setExtra(extra.value);
    }
  }, 1000);
});

defineExpose({ setParams });
</script>

<style lang="scss" scoped>
.container {
  height: 100%;
  display: flex;
  flex-direction: column;

  .top {
    @include flex(row, space-between, center);
    @include text-style($font-size-lg, #333);
    padding: 16rpx 32rpx;
    background-color: #f3f5f7;
    height: 45rpx;

    .left {
      @include flex(row, space-between, center);

      gap: 10rpx;

      view:first-child {
        @include flex(row, space-between, center);
      }

      .number {
        color: #165dff;
        font-weight: bold;
      }

      .select-all {
        color: #165dff;
      }

      .uncheck {
        color: #909090;
      }
    }

    .right {
      @include flex(row, space-between, center);
      @include text-style($font-size-xbase, #165dff);
    }
  }

  .content {
    flex: 1;
    overflow: hidden;
    padding: 16px;

    .list {
      .title {
        @include text-style($font-size-xl, #333, 600);
      }
    }
  }

  .slot-btn {
    height: 40rpx;
    border-radius: 20rpx;
  }
}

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
