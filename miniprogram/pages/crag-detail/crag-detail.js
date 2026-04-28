// pages/crag-detail/crag-detail.js
import api from '../../utils/api.js';

Page({
  data: {
    cragId: '',
    crag: {},
    area: {},
    sectors: [],
    routes: [],
    currentSectorIndex: 0,
    loading: true
  },

  onLoad(options) {
    const { cragId } = options;
    if (!cragId) {
      wx.showToast({
        title: '参数错误',
        icon: 'none'
      });
      setTimeout(() => {
        wx.navigateBack();
      }, 1500);
      return;
    }

    this.setData({ cragId });
    this.loadData();
  },

  /**
   * 加载数据
   */
  async loadData() {
    try {
      wx.showLoading({ title: '加载中...' });

      // 1. 加载岩场详情
      const cragRes = await api.getCrag(this.data.cragId);
      const crag = cragRes.data;

      if (!crag) {
        throw new Error('岩场不存在');
      }

      // 2. 加载区域信息（用于显示）
      const areasRes = await api.getAreas();
      const area = areasRes.data.find(a => a.id === crag.areaId) || {};

      // 3. 判断是否有场地分区
      if (crag.hasSectors) {
        // 有场地分区 → 加载场地列表和第一个场地的路线
        const sectorsRes = await api.getSectors(this.data.cragId);
        const sectors = sectorsRes.data || [];

        if (sectors.length > 0) {
          // 加载第一个场地的路线
          const routesRes = await api.getRoutesBySector(sectors[0].id);
          const routes = routesRes.data || [];

          this.setData({
            crag,
            area,
            sectors,
            routes,
            currentSectorIndex: 0,
            loading: false
          });
        } else {
          // 场地列表为空，直接加载岩场的路线
          const routesRes = await api.getRoutesByCrag(this.data.cragId);
          const routes = routesRes.data || [];

          this.setData({
            crag,
            area,
            sectors: [],
            routes,
            loading: false
          });
        }
      } else {
        // 无场地分区 → 直接加载岩场的所有路线
        const routesRes = await api.getRoutesByCrag(this.data.cragId);
        const routes = routesRes.data || [];

        this.setData({
          crag,
          area,
          sectors: [],
          routes,
          loading: false
        });
      }

      // 设置页面标题
      wx.setNavigationBarTitle({
        title: crag.name || '岩场详情'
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
   * 场地Tab切换
   */
  async onSectorTabTap(e) {
    const index = e.currentTarget.dataset.index;

    // 如果点击的是当前tab，不重复加载
    if (index === this.data.currentSectorIndex) {
      return;
    }

    try {
      wx.showLoading({ title: '加载中...' });

      const sectorId = this.data.sectors[index].id;

      // 加载该场地的路线
      const routesRes = await api.getRoutesBySector(sectorId);
      const routes = routesRes.data || [];

      this.setData({
        currentSectorIndex: index,
        routes
      });

      wx.hideLoading();
    } catch (error) {
      console.error('加载路线失败:', error);
      wx.hideLoading();
      wx.showToast({
        title: '加载失败',
        icon: 'none'
      });
    }
  },

  /**
   * 点击路线卡片
   */
  onRouteTap(e) {
    const routeId = e.currentTarget.dataset.id;
    wx.showToast({
      title: '路线详情页开发中',
      icon: 'none'
    });
    // TODO: 跳转到路线详情页
    // wx.navigateTo({
    //   url: `/pages/route-detail/route-detail?routeId=${routeId}`
    // });
  },

  /**
   * 下载岩场离线数据
   */
  onDownloadTap() {
    wx.showModal({
      title: '下载离线数据',
      content: `确定要下载 ${this.data.crag.name} 的离线数据吗？`,
      confirmText: '下载',
      success: (res) => {
        if (res.confirm) {
          wx.showLoading({ title: '下载中...' });

          // TODO: 实现离线数据下载
          setTimeout(() => {
            wx.hideLoading();
            wx.showToast({
              title: '下载成功',
              icon: 'success'
            });

            // 更新离线状态
            this.setData({
              'crag.offline': true
            });
          }, 2000);
        }
      }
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
      title: `${this.data.crag.name} - ${this.data.crag.routeCount}条路线`,
      path: `/pages/crag-detail/crag-detail?cragId=${this.data.cragId}`,
      imageUrl: this.data.crag.images ? this.data.crag.images[0] : ''
    };
  }
});
