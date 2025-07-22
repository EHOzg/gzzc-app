import { request } from '@/utils/request';
import { API_CONFIG } from '../index';
import type { ApprovalUserListForm, ApprovalUser } from './type';

// 用户列表
export const getUserList = (data: Partial<ApprovalUserListForm> & Record<string, any>) => {
  return request<ApprovalUser[]>({
    url: `${API_CONFIG.PREFIX.MANAGER}/approval_user/list`,
    method: 'POST',
    data
  });
};

// 案件类别(已弃用)
// export const getCaseCategoryData = () => {
//   return request<SearchCate[]>({
//     url: `${API_CONFIG.PREFIX.MANAGER}/index/search_cate`,
//     method: 'GET'
//   });
// };
