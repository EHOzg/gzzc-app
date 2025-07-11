export interface param {
  iv: string;
  login_id: string;
  password: string;
  token: string;
  user_id: string;
}

export interface User {
  id: number;
  phone: string;
  tag: string;
  avatar: string;
  deptType: number;
  user_id: string;
  user_name: string;
  user_num: string;
  login_id: string;
  id_card: string;
  organization_id: number;
  organization_mame: string;
  organization_path: string;
  org_id: string;
  user_type: number;
  created_at: string;
  updated_at: string;
  organ_id: number;
  organ_name: string;
  organ_path: string;
  approver_usercode: string;
  approver_idcard: string;
  approver_name: string;
}

export interface _data {
  user: User;
  token: string;
}
