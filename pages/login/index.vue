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
    <view class="btn-test" v-if="isDev">
      <sar-input v-model="token_test" placeholder="请输入测试token" type="textarea" :maxlength="10000" />
      <sar-button type="default" @click="testLogin">测试登录入口</sar-button>
    </view>
    <sar-toast-agent />
    <DebugLogDialog ref="debugLogDialogRef" />
  </view>
</template>

<script lang="ts" setup>
  import { ref, onMounted, onUnmounted } from 'vue';
  import { toast } from 'sard-uniapp';
  import { showDebugToast } from '@/utils/debugToast';
  import DebugLogDialog from '@/components/DebugLogDialog/index.vue';
  import { loginWithToken } from '@/utils/loginHelper';
  import { BROADCAST_ACTION } from '@/constants/broadcastActions/index';
  import { loginErrorMessages } from '@/constants/login/index';
  //@ts-ignore
  import { startFaceAuthApp } from '@/utils/faceAuthLauncher';
  //@ts-ignore
  import { registerAndroidBroadcast, unregisterAndroidBroadcast } from '@/utils/androidBroadcast';

  const token_test = ref();

  const isDev = process.env.NODE_ENV === 'development';

  const debugLogDialogRef = ref();

  const ACTION = BROADCAST_ACTION.FACE_LOGIN_RESULT;

  const sendData = {
    appId: 'F17C31789C8141EFE055000000000001',
    packageName: 'uni.app.UNI0958BAB',
    ation: ACTION,
    isLiving: true
  };

  const startFaceLogin = () => {
    // showDebugToast('准备启动人脸认证App');
    if (
      plus.runtime.isApplicationExist({
        pname: 'com.ccf.facelogin'
        // pname: 'com.tencent.mm'
      })
    ) {
      startFaceAuthApp(sendData, ACTION);
    } else {
      // uni.showModal({
      //   title: '提示',
      //   content: '您还没有此APP,去下载',
      //   success: function (res) {
      //     if (res.confirm) {
      //       // plus.runtime.openURL('https://a.app.qq.com/o/simple.jsp?pkgname=com.tencent.mm', function (res) {
      //       //   console.log(res);
      //       // });
      //     } else if (res.cancel) {
      //       console.log('用户点击取消');
      //     }
      //   }
      // });
      toast('请先安装人脸认证App');
    }
  };

  onMounted(() => {
    // showDebugToast('页面挂载，注册广播');
    registerAndroidBroadcast(ACTION, (data : any) => {
      // showDebugToast(`收到广播数据: ${data}`);

      // if (debugLogDialogRef.value) {
      //   debugLogDialogRef.value.addLog(`收到广播数据: ${data}`);
      //   debugLogDialogRef.value.open();
      // }

      try {
        const result = JSON.parse(data);
        // showDebugToast(`解析结果 code=${result.code}`);
        if (result.code === 10000) {
          const { UserInfo } = result.data;
          // 调用 loginHelper 处理登录接口调用和本地存储
          uni.setStorageSync('userInfo', UserInfo);
          // showDebugToast(`登录成功，用户: ${UserInfo.name} + 身份证: ${UserInfo.idcard} + 警号：${UserInfo.jh}`);
          loginWithToken(UserInfo.idcard);
          // showDebugToast(`登录接口返回${res}`);
          // if (debugLogDialogRef.value) {
          //   debugLogDialogRef.value.addLog(`登录成功，用户: ${UserInfo.name}`);
          // }
        } else {
          const errMsg = result.errMsg || loginErrorMessages[result.code] || `未知错误: ${result.code}`;
          showDebugToast(`登录失败: ${errMsg}`);
          // if (debugLogDialogRef.value) {
          //   debugLogDialogRef.value.addLog(`登录失败: ${errMsg}`);
          // }
        }
      } catch (e) {
        // showDebugToast('返回数据解析失败');
        // if (debugLogDialogRef.value) {
        //   debugLogDialogRef.value.addLog('返回数据解析失败');
        // }
      }
    });
  });

  onUnmounted(() => {
    // showDebugToast('页面卸载，注销广播');
    // unregisterAndroidBroadcast();
  });

  const testLogin = () => {
    if (!token_test.value) {
      toast('请输入token');
      return;
    }
    uni.setStorageSync('token', token_test.value);
    try {
      uni.redirectTo({
        url: '/pages/approval/index'
      });
    } catch (error) {
    } finally {
    }
  };
</script>

<style lang="scss" scoped>
  .page-container {
    @include flex($direction: column, $align: center);

    .logo {
      @include absolute-position($top: 125px);
    }

    .app-title {
      @include absolute-position($top: 216px);
      @include text-style($font-size-xxl, #13171d);
    }

    .app-sub-title {
      @include absolute-position($top: 257px);
      @include text-style($font-size-base, #8b8f99);
    }

    .btn {
      @include absolute-position($top: 317px, $width: 295px);

      :deep(.sar-button_medium) {
        height: 48px;
        border-radius: 24px;
      }
    }

    .btn-test {
      @include absolute-position($top: 387px, $width: 295px);
      @include flex(column);
      gap: 10rpx;

      :deep(.sar-button_medium) {
        height: 48px;
        border-radius: 24px;
      }
    }
  }
</style>
