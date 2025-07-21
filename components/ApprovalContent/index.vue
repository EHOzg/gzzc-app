<template>
  <view class="approval-content">
    <!-- 非结构化内容，直接显示 -->
    <view v-if="!isStructured" class="raw-content">
      {{ rawText }}
    </view>

    <!-- 结构化内容，按字段显示 -->
    <template v-else>
      <view v-if="resourceName" class="content-block">
        <view class="line">
          <text class="label">资源名称：</text>
          <text class="value">{{ resourceName }}</text>
        </view>
      </view>

      <view v-if="accountList.length" class="content-block">
        <view class="line" @click="toggleAccount">
          <text class="label">账号/号码：</text>
          <text class="value" :class="{ folded: !showAccount && shouldFoldAccount }">
            {{ accountList.join(',') }}
          </text>
        </view>
      </view>

      <view v-if="caseId" class="content-block">
        <view class="line" @click="toggleCase">
          <text class="label">案件编号：</text>
          <text class="value" :class="{ folded: !showCase && shouldFoldCase }">
            {{ caseId }}
          </text>
        </view>
      </view>
    </template>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';

const props = defineProps<{ content: string }>();

const rawText = ref('');
const isStructured = ref(false);

const resourceName = ref('');
const accountList = ref<string[]>([]);
const caseId = ref('');

const showAccount = ref(false);
const showCase = ref(false);

const shouldFoldAccount = computed(() => accountList.value.length > 4);
const shouldFoldCase = computed(() => caseId.value.length > 50);

const toggleAccount = () => {
  if (shouldFoldAccount.value) showAccount.value = !showAccount.value;
};

const toggleCase = () => {
  if (shouldFoldCase.value) showCase.value = !showCase.value;
};

const parseContent = () => {
  const raw = props.content?.replace(/<br\s*\/?>/gi, '\n') ?? '';
  rawText.value = raw;

  // 简单判断是否包含任意结构化关键词
  const hasResource = /资源名称[：:]/.test(raw);
  const hasAccount = /账号\/号码[：:]/.test(raw);
  const hasCaseId = /案件编号[：:]/.test(raw);

  isStructured.value = hasResource || hasAccount || hasCaseId;

  if (!isStructured.value) return;

  // 正常解析
  const resMatch = raw.match(/资源名称[：:](.*)/);
  const accountMatch = raw.match(/账号\/号码[：:](.*)/);
  const caseMatch = raw.match(/案件编号[：:](.*)/);

  if (resMatch) resourceName.value = resMatch[1].trim();
  if (accountMatch) {
    accountList.value = accountMatch[1].split(',').map((s) => s.trim());
  }
  if (caseMatch) caseId.value = caseMatch[1].trim();
};

parseContent();
</script>

<style scoped lang="scss">
.approval-content {
  @include text-style($font-size-sm, #4e5969);
  word-wrap: break-word;
  overflow-wrap: break-word;
  white-space: pre-wrap;

  .content-block {
    margin-bottom: 10rpx;
  }

  .line {
    display: flex;
    flex-wrap: nowrap;
    align-items: flex-start;
    width: 100%;
  }

  .label {
    width: 140rpx; // 固定 label 宽度，确保对齐
    flex-shrink: 0;
  }

  .value {
    flex: 1;
    cursor: pointer;
    transition: all 0.2s ease;
    word-break: break-word;
  }

  .folded {
    display: -webkit-box;
    -webkit-line-clamp: 4;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
  }
}
</style>
