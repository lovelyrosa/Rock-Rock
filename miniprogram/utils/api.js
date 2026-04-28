// API 请求工具
const app = getApp();

// 模拟数据（开发阶段使用）
import mockData from './mockData.js';

/**
 * 发送HTTP请求
 */
function request(url, method = 'GET', data = {}) {
  return new Promise((resolve, reject) => {
    // 开发阶段使用模拟数据
    if (app.globalData.useMockData) {
      setTimeout(() => {
        const mockResponse = getMockData(url, method, data);
        if (mockResponse) {
          resolve(mockResponse);
        } else {
          reject({ message: '模拟数据未找到' });
        }
      }, 300); // 模拟网络延迟
      return;
    }

    // 生产环境使用真实API
    wx.request({
      url: `${app.globalData.apiBase}${url}`,
      method,
      data,
      header: {
        'Content-Type': 'application/json'
      },
      success: (res) => {
        if (res.statusCode === 200) {
          resolve(res.data);
        } else {
          reject(res);
        }
      },
      fail: (err) => {
        reject(err);
      }
    });
  });
}

/**
 * 获取模拟数据
 */
function getMockData(url, method, data) {
  // 区域相关
  if (url === '/areas' && method === 'GET') {
    return mockData.areas;
  }

  if (url.startsWith('/areas/') && url.endsWith('/crags')) {
    const areaId = url.split('/')[2];
    return mockData.getCragsByArea(areaId);
  }

  if (url.startsWith('/areas/') && url.split('/').length === 3) {
    const areaId = url.split('/')[2];
    return {
      data: mockData.areas.data.find((area) => area.id === areaId) || null
    };
  }

  // 岩场相关
  if (url.startsWith('/crags/') && url.split('/').length === 3) {
    const cragId = url.split('/')[2];
    return mockData.getCrag(cragId);
  }

  if (url.includes('/crags/') && url.endsWith('/sectors')) {
    const cragId = url.split('/')[2];
    return mockData.getSectors(cragId);
  }

  if (url.includes('/crags/') && url.endsWith('/routes')) {
    const cragId = url.split('/')[2];
    return mockData.getRoutesByCrag(cragId);
  }

  // 场地相关
  if (url.includes('/sectors/') && url.endsWith('/routes')) {
    const sectorId = url.split('/')[2];
    return mockData.getRoutesBySector(sectorId);
  }

  return null;
}

/**
 * 获取所有区域
 */
export function getAreas() {
  return request('/areas');
}

/**
 * 获取区域详情
 */
export function getArea(areaId) {
  return request(`/areas/${areaId}`);
}

/**
 * 获取区域下的岩场列表
 */
export function getCragsByArea(areaId) {
  return request(`/areas/${areaId}/crags`);
}

/**
 * 获取岩场详情
 */
export function getCrag(cragId) {
  return request(`/crags/${cragId}`);
}

/**
 * 获取岩场的场地列表
 */
export function getSectors(cragId) {
  return request(`/crags/${cragId}/sectors`);
}

/**
 * 获取岩场的路线列表（无场地分区）
 */
export function getRoutesByCrag(cragId) {
  return request(`/crags/${cragId}/routes`);
}

/**
 * 获取场地的路线列表
 */
export function getRoutesBySector(sectorId) {
  return request(`/sectors/${sectorId}/routes`);
}

/**
 * 获取路线详情
 */
export function getRoute(routeId) {
  return request(`/routes/${routeId}`);
}

export default {
  getAreas,
  getArea,
  getCragsByArea,
  getCrag,
  getSectors,
  getRoutesByCrag,
  getRoutesBySector,
  getRoute
};
