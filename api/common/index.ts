import { request } from '@/utils/request';
import type { ApprovalUserListForm, ApprovalUser, SearchCate } from './type';

// 用户列表
export const getUserList = (data: Partial<ApprovalUserListForm> & Record<string, any>) => {
  return request<ApprovalUser[]>({
    url: '/backend-manager-service/v1/client/approval_user/list',
    method: 'POST',
    data
  });
};

// 案件类别
export const getCaseCategoryData = () => {
  return request<SearchCate[]>({
    url: '/backend-manager-service/v1/client/index/search_cate',
    method: 'GET'
  });
};
