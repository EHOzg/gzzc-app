// approval.ts

import type { Item, DetailVO } from '@/api/approval/type';
import type { TabOption } from 'sard-uniapp';

export type BasicInfo = Pick<Item, 'created_at' | 'approval_level' | 'creator_name' | 'creator_organ_name'>;

// 基础字段项
export interface FieldItem {
  label: string;
  key?: string;
  type?: 'text' | 'image' | 'fileList';
  render?: (data: DetailVO) => string | number | undefined;
}

// section（分区）类型
export interface SectionConfig {
  title: string;
  fields?: FieldItem[];
  render?: (data: DetailVO) => any;
}

/**
 * tab标签配置
 */

export const tabList: { name: number; label: string; count: number }[] = [
  { name: 0, label: '待审批', count: 0 },
  { name: 1, label: '已审批', count: 0 },
  { name: 2, label: '我提交的', count: 0 }
];

/**
 * 搜索按钮配置
 */
export const searchButtons = [
  { label: '日期', icon: 'approval-calendar', suffixIcon: 'approval-arrow-down' },
  { label: '类型', icon: 'approval-type' }
];

/**
 * 搜索类型配置
 * （已废弃）
 */
// export const typeColumns: string[] = ['接处警审批申请', '追赃挽损审批申请', '重大敏感线索审批申请', '调证审批申请'];
// export const typeColumnsMap: { approval_type: number; label: string }[] = [
//   {
//     approval_type: 1,
//     label: '接处警审批申请'
//   },
//   {
//     approval_type: 2,
//     label: '追赃挽损审批申请'
//   },
//   {
//     approval_type: 101,
//     label: '重大敏感线索审批申请'
//   },
//   {
//     approval_type: 100,
//     label: '调证审批申请'
//   }
// ];

/**
 * 卡片底部字段展示配置
 */
export const cardFooterFields: { icon: string; target: keyof BasicInfo }[] = [
  { icon: 'approval-clock', target: 'created_at' },
  { icon: 'approval-book', target: 'approval_level' },
  { icon: 'approval-build', target: 'creator_name' }
];

/**
 * 多级审批状态文案映射
 * （已废弃）
 */
// export const approvalStatusMap: Record<number, string> = {
//   1: '一级审核未审核',
//   2: '一级审核不通过',
//   3: '二级审核未审核',
//   4: '二级审核通过',
//   5: '二级审核不通过'
// };

/**
 * 审批详情513
 */
export const sectionFieldMap_513: SectionConfig[] = [
  {
    title: '基本信息',
    fields: [
      { label: '申请人单位', key: 'applyUnitName' },
      { label: '申请人姓名', key: 'applyUserName' },
      { label: '申请人电话', key: 'applyPhone' },
      {
        label: '日期',
        render: (data: DetailVO) => {
          if (!data) return;
          if (!data.startDate && !data.endDate) return '无';
          return `${data.startDate || ''} ~ ${data.endDate || ''}`;
        }
      },
      { label: '特殊要求', key: 'specialRequire' }
    ]
  },
  {
    title: '案件信息',
    fields: [
      { label: '案件编号', key: 'caseNum' },
      { label: '案件标题', key: 'caseTitle' },
      { label: '案由', key: 'caseAy' },
      { label: '简要案情', key: 'caseJyaq' }
    ]
  },
  {
    title: '手续文书'
  },
  {
    title: '警官证'
  }
];

/**
 * 提请类型映射
 */
export const applyTypeMap: Record<number, string> = {
  1: '数据查询',
  2: '数据分析',
  3: '数据监控'
};

/**
 * 	是否特殊身份映射
 */

export const specialIdentityMap = {
  1: '是',
  2: '不是'
};

// 案件类别映射
export const caseCategoryMap: Record<number, string> = {
  1: '办理情报案件',
  2: '办理刑事案件',
  3: '重点组织和人员稳控',
  4: '重大活动安保',
  5: '处置重大突发案（事）件',
  6: '防范处置重大公共卫生事件',
  7: '核查案（事）件线索'
};

/**
 * 审批详情9
 */
export const sectionFieldMap_9: SectionConfig[] = [
  {
    title: '基本信息',
    fields: [
      { label: '案(事)件名称', key: 'biaoJiuFormData.caseTitle' },
      { label: '案(事)件编号', key: 'biaoJiuFormData.caseNum' },
      {
        label: '案(事)件类别',
        render: (data) => {
          const value = data?.biaoJiuFormData?.caseCategory;
          return caseCategoryMap[value] || '无';
        }
      },
      {
        label: '提请类型',
        render: (data) => {
          const value = data?.biaoJiuFormData?.applyType;
          return applyTypeMap[value] || '无';
        }
      },
      { label: '基本情况', key: 'biaoJiuFormData.applyContent' },
      { label: '工作要求', key: 'biaoJiuFormData.applyTarget' },
      { label: '备注内容', key: 'biaoJiuFormData.note' },
      { label: '请求模型资源', key: 'biaoJiuFormData.modelResource' }
    ]
  },
  {
    title: '查询对象'
  },
  {
    title: '签字附件'
  },
  {
    title: '佐证材料'
  }
];

export const docLabelMap = {
  filingDecision: '立案决定书',
  registrationCases: '受案登记表',
  verifyNotice: '调取证据通知书',
  verifyList: '调取证据清单',
  otherMaterial: '其他材料'
};

export const tabList_513: TabOption[] = [{ title: '基本信息' }, { title: '查询对象' }, { title: '签字附件' }, { title: '佐证材料' }];

export const tabList_9: TabOption[] = [{ title: '基本信息' }, { title: '案件信息' }, { title: '手续文书' }, { title: '警官证' }];

// 暂未使用
export const tabRedPacket: TabOption[] = [{ title: '基本信息' }, { title: '手续文书' }, { title: '案件信息' }];

// 非调证类型approval_type_code 对应 route 映射
export const ApprovalTypeCodeRouteMap: Record<number, string> = {
  101: '/pages/approval/EvidenceFreeDetail/Lead/index',
  102: '/pages/approval/EvidenceFreeDetail/Signing/index',
  103: '/pages/approval/EvidenceFreeDetail/Signature/index',
  106: '/pages/approval/EvidenceFreeDetail/ArchiveQuery/index'
};
