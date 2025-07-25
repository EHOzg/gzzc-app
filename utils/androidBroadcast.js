import {
  showDebugToast
} from '@/utils/debugToast';

let receiverRef = null;

/**
 * 注册 Android 自定义广播监听器
 * @param {string} action - 自定义广播的 action（需与人脸识别APP发送的保持一致）
 * @param {Function} handler - 接收到广播时的回调函数，参数为 intent.getStringExtra('data')
 */
export function registerAndroidBroadcast(action, handler) {
  if (plus.os.name !== 'Android') return;

  const main = plus.android.runtimeMainActivity();

  const IntentFilter = plus.android.importClass('android.content.IntentFilter');
  const BroadcastReceiver = plus.android.importClass('android.content.BroadcastReceiver');

  if (receiverRef) {
    unregisterAndroidBroadcast();
  }

  // android.content.BroadcastReceiver

  receiverRef = plus.android.implements('io.dcloud.feature.internal.reflect.BroadcastReceiver', {
    onReceive: function(context, intent) {


      try {
        const data = intent.getStringExtra('data');
        if (typeof handler === 'function') {
          handler(data);
        }
      } catch (err) {

      }
    }
  });

  const filter = new IntentFilter();
  filter.addAction(action);
  main.registerReceiver(receiverRef, filter);
}

/**
 * 注销 Android 广播监听器
 */
export function unregisterAndroidBroadcast() {
  if (plus.os.name !== 'Android' || !receiverRef) return;

  try {
    const main = plus.android.runtimeMainActivity();
    main.unregisterReceiver(receiverRef);
    receiverRef = null;

  } catch (err) {

  }
}
