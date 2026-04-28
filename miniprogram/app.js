// app.js
App({
  onLaunch() {
    console.log('红点小程序启动');

    // 检查本地存储
    this.checkLocalStorage();

    // 获取系统信息
    this.getSystemInfo();
  },

  checkLocalStorage() {
    // 检查是否有缓存的区域数据
    const cachedAreas = wx.getStorageSync('cached_areas');
    if (!cachedAreas) {
      console.log('首次启动，无缓存数据');
    } else {
      console.log('发现缓存数据');
    }
  },

  getSystemInfo() {
    wx.getSystemInfo({
      success: (res) => {
        this.globalData.systemInfo = res;
        console.log('系统信息:', res);
      }
    });
  },

  globalData: {
    systemInfo: null,
    userInfo: null,
    // API配置（开发阶段使用模拟数据）
    apiBase: 'http://localhost:3000/api',
    useMockData: true  // 是否使用模拟数据
  }
});
