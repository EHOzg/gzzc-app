import { request } from '@/utils/request';
import type { param, _data } from './type';

// 列表
export const getApprovalList = (data: Partial<param> & Record<string, any>) => {
  return request<_data>({
    url: '/case_offer_approval/list',
    method: 'POST',
    data
  });
};
