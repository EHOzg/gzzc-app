<!-- 审批中心 -->
<template>
  <view class="page-container">
    <view class="status_bar"></view>
    <view class="top">
      <view class="title">审批中心</view>
    </view>

    <sar-tabs v-model:current="current" @change="handelTabChange">
      <sar-tab v-for="tab in initTabList" :key="tab.name" :name="tab.name" :title="`${tab.label}(${tab.count})`" />
    </sar-tabs>

    <view class="search">
      <sar-button v-for="btn in searchButtonsList" :key="btn.label" root-class="btn" inline type="mild" size="mini"
        color="#1F2024" @click="handelClick(btn.icon)">
        <template #default>
          <zui-svg-icon :icon="btn.icon" :height="10" :width="10" />
          <text class="btn-text">{{ btn.label }}</text>
          <!-- <zui-svg-icon v-if="btn.suffixIcon" :icon="btn.suffixIcon" :height="10" :width="10" /> -->
        </template>
      </sar-button>

      <sar-input root-style="search-input" size="mini" placeholder="请输入提交人" clearable v-model="filterPramas.submitter"
        @input="search">
        <template #append>
          <zui-svg-icon icon="common-search" :height="17" :width="17" @click="search" />
        </template>
      </sar-input>
    </view>

    <view class="tab-content">
      <swiper class="swiper-warp" :current="current" @change="swiperChange">
        <swiper-item v-for="(tab, index) in initTabList" :key="index">
          <component :is="tabComponentMap[tab.name]" ref="tabContent" />
        </swiper-item>
      </swiper>
      <!-- <component :is="tabComponentMap[current]" ref="tabContent" /> -->
    </view>

    <TimeRangePickerPopup v-model:visible="timeVisible" @confirm="timeOnConfirm" @reset="resetTime" />

    <sar-picker-popout v-model="typeValue" v-model:visible="typeVisible" title="请选择" :columns="typeColumns" show-cancel
      cancel-text="重置" @confirm="typeConfirm" @change="onTypeChange" @cancel="resetTypeValue" />
  </view>
</template>

