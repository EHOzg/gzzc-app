import { getApprovalList } from './index';
import type { _data, param } from './type';

export const approvalListAdapter = {
  api: getApprovalList,
  getList: (res: _data) => res.list,
  getTotal: (res: _data) => res.total_rows,
  getExtra: (res: _data) => ({
    pending_approval: res.pending_approval,
    total_pages: res.total_pages,
    approved: res.approved,
    my_submit: res.my_submit
  }),
  defaultParams: {} as Partial<param>
};
