import { request } from '@/utils/request';
import type { param, _data } from './type';

// 接口路径
const API_PATH = {
  login: '/v1/client/auth/login'
};

// 服务前缀（环境区分）
const SERVICE_PREFIX = {
  development: {
    login: '/backend-manager-service'
  },
  production: {
    login: '/xjcda1'
  }
}[process.env.NODE_ENV || 'production'];

/**
 * 通用 POST 封装
 */
function post<T = any>(key: keyof typeof API_PATH, data: any) {
  const url = `${SERVICE_PREFIX![key]}${API_PATH[key]}`;
  return request<T>({ url, method: 'POST', data });
}

/**
 * 登录接口
 */
export const app_login = (data: Partial<param>) => post<_data>('login', data);
