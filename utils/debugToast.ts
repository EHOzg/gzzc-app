/**
 * 简单弹窗打印工具，完整展示内容
 */
export function showDebugToast(msg: string) {
  const time = new Date().toLocaleTimeString();
  const text = `[${time}] ${msg}`;
  uni.showToast({
    title: text,
    icon: 'none',
    duration: 10000 // 可适当调长时间
  });
}
