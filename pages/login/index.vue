<!-- 登录 -->
<template>
  <view class="page-container">
    <view class="logo">
      <zui-svg-icon icon="common-logo" :height="60" :width="60" />
    </view>
    <text class="app-title">侦查中心 - 数字侦查平台</text>
    <text class="app-sub-title">点击下方按钮，立即登录</text>
    <view class="btn">
      <sar-button type="default" @click="startFaceLogin">统一登录入口</sar-button>
    </view>
    <sar-toast-agent />
  </view>
</template>

<script lang="ts" setup>
import { onMounted, onUnmounted } from 'vue';

const action = 'com.example.myapp.FACE_LOGIN_RESULT';

const isPkgInstalled = () => {
  const context = plus.android.runtimeMainActivity();
  const PackageManager = plus.android.importClass('android.content.pm.PackageManager');
  const packageManager = context.getPackageManager();
  try {
    const info = packageManager.getApplicationInfo('com.ccf.facelogin', 0);
    return info != null;
  } catch (e) {
    return false;
  }
};

const startFaceLogin = () => {
  const main = plus.android.runtimeMainActivity();
  const Intent = plus.android.importClass('android.content.Intent');
  const ComponentName = plus.android.importClass('android.content.ComponentName');
  const Gson = plus.android.importClass('com.google.gson.Gson');

  if (!isPkgInstalled()) {
    uni.showToast({ title: '请先安装人脸认证APP', icon: 'none' });
    return;
  }

  const bean = {
    appId: 'ceshi2018',
    packageName: 'cn.com.test',
    action: action,
    isLiving: true
  };

  const gson = new Gson();
  const jsonStr = gson.toJson(bean);

  const intent = new Intent(Intent.ACTION_MAIN);
  intent.addCategory(Intent.CATEGORY_LAUNCHER);
  intent.putExtra('data', jsonStr);
  const cn = new ComponentName('com.ccf.facelogin', 'com.ccf.facelogin.CheckActivity');
  intent.setComponent(cn);

  try {
    main.startActivity(intent);
  } catch (e) {
    uni.showToast({ title: '无法打开人脸认证APP', icon: 'none' });
  }
};

const registerBroadcastReceiver = () => {
  const main = plus.android.runtimeMainActivity();
  const IntentFilter = plus.android.importClass('android.content.IntentFilter');
  const BroadcastReceiver = plus.android.importClass('android.content.BroadcastReceiver');

  const receiver = plus.android.implements('android.content.BroadcastReceiver', {
    onReceive: (context, intent) => {
      const data = intent.getStringExtra('data');
      if (data) {
        try {
          const result = JSON.parse(data);
          if (result.code === 10000) {
            const { token, UserInfo } = result.data;
            uni.showToast({ title: `登录成功: ${UserInfo.name}`, icon: 'success' });
            uni.setStorageSync('token', token);
            uni.setStorageSync('userInfo', UserInfo);
            uni.navigateTo({ url: '/pages/home/home' });
          } else {
            uni.showToast({ title: result.errMsg || `错误码: ${result.code}`, icon: 'none' });
          }
        } catch (e) {
          uni.showToast({ title: '解析结果失败', icon: 'none' });
        }
      }
    }
  });

  const filter = new IntentFilter();
  filter.addAction(action);
  main.registerReceiver(receiver, filter);
  return receiver;
};

const unregisterBroadcastReceiver = (receiver) => {
  const main = plus.android.runtimeMainActivity();
  main.unregisterReceiver(receiver);
};

onMounted(() => {
  const receiver = registerBroadcastReceiver();
  uni.setStorageSync('broadcastReceiver', receiver);
});

onUnmounted(() => {
  const receiver = uni.getStorageSync('broadcastReceiver');
  if (receiver) {
    unregisterBroadcastReceiver(receiver);
    uni.removeStorageSync('broadcastReceiver');
  }
});
</script>

<style lang="scss" scoped>
.page-container {
  @include flex($direction: column, $align: center);

  .logo {
    @include absolute-position($top: 125px);
  }

  .app-title {
    @include absolute-position($top: 216px);
    @include text-style(20px, #13171d);
  }

  .app-sub-title {
    @include absolute-position($top: 257px);
    @include text-style(14px, #8b8f99);
  }

  .btn {
    @include absolute-position($top: 317px, $width: 295px);

    :deep(.sar-button_medium) {
      height: 48px;
      border-radius: 24px;
    }
  }
}
</style>