<script setup lang="ts">
  import { onMounted, ref, Ref, watch } from 'vue';
  import { storeToRefs } from 'pinia';
  import { getApprovalType } from '@/api/approval/index';
  import PendingTab from './components/PendingTab/index.vue';
  import ApprovedTab from './components/ApprovedTab/index.vue';
  import SubmittedTab from './components/SubmittedTab/index.vue';
  import TimeRangePickerPopup from '@/components/TimeRangePickerPopup/index.vue';
  import { useApprovalStore } from '@/stores/approval';
  import { tabList, searchButtons } from '@/constants/approval/index';

  import type { param, approvalType } from '@/api/approval/type';
  import { cloneDeep } from 'lodash';

  type search_param = Omit<param, 'page' | 'page_size'>;

  const tabContent = ref();

  const approvalStore = useApprovalStore();

  const { extra } = storeToRefs(approvalStore);

  const current = ref('0');

  const typeValue = ref('');

  const originalTypeColumns = ref<approvalType[]>([]);

  const typeColumns = ref<string[]>([]);

  const timeVisible = ref(false);

  const typeVisible = ref(false);

  const initTabList = ref(tabList);

  const searchButtonsList = ref(searchButtons);

  const swiperChange = (e : any) => {
    const currentIndex = e.detail.current;
    current.value = initTabList.value[currentIndex].name;
    resetFilters();
  };

  const resetFilters = () => {
    filterPramas.value = {
      end_time: '',
      start_time: '',
      approval_status: current.value,
      approval_type: '',
      submitter: ''
    };

    // 重置
    const target_calendar = searchButtonsList.value.find((item) => item.icon === 'approval-calendar');
    if (target_calendar) {
      target_calendar.label = '日期';
    }

    const target_type = searchButtonsList.value.find((item) => item.icon === 'approval-type');
    if (target_type) {
      typeValue.value = '';
      target_type.label = '类型';
    }
  };

  const handelTabChange = (value : string) => {
    // filterPramas.value = {
    //   end_time: '',
    //   start_time: '',
    //   approval_status: value,
    //   approval_type: '',
    //   submitter: ''
    // };

    // // 重置
    // const target_calendar = searchButtonsList.value.find((item) => item.icon === 'approval-calendar');
    // if (target_calendar) {
    //   target_calendar.label = '日期';
    // }

    // const target_type = searchButtonsList.value.find((item) => item.icon === 'approval-type');
    // if (target_type) {
    //   typeValue.value = '';
    //   target_type.label = '类型';
    // }
    resetFilters()
  };

  const resetTime = () => {
    filterPramas.value.start_time = '';
    filterPramas.value.end_time = '';
    const target_calendar = searchButtonsList.value.find((item) => item.icon === 'approval-calendar');
    if (target_calendar) {
      target_calendar.label = '日期';
    }
    search();
  };

  const resetTypeValue = () => {
    filterPramas.value.approval_type = undefined;
    const target_type = searchButtonsList.value.find((item) => item.icon === 'approval-type');
    if (target_type) {
      target_type.label = '类型';
    }
    search();
  };

  const filterPramas = ref<search_param>({
    end_time: '',
    start_time: '',
    approval_status: '0',
    approval_type: '',
    submitter: ''
  });

  const tabComponentMap : Record<string, any> = {
    '0': PendingTab,
    '1': ApprovedTab,
    '2': SubmittedTab
  };

  const handelClick = (icon : string) => {
    switch (icon) {
      case 'approval-calendar':
        timeVisible.value = true;
        break;
      case 'approval-type':
        typeVisible.value = true;
        break;
      default:
        console.warn('未处理的点击标签');
    }
  };

  const timeOnConfirm = (range : [string, string]) => {
    filterPramas.value.start_time = range[0];
    filterPramas.value.end_time = range[1];
    const target = searchButtonsList.value.find((item) => item.icon === 'approval-calendar');
    if (target) {
      target.label = '已选择';
    }
    search();
  };

  const typeConfirm = () => {
    search();
  };

  const onTypeChange = (value : string) => {
    const target = searchButtonsList.value.find((item) => item.icon === 'approval-type');
    if (target) {
      target.label = value.length > 4 ? value.slice(0, 4) + '...' : value;
    }
    const type = originalTypeColumns.value.find((itm) => itm.value === value);
    filterPramas.value.approval_type = type!.code;
  };

  const search = () => {
    const param = cloneDeep(filterPramas.value);
    if (!param.approval_type) delete param.approval_type;
    if (!param.end_time) delete param.end_time;
    if (!param.start_time) delete param.start_time;
    if (!param.submitter) delete param.submitter;
    tabContent.value.setParams({ ...param });
  };

  watch(
    extra,
    (val) => {
      if (!val) return;
      initTabList.value = [
        { name: '0', label: '待审批', count: val.pending_approval ?? 0 },
        { name: '1', label: '已审批', count: val.approved ?? 0 },
        { name: '2', label: '我提交的', count: val.my_submit ?? 0 }
      ];
    },
    { immediate: true }
  );

  onMounted(async () => {
    const res = await getApprovalType({ type: 'approval_type' });
    originalTypeColumns.value = res;
    typeColumns.value = res.map((item) => item.value);
  });
</script>

<style lang="scss" scoped>
  .page-container {
    @include flex(column);
    height: 100vh;

    .top {
      height: 50rpx;
      @include flex(row, center, center);
      @include text-style($font-size-base, #1f2024, 700);
    }

    .search {
      @include flex(row);
      gap: 12rpx;
      padding: 16rpx 32rpx;

      .btn {
        height: 60rpx;
        width: 300rpx;
        margin-right: 12rpx;
      }

      .btn-text {
        @include text-style($font-size-xs);
        // margin-right: 15rpx;
        // margin-left: 5rpx;
      }

      .search-input {
        @include text-style($font-size-xxs);
      }

      :deep(.sar-input) {
        height: 60rpx;
        @include text-style($font-size-xxs);
      }
    }

    .tab-content {
      height: calc(100% - var(--status-bar-height) - 50rpx - 42px - 45px);

      .swiper-warp {
        height: 100%;
      }
    }

    :deep(.sar-tabs__tab_current) {
      color: #006ffd;
    }
  }
</style>
