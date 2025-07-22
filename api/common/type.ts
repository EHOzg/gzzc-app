/**
 * 审批人
 */
export interface ApprovalUserListForm {
  approvalId?: number; // 审批表 id
  organName?: string; // 用户单位名称
  organPath?: string; // 用户单位 path
  recordIds?: number[]; // 审核请求 ids
  type?: number; // 审批层级 1-科所 2-分局/支队
  userName?: string; // 用户名
  userNum?: string;
}

export interface ApprovalUser {
  createdAt: string; // 创建时间
  gz: string; // 盖章
  id: number; // ID
  idCard: string; // 身份证号
  orgNum: string; // 组织架构 num
  organName: string; // 单位名称
  organPath: string; // 单位 path
  qm: string; // 签名
  type: number; // 人员类型 1-科所队 2-分局或支队
  updatedAt: string; // 更新时间
  userId: number; // 用户 id
  userName: string; // 用户名
  userNum: string; // 警号
  ws: string; // 文书
}

/**
 * 案件类别
 * (已弃用)
 */
// export interface Icon {
//   not_selected: string;
//   selected: string;
// }

// (已弃用)
// export interface PoliceTag {
//   id: number;
//   name: string;
//   children: PoliceTag[];
// }

// (已弃用)
// export interface SearchCate {
//   id: number;
//   pid: number;
//   name: string;
//   myicon: Icon;
//   children: SearchCate[];
//   tag_list: PoliceTag[];
// }
