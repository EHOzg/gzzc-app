<template>
  <view v-if="visible" class="debug-dialog">
    <view class="header">
      <text>调试日志</text>
      <button @click="close">关闭</button>
    </view>
    <scroll-view class="log-content" scroll-y>
      <view v-for="(line, index) in logs" :key="index" class="log-line">
        {{ line }}
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const visible = ref(false);
const logs = ref<string[]>([]);

function open() {
  visible.value = true;
}

function close() {
  visible.value = false;
}

// 添加一条日志
function addLog(msg: string) {
  const time = new Date().toLocaleTimeString();
  logs.value.push(`[${time}] ${msg}`);
  // 限制日志数量，防止太大
  if (logs.value.length > 100) {
    logs.value.shift();
  }
}

// 供外部调用
defineExpose({
  open,
  close,
  addLog
});
</script>

<style scoped>
.debug-dialog {
  position: fixed;
  top: 10%;
  left: 10%;
  width: 80vw;
  height: 60vh;
  background: white;
  border: 1px solid #ccc;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.3);
  display: flex;
  flex-direction: column;
  z-index: 9999;
}

.header {
  height: 40px;
  line-height: 40px;
  background: #f0f0f0;
  text-align: center;
  font-weight: bold;
  position: relative;
}

.header button {
  position: absolute;
  right: 10px;
  top: 6px;
}

.log-content {
  flex: 1;
  padding: 10px;
  font-size: 12px;
  color: #333;
  background: #fafafa;
}
.log-line {
  margin-bottom: 4px;
}
</style>
