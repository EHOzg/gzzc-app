import { request } from '@/utils/request';
import { API_CONFIG } from '../index';
import type { param, _data } from './type';

// 登录
export const app_login = (data: Partial<param> & Record<string, any>) => {
  return request<_data>({
    url: `${API_CONFIG.PREFIX.MANAGER}/auth/login`,
    method: 'POST',
    data
  });
};
