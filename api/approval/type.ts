export interface param {
  approval_status: string;
  approval_type: string;
  page: 1;
  page_size: 10;
  submitter: string;
}
export type Info = {
  approval_time: string;
  approver_name: string;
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
  category: number;
  created_at: string;
  creator_name: string;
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
};
