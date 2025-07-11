import type { ApprovalUser } from '@/api/common/type';

export interface EventMap {
  'approval:select-approvers': (selectedUsers: ApprovalUser[]) => void;
}
