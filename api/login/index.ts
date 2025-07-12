import { request } from '@/utils/request';
import type { param, _data } from './type';

// 登录
export const app_login = (data: Partial<param> & Record<string, any>) => {
  return request<_data>({
    url: '/xjcda1/v1/app/auth/login',
    method: 'POST',
    data
  });
};
