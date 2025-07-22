<!-- 审批详情 -->
<template>
  <view v-if="!pageloading" class="page-container">
    <view class="status_bar"></view>
    <view class="top">
      <view class="title">审批详情</view>
    </view>

    <!-- tabs -->
    <sar-tabs v-model:current="current" :list="tabList" scrollable @change="onTabChange" />

    <!-- 内容区域 -->
    <scroll-view class="content" scroll-y :scroll-into-view="scrollTarget" scroll-with-animation style="flex: 1" @scroll="onScroll">
      <view v-for="(section, index) in sectionMap" :key="index" :id="`section-${index}`" class="section">
        <view class="section-title">{{ section.title }}</view>

        <!-- 自动渲染字段项 -->
        <view v-if="section.fields">
          <LabelValueItem v-for="field in section.fields" :key="field.key" :label="field.label">
            <!-- 根据类型自动渲染值 -->
            <template v-if="field.type === 'fileList'">
              <view v-for="file in get(details_data, field.key, [])" :key="file.fileUrl">
                <text class="link" @click="previewImage(file.fileUrl)">{{ file.fileName }}</text>
              </view>
            </template>

            <template v-else>
              {{ renderFieldValue(field) }}
            </template>
          </LabelValueItem>
        </view>

        <!-- 自定义渲染 -->
        <view v-else-if="section.render">
          <component :is="section.render(details_data)" />
        </view>

        <template v-else-if="section.title === '手续文书'">
          <view class="doc-section">
            <LabelValueItem v-for="(fileList, key) in details_data?.fileInfo" :key="key" :label="docLabelMap[key] || key">
              <view v-if="fileList.length" class="image-group">
                <template v-for="(file, _i) in fileList" :key="_i">
                  <template v-if="!file.fileName.includes('通知书')">
                    <image
                      :src="file.fileUrl"
                      mode="aspectFill"
                      class="section-img"
                      @click="
                        previewImage(
                          file.fileUrl,
                          fileList.map((f) => f.fileUrl)
                        )
                      "
                    />
                  </template>
                  <template v-else>
                    <view class="doc-section-fix">
                      {{ details_data.noticePre }}【{{ details_data.noticeMain }}】{{ details_data.noticeNo }}号
                      <image
                        :src="file.fileUrl"
                        mode="aspectFill"
                        class="section-img"
                        @click="
                          previewImage(
                            file.fileUrl,
                            fileList.map((f) => f.fileUrl)
                          )
                        "
                      />
                    </view>
                  </template>
                </template>
              </view>
              <view v-else>无</view>
            </LabelValueItem>
          </view>
        </template>

        <template v-else-if="section.title === '警官证'">
          <view v-for="(item, idx) in details_data?.policeInfo" :key="idx" class="repeated-info" :class="{ 'with-border': idx !== details_data.policeInfo.length - 1 }">
            <LabelValueItem label="民警姓名">{{ display(item.policeName) }}</LabelValueItem>

            <LabelValueItem label="警官证照片">
              <view class="image-group">
                <image v-if="item.policeCardFront" :src="item.policeCardFront" mode="aspectFill" class="section-img" @click="previewImage(item.policeCardFront)" />
                <image v-if="item.policeCardBack" :src="item.policeCardBack" mode="aspectFill" class="section-img" @click="previewImage(item.policeCardBack)" />
              </view>
            </LabelValueItem>

            <LabelValueItem label="民警警号">{{ display(item.policeNum) }}</LabelValueItem>
            <LabelValueItem label="民警电话">{{ display(item.policePhone) }}</LabelValueItem>
          </view>
        </template>

        <template v-else-if="section.title === '查询对象'">
          <view
            v-for="(item, idx) in details_data?.biaoJiuFormData.biaoJIuTargetObject"
            :key="idx"
            class="repeated-info"
            :class="{ 'with-border': idx !== details_data.biaoJiuFormData.biaoJIuTargetObject.length - 1 }"
          >
            <LabelValueItem label="姓名">{{ display(item.name) }}</LabelValueItem>
            <LabelValueItem label="身份证">{{ display(item.sfz) }}</LabelValueItem>
            <LabelValueItem label="手机号">{{ display(item.phone) }}</LabelValueItem>
            <LabelValueItem label="是否特殊身份">{{ mapEnumValue(specialIdentityMap, item.special) }}</LabelValueItem>
          </view>
        </template>

        <template v-else-if="section.title === '签字附件'">
          <view class="doc-section">
            <LabelValueItem label="签字附件">
              <view v-if="details_data?.biaoJiuFormData.signFile?.length">
                <view class="image-group">
                  <template v-for="(file, inx) in details_data.biaoJiuFormData.signFile" :key="inx">
                    <!-- 图片预览 -->
                    <image
                      v-if="isImageFile(file.fileUrl)"
                      :src="file.fileUrl"
                      mode="aspectFill"
                      class="section-img"
                      @click="
                        previewImage(
                          file.fileUrl,
                          details_data.biaoJiuFormData.signFile.filter((f) => isImageFile(f.fileUrl)).map((f) => f.fileUrl)
                        )
                      "
                    />

                    <!-- 文件展示 -->
                    <view v-else class="file-item">
                      <text class="file-name">{{ file.fileName }}</text>
                      <text class="file-link" @click="openFile(file.fileUrl)">查看</text>
                    </view>
                  </template>
                </view>
              </view>
              <view v-else>无</view>
            </LabelValueItem>
          </view>
        </template>

        <template v-else-if="section.title === '佐证材料'">
          <view class="doc-section">
            <LabelValueItem label="材料附件">
              <view v-if="details_data?.biaoJiuFormData.certifyFile?.length">
                <view class="image-group">
                  <template v-for="(file, inx) in details_data.biaoJiuFormData.certifyFile" :key="inx">
                    <!-- 图片预览 -->
                    <image
                      v-if="isImageFile(file.fileUrl)"
                      :src="file.fileUrl"
                      mode="aspectFill"
                      class="section-img"
                      @click="
                        previewImage(
                          file.fileUrl,
                          details_data.biaoJiuFormData.certifyFile.filter((f) => isImageFile(f.fileUrl)).map((f) => f.fileUrl)
                        )
                      "
                    />

                    <!-- 文件展示 -->
                    <view v-else class="file-item">
                      <text class="file-name">{{ file.fileName }}</text>
                      <text class="file-link" @click="openFile(file.fileUrl)">查看</text>
                    </view>
                  </template>
                </view>
              </view>
              <view v-else>无</view>
            </LabelValueItem>
          </view>
        </template>
      </view>
    </scroll-view>

    <template v-if="!target">
      <ApprovalFeedback ref="feedbackRef" @submit="handleSubmit" :row_id="row_id" :show_approval_user="show_approval_user" :approvalType="approvalType" />
      <view class="footer-wrap">
        <view class="btn-row">
          <sar-button type="primary" @click="handleCancel">取消</sar-button>
          <sar-button @click="submitFeedback" :loading="loading" :disabled="disabled">提交</sar-button>
        </view>
      </view>
    </template>
  </view>

  <sar-toast-agent />

  <view v-if="pageloading" class="page-loading">
    <sar-loading color="var(--sar-primary)" text-color="var(--sar-primary)" text="加载中" />
  </view>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { onLoad, onUnload } from '@dcloudio/uni-app';
