// stores/approvalStore.ts
import { defineStore } from 'pinia';
import { _data } from '@/api/approval/type';

type ApprovalExtra = Omit<_data, 'list' | 'total_rows'>;

export const useApprovalStore = defineStore('approval', {
  state: () => ({
    extra: null as ApprovalExtra | null
  }),
  actions: {
    setExtra(data: ApprovalExtra) {
      console.log('data', data);
      this.extra = data;
    }
  }
});
