// hooks/useApproverSelector.ts
import { ref, onMounted, onUnmounted } from 'vue';
import eventBus from '@/utils/eventBus';
import type { ApprovalUser } from '@/api/common/type';

export function useApproverSelector() {
  const selectedUsers = ref<ApprovalUser[]>([]);

  const toggleUser = (user: ApprovalUser) => {
    const idx = selectedUsers.value.findIndex((u) => u.id === user.id);
    if (idx > -1) {
      selectedUsers.value.splice(idx, 1);
    } else {
      selectedUsers.value.push(user);
    }
  };

  const isSelected = (id: number) => {
    return selectedUsers.value.some((u) => u.id === id);
  };

  const handleIncoming = (users: ApprovalUser[]) => {
    selectedUsers.value = [...users];
  };

  // 监听全局事件，适用于回显
  onMounted(() => {
    eventBus.on('approval:select-approvers', handleIncoming);
  });

  onUnmounted(() => {
    eventBus.off('approval:select-approvers', handleIncoming);
  });

  // 导出
  return {
    selectedUsers,
    toggleUser,
    isSelected,
    emitSelected: () => {
      eventBus.emit('approval:select-approvers', selectedUsers.value);
    }
  };
}
