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
const startFaceLogin = () => {
  const main = plus.android.runtimeMainActivity();
  const Intent = plus.android.importClass('android.content.Intent');
  const Uri = plus.android.importClass('android.net.Uri');

  const token = 'abc123';
  const callbackUrl = `myapp://face-callback?token=${token}`;

  const uri = `ccf://facelogin?userId=123&callback=${encodeURIComponent(callbackUrl)}`;

  const intent = new Intent(Intent.ACTION_VIEW, Uri.parse(uri));
  main.startActivity(intent);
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
