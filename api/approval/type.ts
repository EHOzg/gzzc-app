export interface param {
  approval_status: string;
  approval_type?: string;
  page: 1;
  page_size: 10;
  submitter?: string;
  end_time?: string;
  start_time?: string;
}
export type Info = {
  approval_time: string;
  approver_name: string;
  approver_organ_name: string;
  content: string;
  level: number;
  levelTxt: string;
  status: number;
  status_txt: string;
};

export type Item = {
  approval_content: string;
  approval_info: Info[] | null;
  approval_reason: string;
  approval_status: number;
  approval_type: string;
  approval_type_code: number;
  approval_level: number;
  category: number;
  created_at: string;
  creator_name: string;
  creator_organ_name: string;
  dz_list_ids: string;
  dz_record_id: number;
  id: number;
  is_multi_approval: number;
  multi_approval_status: number;
  offer_reason: string;
  operable: boolean;
  police_num: string;
  require_specific_approver: number;
  show_approval_user: boolean;
  updated_at: string;
};

export type _data = {
  list: Item[];
  total_rows: number;
  total_pages: number;
  pending_approval: number;
  approved: number;
  my_submit: number;
};

// 详情
export interface param_detail {
  category: number;
  dzListIds: string;
  id: number;
}

export interface DetailVO {
  applyPhone: string;
  applyUnitName: string;
  applyUserName: string;
  biaoJiuFormData: BiaoJiuFormDataDTO;
  bjnr: string;
  caseAy: string;
  caseJyaq: string;
  caseNum: string;
  caseTitle: string;
  channelId: number;
  channelImpl: string;
  channelImplTag: string;
  channelName: string;
  dzListIds: string;
  endDate: string;
  examineOneLevelUserIds: ExamineUserIdsDTO[];
  fileInfo: FileInfoDTO;
  filingDecision?: CreateFileInfoDTO[];
  id: number;
  listDetailContentDTO: ListDetailContentDTO;
  noticeMain: string;
  noticeNo: string;
  noticePre: string;
  policeInfo: PoliceInfoDTO[];
  specialRequire: string;
  startDate: string;
  status: number;
}

export interface BiaoJiuFormDataDTO {
  applyContent: string;
  applyTarget: string;
  applyType: number;
  biaoJIuTargetObject: BiaoJIuTargetObjectDTO[];
  caseCategory: number;
  caseNum: string;
  caseTitle: string;
  certifyFile: CreateFileInfoDTO[];
  examineOneLevelUserIds: ExamineUserIdsDTO[];
  formId: string;
  modelResource: string;
  note: string;
  signFile: CreateFileInfoDTO[];
  signFileTemplateUrl: string;
}

export interface BiaoJIuTargetObjectDTO {
  captureTime: string;
  captureTimeDate: string;
  carNum: string;
  createdAt: string;
  endTime: string;
  latitude: string;
  longitude: string;
  name: string;
  phone: string;
  sfz: string;
  special: number;
  specialStr: string;
  startTime: string;
}

export interface ExamineUserIdsDTO {
  id: number;
  name: string;
}

export interface FileInfoDTO {
  filingDecision: CreateFileInfoDTO[];
  otherMaterial: CreateFileInfoDTO[];
  registrationCases: CreateFileInfoDTO[];
  verifyList: CreateFileInfoDTO[];
  verifyNotice: CreateFileInfoDTO[];
}

export interface CreateFileInfoDTO {
  fileGeneratedType: string;
  fileName: string;
  fileUrl: string;
}

export interface ListDetailContentDTO {
  channelName: string;
  list: ListDTO[];
  originalFiles: OriginalFileDTO[];
}

export interface ListDTO {
  creatorName: string;
  dzAccount: string;
  dzInfoType: string;
  sourceType: string;
  time: string;
}

export interface OriginalFileDTO {
  channelResultDate: string;
  createTime: string;
  fileName: string;
  fileUrl: string;
}

export interface PoliceInfoDTO {
  id: number;
  policeCardBack: string;
  policeCardFront: string;
  policeName: string;
  policeNum: string;
  policePhone: string;
}

// 审批
export interface param_approval {
  approval: boolean;
  approver?: number[];
  id: number | number[];
  reason: string;
}

export interface approvalType {
  code: string;
  color: null;
  config: null;
  name: string;
  remark: null;
  type: string;
  value: string;
}

// 签名签章详情
export interface ISignDetail {
  userName: string;
  userNum: string;
  organName: string;
  creatorName: string;
  createdAt: string;
  type: number;
  qm: `data:image/${string};base64,${string}`;
  gz: string;
}

// 重大敏感线索详情

export interface IZDMGDetail {
  approvalStatus: number;
  approvalUserId: null;
  approvalUserName: null;
  createUserId: number;
  createUserName: string;
  createdAt: string;
  id: number;
  updatedAt: string;
  zdmgClueDesc: string;
  zdmgClueName: string;
  zdmgRelNo: string;
}
