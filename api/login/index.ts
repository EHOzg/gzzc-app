import { request } from '@/utils/request';
import type { param, _data } from './type';

// 列表
export const app_login = (data: Partial<param> & Record<string, any>) => {
  return request<_data>({
    url: '/backend-manager-service/v1/client/auth/login',
    method: 'POST',
    data
  });
};
