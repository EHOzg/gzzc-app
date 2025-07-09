<template>
  <view class="container">
    <view class="top">
      <view class="left">
        <view>
          已查询
          <view class="number">
            <sar-count-to :value="extra?.approved" />
          </view>
          条
        </view>
      </view>
    </view>
    <view class="content">
      <ScrollList :loading="loading" :initial-loading="initialLoading" :load-more-status="loadMoreStatus" :done-text="doneText" @refresh="onRefresh" @load-more="onLoadMore">
        <template #default>
          <view class="list">
            <ApprovalCard v-for="item in list" :key="item.id" :title="item.approval_type" :statusVisible="!!item.is_multi_approval">
              <!-- 左上 标题 -->
              <template #title>
                <text class="title">{{ item.approval_type }}</text>
              </template>

              <!-- 右上按钮 -->
              <template #headerRight>
                <sar-button type="primary" root-class="btn" size="mini" @click="toDetail(item.id, item.category, item.dz_record_id, item.dz_list_ids)">查看</sar-button>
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
                    multi_approval_status: item.multi_approval_status,
                    creator_name: item.creator_name
                  }"
                />
              </template>
            </ApprovalCard>
          </view>
        </template>
      </ScrollList>
    </view>
  </view>
</template>

<script lang="ts" setup>
import { ref, onMounted } from 'vue';
import { usePaginatedList } from '@/hooks/usePaginatedList';
import { useCheckboxList } from '@/hooks/useCheckboxList';
import type { Item, _data } from '@/api/approval/type';
import { approvalListAdapter } from '@/api/approval/adapters';
import ScrollList from '@/components/ScrollList/index.vue';
import ApprovalCard from '@/components/ApprovalCard/index.vue';
import ApprovalContent from '@/components/ApprovalContent/index.vue';
import StatusBlock from '@/components/StatusBlock/index.vue';
import CardFooterInfo from '@/components/CardFooterInfo/index.vue';

const { list, loading, initialLoading, extra, loadMoreStatus, refresh, loadMore, setParams } = usePaginatedList<Item, _data, Omit<_data, 'list' | 'total_rows'>>(
  approvalListAdapter.api,
  approvalListAdapter
);

const { isChecked, toggleItem, toggleAll, isAllSelected, checkedList, clear, reverse } = useCheckboxList(list, (item) => item.id);

// const checkedMap = computed(() => {
//   const map: Record<number, boolean> = {};
//   list.value.forEach((item) => {
//     map[item.id] = isChecked(item);
//   });
//   return map;
// });

// watch(list, () => {
//   // 初始化勾选状态
//   list.value.forEach((item) => {
//     if (!(item.id in checkedMap)) {
//       checkedMap[item.id] = false;
//     }
//   });
// });

// const updateChecked = (item: Item, val: boolean) => {
//   if (isChecked(item) !== val) {
//     toggleItem(item, val);
//   }
// };

const doneText = ref('');

const clearSelection = () => {
  toggleAll(false);
};

const handleToggleAll = () => {
  console.log('dianji');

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

const toDetail = (id: number, category: number, dz_record_id: number, dz_list_ids: string) => {
  uni.navigateTo({
    url: `/pages/approval/details?id=${id}&category=${category}&dz_record_id=${dz_record_id}&dz_list_ids=${dz_list_ids}`
  });
};

onMounted(async () => {
  setParams({ approval_status: '1' });

  console.log('extra', extra);
  // await refresh();
});
</script>

<style lang="scss" scoped>
.container {
  height: 100%;
  display: flex;
  flex-direction: column;

  .top {
    @include flex(row, space-between, center);
    padding: 16rpx 32rpx;
    background-color: #f3f5f7;
    height: 45rpx;

    .left {
      @include flex(row, space-between, center);
      @include text-style($font-size-sm, #333);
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
      @include text-style($font-size-sm, #165dff);
    }
  }

  .content {
    flex: 1;
    overflow: hidden;
    padding: 16px;

    .list {
    }
  }

  .btn {
    height: 40rpx;
    border-radius: 20rpx;
  }
}
</style>
