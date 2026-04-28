// pages/index/index.js
import api from '../../utils/api.js';

const AREA_TAGLINES = {
  baihe: '白河优先录入，适合作为 MVP 主线区域',
  changping: '近郊训练友好，适合周末短途出发',
  huairou: '峡谷线路和自然岩壁正在持续补充',
  mentougou: '西部区域资料整理中，后续补足图片与导航'
};

const TYPE_LABELS = {
  sport: '运动攀',
  trad: '传统攀',
  boulder: '抱石'
};

function getTypeLabels(types = []) {
  return types.map((type) => TYPE_LABELS[type] || type).slice(0, 2);
}

function buildSummary(areas, cragGroups) {
  const plannedCragCount = areas.reduce((sum, area) => sum + (area.cragCount || 0), 0);
  const loadedCragCount = cragGroups.reduce((sum, group) => sum + group.length, 0);
  const routeCount = cragGroups.reduce((sum, group) => {
    return sum + group.reduce((groupSum, crag) => groupSum + (crag.routeCount || 0), 0);
  }, 0);

  return {
    areaCount: areas.length,
    loadedCragCount,
    plannedCragCount,
    routeCount,
    progressText: `北京 ${areas.length} 个区域中，已录入 ${loadedCragCount} 个岩场，覆盖约 ${routeCount} 条路线`
  };
}

function formatArea(area, crags = []) {
  const loadedCragCount = crags.length;
  const previewNames = crags.slice(0, 3).map((crag) => crag.name).join(' · ');
  const topRouteCount = crags.reduce((max, crag) => Math.max(max, crag.routeCount || 0), 0);

  return {
    ...area,
    loadedText: loadedCragCount > 0 ? `已录入 ${loadedCragCount}` : '待录入',
    tagline: AREA_TAGLINES[area.id] || '岩场资料整理中',
    routeSummary: topRouteCount > 0 ? `最高 ${topRouteCount} 条路线` : '路线资料整理中',
    previewText: previewNames || '路线、照片与到达方式仍在补充中'
  };
}

function formatCrag(crag, area) {
  const areaName = area ? area.name : '北京';
  const cityName = area && area.location ? area.location.city : '北京';
  const difficultyText = crag.difficulty && crag.difficulty.min && crag.difficulty.max
    ? `${crag.difficulty.min}-${crag.difficulty.max}`
    : '难度整理中';

  return {
    ...crag,
    areaName,
    areaColor: area && area.color ? area.color : '#F26634',
    locationText: `${areaName} · ${cityName}`,
    routeCountText: `${crag.routeCount || 0}条路线`,
    difficultyText,
    checkInText: crag.checkInCount ? `${crag.checkInCount}人打卡` : '等待打卡数据',
    statusText: crag.hasSectors ? `${crag.sectorCount || 0}个分区` : '整壁浏览',
    typeLabels: getTypeLabels(crag.types),
    description: crag.description || '路线、交通和图集资料正在补充中'
  };
}

function sortRecommendedCrags(a, b) {
  if ((b.rating || 0) !== (a.rating || 0)) {
    return (b.rating || 0) - (a.rating || 0);
  }

  if ((b.checkInCount || 0) !== (a.checkInCount || 0)) {
    return (b.checkInCount || 0) - (a.checkInCount || 0);
  }

  return (b.routeCount || 0) - (a.routeCount || 0);
}

Page({
  data: {
    areas: [],
    recommendedCrags: [],
    summary: {
      areaCount: 0,
      loadedCragCount: 0,
      plannedCragCount: 0,
      routeCount: 0,
      progressText: ''
    },
    loading: true
  },

  onLoad() {
    this.loadData();
  },

  /**
   * 加载首页数据
   */
  async loadData() {
    this.setData({ loading: true });
    wx.showLoading({ title: '加载中...' });

    try {
      const areasRes = await api.getAreas();
      const rawAreas = areasRes.data || [];

      const cragGroups = await Promise.all(
        rawAreas.map((area) => {
          return api.getCragsByArea(area.id)
            .then((res) => res.data || [])
            .catch(() => []);
        })
      );

      const areaMap = rawAreas.reduce((map, area) => {
        map[area.id] = area;
        return map;
      }, {});

      const areas = rawAreas.map((area, index) => formatArea(area, cragGroups[index]));
      const allCrags = cragGroups.reduce((list, group) => list.concat(group), []);
      const recommendedCrags = allCrags
        .slice()
        .sort(sortRecommendedCrags)
        .slice(0, 4)
        .map((crag) => formatCrag(crag, areaMap[crag.areaId]));
      const summary = buildSummary(rawAreas, cragGroups);

      this.setData({
        areas,
        recommendedCrags,
        summary,
        loading: false
      });
    } catch (error) {
      console.error('加载首页数据失败:', error);
      wx.showToast({
        title: '加载失败',
        icon: 'none'
      });
      this.setData({ loading: false });
    } finally {
      wx.hideLoading();
    }
  },

  /**
   * 点击区域卡片
   */
  onAreaTap(e) {
    const areaId = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/area-detail/area-detail?areaId=${areaId}`
    });
  },

  /**
   * 点击岩场卡片
   */
  onCragTap(e) {
    const cragId = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/crag-detail/crag-detail?cragId=${cragId}`
    });
  },

  /**
   * 点击搜索入口
   */
  onSearchTap() {
    wx.showToast({
      title: '搜索页下一步补齐',
      icon: 'none'
    });
  },

  /**
   * 下拉刷新
   */
  async onPullDownRefresh() {
    await this.loadData();
    wx.stopPullDownRefresh();
  }
});