import { tabList_513, tabList_9, sectionFieldMap_513, sectionFieldMap_9, docLabelMap, specialIdentityMap } from '@/constants/approval/index';
import { cloneDeep, get } from 'lodash';
import { display, previewImage, mapEnumValue, isImageFile, openFile } from '@/utils/common';
import { useScrollTabs } from '@/hooks/useScrollTabs';
import { getApprovalDetail, getApproval } from '@/api/approval/index';
import { toast } from 'sard-uniapp';
import LabelValueItem from '@/components/LabelValueItem/index.vue';
import SectionBlock from '@/components/SectionBlock/index.vue';
import ApprovalFeedback from '@/components/ApprovalFeedback/index.vue';

import type { DetailVO } from '@/api/approval/type';
import type { ApprovalUser } from '@/api/common/type';

// import { getCaseCategoryData } from '@/api/common/index'; (已废弃)
// import type { SearchCate } from '@/api/common/type'; (已废弃)

import eventBus from '@/utils/eventBus';

// 防止vur的警告 无实际作用
const props = defineProps({
  target: [String, Number],
  id: [String, Number],
  category: [String, Number],
  dz_record_id: [String, Number],
  dz_list_ids: String,
  show_approval_user: [String, Boolean],
  approvalType: String
});

const pageloading = ref(true);

const loading = ref(false);

const disabled = ref(false);

const feedbackRef = ref();

const row_id = ref(0);

// const is_multi_approval = ref(0);

const show_approval_user = ref(false);

const approvalType = ref(0);

const target = ref(0);

const panelHeight = ref(120);

const scrollTarget = ref('');

const details_data = ref<DetailVO>();

// const caseCategoryList = ref<SearchCate[]>([]);  (已废弃)

const channelImpl = computed(() => get(details_data.value, 'channelImpl', ''));

