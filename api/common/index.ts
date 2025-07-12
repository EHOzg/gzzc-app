import { request } from '@/utils/request';
import type { ApprovalUserListForm, ApprovalUser, SearchCate } from './type';

// 用户列表
export const getUserList = (data: Partial<ApprovalUserListForm> & Record<string, any>) => {
  return request<ApprovalUser[]>({
    url: '/xjcda1/v1/app/approval_user/list',
    method: 'POST',
    data
  });
};

// 案件类别
export const getCaseCategoryData = () => {
  return request<SearchCate[]>({
    url: '/xjcda1/v1/app/index/search_cate',
    method: 'GET'
  });
};
