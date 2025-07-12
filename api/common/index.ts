import { request } from '@/utils/request';
import type { ApprovalUserListForm, ApprovalUser, SearchCate } from './type';

/**
 * 接口路径配置
 */
const API_PATH = {
  getUserList: '/v1/client/approval_user/list',
  getCaseCategoryData: '/v1/client/index/search_cate'
};

/**
 * 服务前缀配置（按模块区分）
 */
const SERVICE_PREFIX = {
  development: {
    getUserList: '/backend-manager-service',
    getCaseCategoryData: '/backend-manager-service'
  },
  production: {
    getUserList: '/xjcda1',
    getCaseCategoryData: '/xjcda1'
  }
}[process.env.NODE_ENV || 'production'];

/**
 * 通用请求封装（支持 GET/POST）
 */
function requestWithEnv<T = any>(key: keyof typeof API_PATH, method: 'GET' | 'POST', data?: any) {
  const url = `${SERVICE_PREFIX![key]}${API_PATH[key]}`;
  return request<T>({ url, method, ...(method === 'POST' ? { data } : { params: data }) });
}

/**
 * 获取用户列表
 */
export const getUserList = (data: Partial<ApprovalUserListForm>) => requestWithEnv<ApprovalUser[]>('getUserList', 'POST', data);

/**
 * 获取案件类别（GET）
 */
export const getCaseCategoryData = () => requestWithEnv<SearchCate[]>('getCaseCategoryData', 'GET');
