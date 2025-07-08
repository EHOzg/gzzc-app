// approval.ts

import type { Item } from '@/api/approval/type';

export type BasicInfo = Pick<Item, 'created_at' | 'multi_approval_status' | 'creator_name'>;

/**
 * 卡片底部字段展示配置
 */
export const cardFooterFields: { icon: string; target: keyof BasicInfo }[] = [
  { icon: 'approval-clock', target: 'created_at' },
  { icon: 'approval-book', target: 'multi_approval_status' },
  { icon: 'approval-build', target: 'creator_name' }
];

/**
 * 多级审批状态文案映射
 */
export const approvalStatusMap: Record<number, string> = {
  1: '一级审核未审核',
  2: '一级审核不通过',
  3: '二级审核未审核',
  4: '二级审核通过',
  5: '二级审核不通过'
};

/**
 * 审批详情selction文案
 */
export const approvalDetailsMap = {
  0: [
    {
      labelKey: 'applyUnitName',
      options: [{ label: '申请人单位', value: 'applyUnitName' }],
      value: '',
      type: 'text'
    },
    {
      labelKey: 'applyUserName',
      options: [{ label: '申请人姓名', value: 'applyUserName' }],
      value: '',
      type: 'text'
    },
    {
      labelKey: 'applyPhone',
      options: [{ label: '申请人电话', value: 'applyPhone' }],
      value: '',
      type: 'text'
    },
    {
      labelKey: 'xxx',
      options: [{ label: '日期', value: 'xxx' }],
      value: '',
      type: 'text'
    },
    {
      labelKey: 'xxx',
      options: [{ label: '特殊要求', value: 'xxx' }],
      value: '',
      type: 'text'
    }
  ]
};
