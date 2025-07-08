import { ref } from 'vue';
import type { TabOption } from 'sard-uniapp';

/**
 * 用于支持 ScrollView 中锚点滚动和 Tab 同步切换的组合式函数。
 * @param {TabOption[]} initialTabList - 初始 tab 列表
 */
export function useScrollTabs(initialTabList: TabOption[]) {
  const current = ref(0); // 当前激活 tab 索引
  const scrollTarget = ref(''); // 当前滚动目标 ID，用于 scroll-into-view
  const isScrollingToTarget = ref(false); // 是否由点击 tab 引起滚动
  const tabList = ref(initialTabList); // tab 配置列表

  /** tab 切换触发锚点滚动 */
  const onTabChange = (index: number) => {
    if (index === current.value) return;

    current.value = index;
    scrollTarget.value = `section-${index}`;
    isScrollingToTarget.value = true;

    setTimeout(() => {
      isScrollingToTarget.value = false;
    }, 400); // scroll-with-animation 动画完成后恢复监听
  };

  /** 滚动时判断当前处于哪个 section */
  const onScroll = (event: any) => {
    if (isScrollingToTarget.value) return;

    const scrollTop = event.detail.scrollTop;
    console.log('scrollTop', scrollTop);
    const baseLine = scrollTop + 200; // 设置参考线位置（例如距离顶部 200px）

    uni
      .createSelectorQuery()
      .selectAll('.section')
      .boundingClientRect((rects) => {
        if (!Array.isArray(rects)) return;

        let activeIndex = 0;

        for (let i = 0; i < rects.length; i++) {
          const rect = rects[i];
          console.log('rect', rect);
          if (rect.top <= baseLine) {
            activeIndex = i;
          }
        }

        if (current.value !== activeIndex) {
          current.value = activeIndex;
        }
      })
      .exec();
  };

  return {
    current,
    scrollTarget,
    tabList,
    onTabChange,
    onScroll
  };
}
