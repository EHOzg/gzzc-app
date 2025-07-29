<template>
  <view class="page-container">
    <view class="status_bar"></view>

    <!-- 顶部栏 -->
    <view class="top">
      <view class="title">选择审批人</view>
    </view>

    <view class="search">
      <sar-input root-style="search-input" size="mini" placeholder="审批人姓名" clearable v-model="searchForm.userName" @clear="handleClear('userName')">
        <template #append>
          <!-- <zui-svg-icon icon="common-search" :height="10" :width="10" /> -->
        </template>
      </sar-input>
      <sar-input root-style="search-input" size="mini" placeholder="审批人警号" clearable v-model="searchForm.userNum" @clear="handleClear('userNum')">
        <template #append>
          <!-- <zui-svg-icon icon="common-search" :height="10" :width="10" /> -->
        </template>
      </sar-input>
      <sar-button type="default" root-class="btn" size="mini" @click="handelSearch" :loading="loadingBtn" :disabled="disabledBtn">查询</sar-button>
    </view>

    <view class="content">
      <view class="title">下一环节：分局审批</view>
      <!-- 审批人列表 -->
      <scroll-view scroll-y class="list-wrapper">
        <sar-list>
          <sar-list-item v-for="user in userList" :key="user.id" :title="`${user.userName} - ${user.organName}`" @click="toggleUser(user)">
            <template #icon>
              <zui-svg-icon :icon="isSelected(user.id) ? 'approval-user-light' : 'approval-user-dark'" :height="30" :width="30" />
            </template>

            <template #value>
              <sar-checkbox type="circle" :checked="isSelected(user.id)" />
            </template>
          </sar-list-item>
        </sar-list>
      </scroll-view>
    </view>

    <!-- 底部确认按钮 -->
    <view class="footer">
      <sar-button size="large" @click="confirmSelect">提交（{{ selectedUsers.length }}）</sar-button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { onLoad } from '@dcloudio/uni-app';
import { getUserList } from '@/api/common/index';
import { omitEmpty } from '@/utils/common';
import type { ApprovalUser, ApprovalUserListForm } from '@/api/common/type';
import eventBus from '@/utils/eventBus';
import { useApproverSelector } from '@/hooks/useApproverSelector';
import { deepClone } from 'sard-uniapp';

const { selectedUsers, toggleUser, isSelected, emitSelected } = useApproverSelector();

const loadingBtn = ref(false);
const disabledBtn = ref(false);

const userList = ref<ApprovalUser[]>([]);
const originalUserList = ref<ApprovalUser[]>([]);

const searchForm = ref<ApprovalUserListForm>({
  userName: '',
  userNum: ''
});

const confirmSelect = () => {
  emitSelected();
  uni.navigateBack();
};

const row_id = ref(0);

const approvalType = ref(0);

const selectedIds = ref<number[]>([]);

onLoad((options) => {
  row_id.value = +options?.row_id;
  approvalType.value = +options?.approvalType;
  if (options!.selected_ids) {
    const idArr = (options!.selected_ids as string).split(',').map((id) => +id);
    selectedIds.value = idArr;
  }
});

const handelSearch = () => {
  loadingBtn.value = true;
  disabledBtn.value = true;

  try {
    // 过滤用户列表
    userList.value = originalUserList.value.filter((user) => {
      const nameMatch = !searchForm.value.userName || user.userName.includes(searchForm.value.userName);
      const numMatch = !searchForm.value.userNum || (user.userNum && user.userNum.includes(searchForm.value.userNum));
      return nameMatch && numMatch;
    });
  } finally {
    loadingBtn.value = false;
    disabledBtn.value = false;
  }
};

const handleClear = (field: 'userName' | 'userNum') => {
  searchForm.value[field] = '';
  userList.value = deepClone(originalUserList.value);
};

onMounted(async () => {
  const res = await getUserList({ approvalId: row_id.value, approvalType: approvalType.value, type: 2 });

  userList.value = res;
  originalUserList.value = deepClone(res);

  selectedUsers.value = userList.value.filter((user) => selectedIds.value.includes(user.id));
});
</script>

<style scoped lang="scss">
.page-container {
  @include flex(column);

  height: 100vh;

  .top {
    height: 100rpx;
    @include flex(row, center, center);
    @include text-style($font-size-lg, #1f2024, 700);
  }

  .search {
    @include flex(row);
    padding: 0 32rpx;

    :deep(.sar-input) {
      height: 60rpx;
      width: calc(100vw / 2.8);
      margin-right: 28rpx;
      font-size: $font-size-sm;
    }
  }

  .content {
    // flex: 1;
    display: flex;
    flex-direction: column;
    padding: 16rpx 25rpx;
    height: calc(100% - var(--status-bar-height) - 100rpx - 60rpx - 100rpx);
    overflow: hidden;

    .title {
      @include text-style($font-size-lg, #1d2129, 600);
      margin-bottom: 20rpx;
      flex-shrink: 0;
    }

    .list-wrapper {
      // flex: 1;

      overflow: hidden;
    }
  }

  .footer {
    padding: 20rpx;
    background-color: #fff;
    border-top: 1px solid #eee;
  }

  :deep(.sar-list-item__title) {
    font-size: $font-size-lg;
  }
}
</style>
