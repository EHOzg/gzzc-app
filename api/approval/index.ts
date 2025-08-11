import { request } from '@/utils/request';
import { API_CONFIG } from '../index';
import type { param, _data, param_detail, param_approval, DetailVO, ISignDetail, approvalType, IZDMGDetail } from './type';

// 列表
export const getApprovalList = (data: Partial<param> & Record<string, any>) => {
  return request<_data>({
    url: `${API_CONFIG.PREFIX.MANAGER}/case_offer_approval/list`,
    method: 'POST',
    data
  });
};

// 详情(调证)
export const getApprovalDetail = (data: Partial<param_detail> & Record<string, any>) => {
  return request<DetailVO>({
    url: `${API_CONFIG.PREFIX.DZ_SERVICE}/launch_record/detail`,
    method: 'POST',
    data
  });
};

// 详情(非调证-签名签章)
export const getApprovalSignatureAndSigningDetail = (data: { id: number }) => {
  return request<ISignDetail>({
    url: `${API_CONFIG.PREFIX.MANAGER}/approval_qm_gz/detail`,
    method: 'POST',
    data
  });
};

// 详情(非调证-重大敏感线索)
export const getApprovalZDMGClueDetail = (data: { id: number }) => {
  return request<IZDMGDetail>({
    url: `${API_CONFIG.PREFIX.MANAGER}/zdmgClue/detail`,
    method: 'POST',
    data
  });
};

// 审批类型
export const getApprovalType = (data: { type: string }) => {
  return request<approvalType[]>({
    url: `${API_CONFIG.PREFIX.MANAGER}/dict/list`,
    method: 'POST',
    data
  });
};

// 审批
export const getApproval = (data: Partial<param_approval> & Record<string, any>) => {
  return request<null>({
    url: `${API_CONFIG.PREFIX.MANAGER}/case_offer_approval/approval`,
    method: 'POST',
    data
  });
};

// 检查是否开启审批
export const checkApprovalEnabled = (data: { approvalType: number }) => {
  return request<boolean>({
    url: `${API_CONFIG.PREFIX.MANAGER}/approval_flow/enable_approval`,
    method: 'POST',
    data
  });
};
