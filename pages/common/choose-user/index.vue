<template>
  <view class="page-container">
    <view class="status_bar"></view>

    <!-- 顶部栏 -->
    <view class="top">
      <view class="title">选择审批人</view>
    </view>

    <view class="search">
      <sar-input root-style="search-input" size="mini" placeholder="请输入审批人姓名" clearable>
        <template #append>
          <zui-svg-icon icon="common-search" :height="30" :width="30" />
        </template>
      </sar-input>
      <sar-input root-style="search-input" size="mini" placeholder="请输入审批人警号" clearable>
        <template #append>
          <zui-svg-icon icon="common-search" :height="30" :width="30" />
        </template>
      </sar-input>
      <sar-button type="default" root-class="btn" size="mini">查询</sar-button>
    </view>

    <view class="content">
      <view class="title">下一环节：分局审批</view>
      <!-- 审批人列表 -->
      <scroll-view scroll-y class="list-wrapper">
        <sar-list>
          <sar-list-item v-for="user in userList" :key="user.id" :title="user.userName" @click="toggleUser(user.id)">
            <template #icon>
              <zui-svg-icon :icon="selectedIds.includes(user.id) ? 'approval-user-light' : 'approval-user-dark'" :height="30" :width="30" />
            </template>
            <template #value>
              <sar-checkbox type="circle" :checked="selectedIds.includes(user.id)" @change.stop="toggleUser(user.id)"></sar-checkbox>
            </template>
          </sar-list-item>
        </sar-list>
      </scroll-view>
    </view>

    <!-- 底部确认按钮 -->
    <view class="footer">
      <sar-button size="large" @click="confirmSelect">提交（{{ selectedIds.length }}）</sar-button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { onLoad } from '@dcloudio/uni-app';
import { getUserList } from '@/api/common/index';
import type { ApprovalUser } from '@/api/common/type';

const userList = ref<ApprovalUser[]>([]);

const selectedIds = ref<number[]>([]);

const toggleUser = (id: number) => {
  const index = selectedIds.value.indexOf(id);
  if (index > -1) {
    selectedIds.value.splice(index, 1);
  } else {
    selectedIds.value.push(id);
  }
};

const confirmSelect = () => {
  const pages = getCurrentPages();
  const prevPage = pages[pages.length - 2];

  if (prevPage) {
    (prevPage as any).onSelectApprovers?.(selectedIds.value);
  }

  uni.navigateBack();
};

const row_id = ref(0);

onLoad((options) => {
  console.log('options', options);
  row_id.value = +options.row_id;
});

onMounted(async () => {
  const res = await getUserList({ approvalId: row_id.value, type: 2 });

  const fakeList = Array.from({ length: 20 }, (_, i) => ({
    ...res[0], // 用第一个数据为模板克隆（或你可以创建空对象）
    id: Date.now() + i, // 确保 ID 唯一
    userId: 100000 + i,
    userName: `测试用户${i + 1}`,
    userNum: `J${10000 + i}`
  }));

  userList.value = [...res, ...fakeList];
  // userList.value = res;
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

    .common-search {
      flex: 1/5;
    }
  }

  .content {
    flex: 1;
    display: flex;
    flex-direction: column;
    padding: 16rpx 25rpx;

    .title {
      @include text-style($font-size-lg, #1d2129, 600);
      margin-bottom: 20rpx;
      flex-shrink: 0;
    }

    .list-wrapper {
      flex: 1;
      overflow: hidden;

      scroll-view {
        height: 100%;
        width: 100%;
      }
    }
  }

  .footer {
    padding: 20rpx;
    background-color: #fff;
    border-top: 1px solid #eee;
  }
}
</style>
