// hooks/usePaginatedList.ts
import { ref } from 'vue';

interface UsePaginatedListOptions<T, P, E> {
  getList?: (res: P) => T[];
  getTotal?: (res: P) => number;
  getExtra?: (res: P) => E;
  defaultParams?: Record<string, any>;
}

export function usePaginatedList<T = any, P = any, E = any>(apiFn: (params: Record<string, any>) => Promise<P>, options: UsePaginatedListOptions<T, P, E> = {}) {
  const list = ref<T[]>([]);
  const page = ref(3);
  const pageSize = ref(10);
  const total = ref(0);
  const extra = ref<E | null>(null);
  const loading = ref(false);
  const initialLoading = ref(true);
  const loadMoreStatus = ref<'incomplete' | 'loading' | 'complete' | 'error'>('incomplete');
  const filterParams = ref({ ...(options.defaultParams || {}) });

  const getList = options.getList || ((res: any) => res.list || []);
  const getTotal = options.getTotal || ((res: any) => res.total || 0);
  const getExtra =
    options.getExtra ||
    ((res: any) => {
      const { list, total, ...rest } = res || {};
      return rest;
    });

  const fetchList = async (isRefresh = false) => {
    if (loading.value || loadMoreStatus.value === 'loading') return;
    loading.value = true;

    const currentPage = isRefresh ? 1 : page.value;

    try {
      const res = await apiFn({
        page: currentPage,
        page_size: pageSize.value,
        ...filterParams.value
      });

      const extractedList = getList(res);
      const extractedTotal = getTotal(res);
      const extractedExtra = getExtra(res);

      if (isRefresh) {
        list.value = extractedList;
        page.value = 2;
      } else {
        list.value.push(...extractedList);
        page.value += 1;
      }

      total.value = extractedTotal;
      extra.value = extractedExtra;

      loadMoreStatus.value = list.value.length >= total.value ? 'complete' : 'incomplete';
    } catch (e) {
      loadMoreStatus.value = 'error';
    } finally {
      loading.value = false;
      if (initialLoading.value) {
        initialLoading.value = false;
      }
    }
  };

  const refresh = () => fetchList(true);

  const loadMore = () => {
    if (loadMoreStatus.value === 'incomplete') fetchList(false);
  };

  const setParams = (params: Record<string, any>) => {
    filterParams.value = { ...params };
    refresh();
  };

  return {
    list,
    total,
    loading,
    initialLoading,
    extra,
    loadMoreStatus,
    refresh,
    loadMore,
    setParams,
    filterParams
  };
}