const isBiaojiu = computed(() => channelImpl.value === 'dz_channel_gzsj_biaojiu');

const sectionMap = computed(() => (isBiaojiu.value ? sectionFieldMap_9 : sectionFieldMap_513));

const tabList = computed(() => {
  return isBiaojiu.value ? tabList_513 : tabList_9;
});

const selectedUsers = ref<ApprovalUser[]>([]);

const { onScroll, current } = useScrollTabs(tabList.value);

const onTabChange = (index: number) => {
  scrollTarget.value = `section-${index}`;
};

const handleCancel = () => {
  uni.navigateBack();
};

const handleSubmit = (data: { status: boolean; approvers: number[]; reason: string }) => {
  loading.value = true;
  disabled.value = true;
  const param = {
    approval: data.status,
    approver: data.approvers,
    id: row_id.value,
    reason: data.reason
  };
  getApproval(param)
    .then(() => {
      toast.success('操作成功');
      uni.redirectTo({
        url: '/pages/approval/index'
      });
    })
    .finally(() => {
      loading.value = false;
      disabled.value = false;
    });
};

const submitFeedback = () => {
  feedbackRef.value?.submit();

  // 可以调用子组件方法，或使用事件提交反馈数据
  // console.log('');
};

const onApproverSelect = (selectedUsers: ApprovalUser[]) => {
  console.log('收到审批人ID:', selectedUsers);
};

// (已废弃)
// const findCategoryNameById = (list: SearchCate[], id: number | string): string | undefined => {
//   for (const item of list) {
//     if (item.id === Number(id)) return item.name;
//     if (item.children?.length) {
//       const name = findCategoryNameById(item.children, id);
//       if (name) return name;
//     }
//   }
// };

// (已废弃)
// const getCaseCategoryName = (id: number | string | undefined): string => {
//   if (!id) return '无';
//   return findCategoryNameById(caseCategoryList.value, id) || '未知类别';
// };

const renderFieldValue = (field: any): string => {
  // 自定义渲染优先
  if (field.render) return display(field.render(details_data.value));

  // 特殊 key 处理 (已废弃)
  // if (field.key === 'biaoJiuFormData.caseCategory') {
  //   return display(getCaseCategoryName(get(details_data.value, field.key)));
  // }

  // 默认处理
  return display(get(details_data.value, field.key));
};

onLoad(async (options) => {
  // (已废弃)
  // const list = await getCaseCategoryData();
  // caseCategoryList.value = list;
  approvalType.value = +options!.approvalType;
  row_id.value = +options!.id;
  show_approval_user.value = options!.show_approval_user === 'true';
  target.value = +options!.target;
  const res = await getApprovalDetail({ category: +options!.category, id: +options!.dz_record_id, dz_list_ids: options!.dz_list_ids });
  details_data.value = res;
  pageloading.value = false;
  //审批人选择
  eventBus.on('approval:select-approvers', onApproverSelect);
});

onUnload(() => {
  eventBus.off('approval:select-approvers', onApproverSelect);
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

  .content {
    overflow: hidden;
  }

  .section {
    margin-top: 32rpx;
    padding: 16rpx 32rpx;
    border-bottom: 1px solid #f6f6f6;
  }

  .section-title {
    @include text-style($font-size-base, #1d2129, 500);
    margin-bottom: 10rpx;
  }

  .doc-section-fix {
    @include flex(column, start, end);
    text-align: start;
  }

  .image-group {
    display: flex;
    flex-wrap: wrap;
    gap: 16rpx;
    margin-top: 8rpx;
  }

  .section-img {
    width: 100rpx;
    height: 120rpx;
    border-radius: 8rpx;
    background-color: #f2f2f2;
    object-fit: cover;
  }

  .repeated-info {
    padding-bottom: 24rpx;

    &.with-border {
      border-bottom: 1px solid #f6f6f6;
      margin-bottom: 24rpx;
    }
  }

  .file-item {
    display: flex;
    align-items: center;
    margin-top: 12rpx;

    .file-name {
      max-width: 400rpx;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .file-link {
      color: #006ffd;
      margin-left: 16rpx;
      font-size: 28rpx;
    }
  }

  .footer-wrap {
    position: relative;
    padding-bottom: env(safe-area-inset-bottom);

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

    :deep(.feedback-panel) {
      position: absolute;
      bottom: 100rpx;
      width: 100%;
      z-index: 10;
    }
  }

  :deep(.sar-tabs__tab_current) {
    color: #006ffd;
  }
}

.page-loading {
  height: 100vh;
  @include flex(row, center, center);
}
</style>
