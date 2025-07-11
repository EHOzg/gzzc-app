import { computed, ref, Ref } from 'vue';

/**
 * 通用的多选勾选逻辑管理 Hook，用于实现列表项的全选、反选、单选勾选状态控制。
 *
 * @template T - 列表项的数据类型。
 * @param {T[]} sourceList - 原始数据列表。
 * @param {(item: T) => string | number} getKey - 提供列表项的唯一 key 的函数。
 * @returns {{
 *   checkedKeys: Ref<Set<string | number>>;
 *   checkedList: ComputedRef<T[]>;
 *   isAllSelected: ComputedRef<boolean>;
 *   toggleAll: (val?: boolean) => void;
 *   toggleItem: (item: T, val?: boolean) => void;
 *   isChecked: (item: T) => boolean;
 * }} - 勾选状态和操作方法集合。
 */
export function useCheckboxList<T>(sourceList: Ref<T[]>, getKey: (item: T) => string | number) {
  // console.log('sourceList', sourceList);
  /**
   * 当前已勾选项的唯一 key 集合。
   */
  const checkedKeys = ref<Set<string | number>>(new Set());

  /**
   * 是否已全选。
   */
  const isAllSelected = computed(() => {
    // console.log('sourceList', sourceList.value);
    return sourceList.value.length > 0 && checkedKeys.value.size === sourceList.value.length;
  });

  /**
   * 全选或取消全选。
   *
   * @param {boolean} [val] - 如果为 true 则全选，false 则取消全选。若不传，则取当前相反状态。
   */
  const toggleAll = (val?: boolean) => {
    // console.log('val', val);
    if (val === undefined) val = !isAllSelected.value;
    if (val) {
      // console.log('sourceList', sourceList);
      checkedKeys.value = new Set(sourceList.value.map(getKey));
    } else {
      checkedKeys.value.clear();
    }
  };

  /**
   * 切换某一项的勾选状态。
   *
   * @param {T} item - 当前操作项。
   * @param {boolean} [val] - 若为 true 表示勾选，false 表示取消。默认取当前状态的相反值。
   */
  const toggleItem = (item: T, val?: boolean) => {
    const key = getKey(item);
    const has = checkedKeys.value.has(key);
    if (val === undefined) val = !has;
    if (val) {
      checkedKeys.value.add(key);
    } else {
      checkedKeys.value.delete(key);
    }
  };

  /**
   * 某一项是否已勾选。
   *
   * @param {T} item - 检查的列表项。
   * @returns {boolean} - 是否已勾选。
   */
  const isChecked = (item: T): boolean => {
    // console.log('item id:', getKey(item));
    // console.log('checkedKeys:', [...checkedKeys.value]);
    // console.log('has:', checkedKeys.value.has(getKey(item)));
    return checkedKeys.value.has(getKey(item));
  };

  /**
   * 当前勾选的完整列表项集合。
   */
  const checkedList = computed(() => {
    const set = checkedKeys.value;
    return sourceList.value.filter((item) => set.has(getKey(item)));
  });

  /**
   * 清空所有勾选项。
   */
  const clear = () => {
    checkedKeys.value.clear();
  };

  /**
   * 反选操作。
   */
  const reverse = () => {
    const next = new Set<string | number>();
    sourceList.value.forEach((item) => {
      const key = getKey(item);
      if (!checkedKeys.value.has(key)) {
        next.add(key);
      }
    });
    checkedKeys.value = next;
  };

  return {
    checkedKeys,
    checkedList,
    isAllSelected,
    toggleAll,
    toggleItem,
    isChecked,
    clear,
    reverse
  };
}
