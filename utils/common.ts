/**
 * @description 公共工具函数
 */

/**
 * 判断给定值是否为空，并统一格式化为字符串进行展示。
 *
 * 用于在 UI 中统一处理 `null`、`undefined`、空字符串（''）等“空值”情况，
 * 如果值为有效数据（如数字、布尔、非空字符串），则返回原值；
 * 否则返回默认占位符字符串 `'无'`。
 *
 * @param value - 任意类型的值，通常是详情数据字段
 * @returns 格式化后的展示字符串
 *
 * @example
 * display('张三') // => '张三'
 * display('')     // => '无'
 * display(null)   // => '无'
 * display(0)      // => '0'
 * display(false)  // => 'false'
 */
export const display = (value: any): string => {
  if (value === 0 || value === false) return String(value);
  return value !== undefined && value !== null && value !== '' ? String(value) : '无';
};

/**
 * 调用 uni.previewImage 进行图片预览。
 *
 * @param currentUrl - 当前预览的图片地址
 * @param urls - 预览图片数组，默认只预览当前图片
 *
 * @example
 * previewImage('https://xxx/1.png');
 * previewImage('https://xxx/1.png', ['https://xxx/1.png', 'https://xxx/2.png']);
 */
export const previewImage = (currentUrl: string, urls: string[] = [currentUrl]): void => {
  uni.previewImage({
    current: currentUrl,
    urls
  });
};

/**
 * 根据枚举映射对象获取对应的展示文案，若未命中则返回默认值 '无'。
 *
 * 常用于将数字、字符串等枚举值转为用户可读的文本，如 1 => '是'，2 => '否'。
 *
 * @param map - 枚举映射对象，例如 { 1: '是', 2: '否' }
 * @param value - 原始值（如接口返回的数字/字符串）
 * @returns 映射后的展示字符串，若未命中则返回 `'无'`
 *
 * @example
 * mapEnumValue({ 1: '是', 2: '否' }, 1); // => '是'
 * mapEnumValue({ 1: '是', 2: '否' }, 3); // => '无'
 */
export const mapEnumValue = (map: Record<number | string, string>, value: any): string => {
  return map?.[value] ?? '无';
};

/** 是否图片类型 */
export const isImageFile = (fileName: string): boolean => {
  const imageExtensions = ['jpg', 'jpeg', 'png', 'gif', 'bmp'];
  const ext = fileName.split('.').pop()?.toLowerCase();
  return imageExtensions.includes(ext || '');
};

/**
 * 打开文件链接（适用于文件类型非图片）
 * 在小程序中如需下载，可扩展使用 `uni.downloadFile`。
 */
export const openFile = (url: string) => {
  if (!url) return;
  // H5 / APP 直接跳转新页面
  if (typeof window !== 'undefined') {
    window.open(url, '_blank');
  } else {
    // 小程序端可使用 downloadFile 打开或下载
    uni.downloadFile({
      url,
      success: (res) => {
        if (res.statusCode === 200) {
          uni.openDocument({
            filePath: res.tempFilePath,
            showMenu: true
          });
        }
      }
    });
  }
};

/**
 * 从对象中剔除值为空（undefined/null/空字符串）的字段。
 *
 * @param obj - 原始对象
 * @returns 剔除空值后的新对象（不会修改原对象）
 *
 * @example
 * omitEmpty({ a: 1, b: '', c: undefined }) // => { a: 1 }
 */
export const omitEmpty = <T extends Record<string, any>>(obj: T): Partial<T> => {
  const result = {} as Partial<T>;
  Object.keys(obj).forEach((key) => {
    const value = obj[key];
    if (value !== undefined && value !== null && value !== '') {
      result[key as keyof T] = value;
    }
  });
  return result;
};
