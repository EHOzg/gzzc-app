/**
 * 简单弹窗打印工具，限制长度避免toast太长
 */
export function showDebugToast(msg: string) {
  const maxLen = 40;
  const time = new Date().toLocaleTimeString();
  let text = `[${time}] ${msg}`;
  if (text.length > maxLen) {
    text = text.slice(0, maxLen - 3) + '...';
  }
  uni.showToast({
    title: text,
    icon: 'none',
    duration: 3000
  });
}
