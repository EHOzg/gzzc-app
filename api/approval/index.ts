import { request } from '@/utils/request';
import type { param, _data, param_detail, param_approval, DetailVO } from './type';

// 接口路径配置
const API_PATH = {
  list: '/v1/client/case_offer_approval/list',
  detail: '/v1/client/dz/launch_record/detail',
  approval: '/v1/client/case_offer_approval/approval'
};

// 服务前缀配置（按模块区分）
const SERVICE_PREFIX = {
  development: {
    list: '/backend-manager-service',
    detail: '/sj-client-dz',
    approval: '/backend-manager-service'
  },
  production: {
    list: '/xjcda1',
    detail: '/xjcda2',
    approval: '/xjcda1'
  }
}[process.env.NODE_ENV || 'production'];

/**
 * 通用 POST 请求封装
 */
function post<T = any>(key: keyof typeof API_PATH, data: any) {
  const url = `${SERVICE_PREFIX![key]}${API_PATH[key]}`;
  return request<T>({ url, method: 'POST', data });
}

/**
 * 获取审批列表
 */
export const getApprovalList = (data: Partial<param>) => post<_data>('list', data);

/**
 * 获取审批详情
 */
export const getApprovalDetail = (data: Partial<param_detail>) => post<DetailVO>('detail', data);

/**
 * 提交审批操作
 */
export const getApproval = (data: Partial<param_approval>) => post<null>('approval', data);
