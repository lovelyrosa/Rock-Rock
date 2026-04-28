// pages/area-detail/area-detail.js
import api from '../../utils/api.js';

Page({
  data: {
    areaId: '',
    area: {},
    crags: [],
    filteredCrags: [],
    currentFilter: 'all',
    loading: true
  },

  onLoad(options) {
    const { areaId } = options;
    if (!areaId) {
      wx.showToast({
        title: '参数错误',
        icon: 'none'
      });
      setTimeout(() => {
        wx.navigateBack();
      }, 1500);
      return;
    }

    this.setData({ areaId });
    this.loadData();
  },

  /**
   * 加载数据
   */
  async loadData() {
    try {
      wx.showLoading({ title: '加载中...' });

      // 加载区域信息
      const areasRes = await api.getAreas();
      const area = areasRes.data.find(a => a.id === this.data.areaId) || {};

      // 加载岩场列表
      const cragsRes = await api.getCragsByArea(this.data.areaId);
      const crags = cragsRes.data || [];

      this.setData({
        area,
        crags,
        filteredCrags: crags,
        loading: false
      });

      // 设置页面标题
      wx.setNavigationBarTitle({
        title: area.name || '区域详情'
      });

      wx.hideLoading();
    } catch (error) {
      console.error('加载数据失败:', error);
      wx.hideLoading();
      wx.showToast({
        title: '加载失败',
        icon: 'none'
      });
      this.setData({ loading: false });
    }
  },

  /**
   * 筛选切换
   */
  onFilterTap(e) {
    const filter = e.currentTarget.dataset.filter;
    let filteredCrags = this.data.crags;

    if (filter === 'offline') {
      filteredCrags = this.data.crags.filter(c => c.offline);
    } else if (filter === 'favorite') {
      // TODO: 实现收藏筛选
      filteredCrags = [];
    }

    this.setData({
      currentFilter: filter,
      filteredCrags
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
   * 下拉刷新
   */
  onPullDownRefresh() {
    this.loadData().then(() => {
      wx.stopPullDownRefresh();
    });
  },

  /**
   * 分享
   */
  onShareAppMessage() {
    return {
      title: `${this.data.area.name} - ${this.data.crags.length}个岩场`,
      path: `/pages/area-detail/area-detail?areaId=${this.data.areaId}`
    };
  }
});
