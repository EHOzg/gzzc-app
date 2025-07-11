import { request } from '@/utils/request';
import type { param, _data, param_detail, param_approval, DetailVO } from './type';

// 列表
export const getApprovalList = (data: Partial<param> & Record<string, any>) => {
  return request<_data>({
    url: '/backend-manager-service/v1/client/case_offer_approval/list',
    method: 'POST',
    data
  });
};

// 详情
export const getApprovalDetail = (data: Partial<param_detail> & Record<string, any>) => {
  return request<DetailVO>({
    url: '/sj-client-dz/v1/client/dz/launch_record/detail',
    method: 'POST',
    data
  });
};

//审批
export const getApproval = (data: Partial<param_approval> & Record<string, any>) => {
  return request<null>({
    url: '/backend-manager-service/v1/client/case_offer_approval/approval',
    method: 'POST',
    data
  });
};
