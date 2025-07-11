import { baseURL } from '@/api/index';
import { type ResponseData, type CustomError, type RequestOptions } from '@/type/index';

const getBaseURL = () => {
  // #ifdef H5
  return '/frontend';
  // #endif

  // #ifndef H5
  return baseURL;
  // #endif
};

const config = {
  baseURL: getBaseURL(),
  timeout: 10000,
  header: {
    'Content-Type': 'application/json'
  }
};

const logoutCode = [401, 60027, 60028, 60029, 60030, 60039, 60040];

/**
 * 将对象转换为 URL 查询字符串
 */
const objectToQueryString = (obj: Record<string, any>, encodePlus = true): string => {
  const parts: string[] = [];

  const processValue = (key: string, value: any, isArrayItem = false) => {
    if (value === null || typeof value === 'undefined') return;

    if (value instanceof Date) {
      value = value.toISOString();
    } else if (typeof value === 'object' && !Array.isArray(value) && !isArrayItem) {
      for (const subKey in value) {
        if (Object.prototype.hasOwnProperty.call(value, subKey)) {
          processValue(`${key}.${subKey}`, value[subKey]);
        }
      }
      return;
    }

    const strValue = String(value);
    const encoder = encodePlus ? (str: string) => encodeURIComponent(str).replace(/%20/g, '+') : encodeURIComponent;

    parts.push(`${encoder(key)}=${encoder(strValue)}`);
  };

  for (const [key, value] of Object.entries(obj)) {
    if (Array.isArray(value)) {
      value.forEach((item) => processValue(`${key}[]`, item, true));
    } else {
      processValue(key, value);
    }
  }

  return parts.join('&');
};

// 请求拦截器
const requestInterceptor = (options: RequestOptions): RequestOptions => {
  const isLoginRequest = options.url.includes('/login');

  if (!isLoginRequest) {
    const user = uni.getStorageSync('user');
    let token = '';

    // try {
    //   const userInfo = typeof user === 'string' ? JSON.parse(user) : user;
    //   token = userInfo?.token || '';
    // } catch (e) {
    //   console.warn('获取用户信息失败:', e);
    // }

    token = 'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJ1aWQiOjMwNTEzLCJsb2dpblRpbWUiOjE3NTIyMDUxMjI3NzQsInBsYXRmb3JtVHlwZSI6MX0.Z5U53Ry7wS5z20KBlapl_qbKCn4YgG9JRZC1cXURHtM';

    if (token) {
      options.header = {
        ...options.header,
        Authorization: token
      };
    }
  }

  if (options.method?.toUpperCase() === 'GET' && options.params) {
    const queryString = objectToQueryString(options.params);
    options.url += `?${queryString}`;
    delete options.params;
  }

  return options;
};

// 响应拦截器
const responseInterceptor = <T = any>(response: UniNamespace.RequestSuccessCallbackResult): T => {
  const { statusCode, data, header } = response;

  if (statusCode < 200 || statusCode >= 300) {
    throw {
      code: statusCode,
      message: `HTTP Error: ${statusCode}`
    } as CustomError;
  }

  const contentType = header?.['content-type'] || header?.['Content-Type'];
  const isBinary =
    contentType &&
    (contentType.includes('application/octet-stream') || contentType.includes('application/pdf') || contentType.includes('application/vnd') || contentType.includes('image/'));

  if (isBinary) {
    return data as T;
  }

  const res = data as ResponseData<T>;

  if (typeof res === 'object' && res.code !== 200) {
    throw {
      code: res.code,
      message: res.message || 'Business Error'
    } as CustomError;
  }

  // 修复类型推断冲突
  if ('data' in res) {
    return res.data as T;
  }

  return res as T;
};

// 核心请求方法
export const request = <T = any>(options: RequestOptions): Promise<T> => {
  const mergedOptions: RequestOptions = {
    ...config,
    ...options,
    header: {
      ...config.header,
      ...options.header
    },
    url: config.baseURL + options.url
  };

  const finalOptions = requestInterceptor(mergedOptions);

  return new Promise((resolve, reject) => {
    uni.request({
      ...finalOptions,
      success: (res) => {
        try {
          const data = responseInterceptor<T>(res);
          resolve(data);
        } catch (error) {
          handleError(error as unknown as CustomError);
          reject(error);
        }
      },
      fail: (err) => {
        handleError({ code: 0, message: err.errMsg });
        reject(err);
      }
    });
  });
};

// 错误处理
const handleError = (error: CustomError) => {
  uni.showToast({
    title: error.message || '请求失败',
    icon: 'none',
    duration: 2000
  });

  if (logoutCode.includes(error.code)) {
    const pages = getCurrentPages();
    const currentPage = pages[pages.length - 1];
    const currentRoute = currentPage?.route;

    if (currentRoute !== 'pages/login/index') {
      uni.navigateTo({
        url: '/pages/login/index'
      });
    }
  }
};
