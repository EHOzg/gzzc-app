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
  // showDebugToast(`🟢 主 Activity: ${main}`);
  // console.log("main", main);

  const IntentFilter = plus.android.importClass('android.content.IntentFilter');
  const BroadcastReceiver = plus.android.importClass('android.content.BroadcastReceiver');
  // showDebugToast('✅ 已导入 IntentFilter 和 BroadcastReceiver 类');

  // 如果已有注册，先注销
  if (receiverRef) {
    unregisterAndroidBroadcast();
    // showDebugToast('🔄 重新注册，先注销旧的广播');
  }

  // android.content.BroadcastReceiver

  receiverRef = plus.android.implements('io.dcloud.feature.internal.reflect.BroadcastReceiver', {
    onReceive: function(context, intent) {
      // showDebugToast('📡 收到广播');
      // console.log('📡 [Broadcast Received] intent:', intent);

      try {
        // const action = intent.getAction();
        // showDebugToast(`🎯 广播 Action: ${action}`);
        // console.log('🎯 Action:', action);

        // const extras = intent.getExtras();
        // if (extras) {
        //   const keys = extras.keySet();
        //   const iterator = keys.iterator();
        //   while (iterator.hasNext()) {
        //     const key = iterator.next();
        //     const value = extras.get(key);
        //     showDebugToast(`🧩 Extra: ${key} = ${value}`);
        //     console.log(`🧩 Extra - key: ${key}, value: ${value}`);
        //   }
        // }

        const data = intent.getStringExtra('data');
        // showDebugToast(`📦 getStringExtra("data"): ${data}`);
        // console.log('📦 getStringExtra("data"):', data);

        if (typeof handler === 'function') {
          handler(data);
        }
      } catch (err) {
        // showDebugToast(`❌ 广播处理异常: ${err.message}`);
        // console.error('❌ 处理广播数据失败:', err);
      }
    }
  });

  const filter = new IntentFilter();
  filter.addAction(action);
  main.registerReceiver(receiverRef, filter);
  // showDebugToast(`✅ 广播已注册: ${action}`);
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
    // showDebugToast('🛑 广播已注销');
  } catch (err) {
    // showDebugToast(`⚠️ 注销广播失败: ${err.message}`);
    // console.warn('注销广播失败:', err);
  }
}
