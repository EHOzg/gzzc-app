// api/index.ts
const isDev = process.env.NODE_ENV === 'development';

/**
 * API 基础配置
 */
export const API_CONFIG = {
  // 基础域名
  BASE_URL: isDev ? 'https://gzzc.secxun.com' : 'http://20.97.0.175',

  // 前缀枚举
  PREFIX: {
    MANAGER: isDev ? '/backend-manager-service/v1/client' : '/xjcda1/v1/app',

    DZ_SERVICE: isDev ? '/sj-client-dz/v1/client/dz' : '/xjcda2/v1/app/dz'
  }
} as const;
2;
