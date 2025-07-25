// stores/approvalStore.ts
import { defineStore } from 'pinia';
import { _data, approvalType } from '@/api/approval/type';
import { getApprovalType } from '@/api/approval';

type ApprovalExtra = Omit<_data, 'list' | 'total_rows'>;

export const useApprovalStore = defineStore('approval', {
  state: () => ({
    extra: null as ApprovalExtra | null,
    approvalTypes: [] as approvalType[],
    loaded: false
  }),
  actions: {
    setExtra(data: ApprovalExtra) {
      this.extra = data;
    },
    async fetchApprovalTypes() {
      if (this.loaded) return;
      this.approvalTypes = await getApprovalType({ type: 'approval_type' });
      this.loaded = true;
    }
  }
});
