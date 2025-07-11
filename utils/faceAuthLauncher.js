/**
 * 启动人脸认证 APP 并携带参数（含调试弹窗）
 * @param {Object} payload - 传递给对方APP的参数对象
 * @param {string} action - 广播action（比如 com.example.myapp.FACE_LOGIN_RESULT）
 */
export function startFaceAuthApp(payload, action = '') {
  if (plus.os.name !== 'Android') {
    uni.showToast({
      title: '仅支持Android',
      icon: 'none'
    });
    return;
  }

  try {
    const main = plus.android.runtimeMainActivity();
    const Intent = plus.android.importClass('android.content.Intent');
    const ComponentName = plus.android.importClass('android.content.ComponentName');
    // const Gson = plus.android.importClass('com.google.gson.Gson');
    const gson = plus.android.newObject('com.google.gson.Gson');

    // const jsonStr = gson.toJson(payload); // 格式化为 JSON 字符串
    const jsonStr = JSON.stringify(payload);

    const intent = new Intent(Intent.ACTION_MAIN);
    intent.addCategory(Intent.CATEGORY_LAUNCHER);
    intent.putExtra('data', jsonStr);

    if (action) {
      intent.setAction(action);
    }

    const pkg = 'com.ccf.facelogin';
    const cls = 'com.ccf.facelogin.StartAuthActivity';
    const comp = new ComponentName(pkg, cls);
    intent.setComponent(comp);


    const debugMsg = `启动人脸认证APP：
- 参数（data）：${jsonStr}
- Action：${action || '(无)'}
- Component：${pkg}/${cls}`;
    uni.showModal({
      title: '调试信息',
      content: debugMsg,
      showCancel: false
    });

    main.startActivity(intent);
  } catch (err) {
    const errorMsg = `启动人脸认证APP失败:\n${err?.message || JSON.stringify(err)}`;
    console.error(errorMsg);
    uni.showModal({
      title: '启动失败',
      content: errorMsg,
      showCancel: false
    });
    uni.showToast({
      title: '启动失败',
      icon: 'none'
    });
  }
}
