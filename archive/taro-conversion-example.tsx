// Taro 版本示例：岩场详情页
// 对比原生小程序 pages/crag-detail/crag-detail.js

import { useState, useEffect } from 'react';
import Taro from '@tarojs/taro';
import { View, Text, ScrollView } from '@tarojs/components';
import './crag-detail.scss';

// 引入 API（需要转换 utils/api.js）
import api from '../../utils/api';

export default function CragDetail() {
  const [cragId, setCragId] = useState('');
  const [crag, setCrag] = useState({});
  const [area, setArea] = useState({});
  const [sectors, setSectors] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [currentSectorIndex, setCurrentSectorIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  // 页面加载
  useEffect(() => {
    const instance = Taro.getCurrentInstance();
    const { cragId: id } = instance.router.params;

    if (!id) {
      Taro.showToast({ title: '参数错误', icon: 'none' });
      setTimeout(() => Taro.navigateBack(), 1500);
      return;
    }

    setCragId(id);
    loadData(id);
  }, []);

  // 加载数据
  const loadData = async (id) => {
    try {
      Taro.showLoading({ title: '加载中...' });

      // 1. 加载岩场详情
      const cragRes = await api.getCrag(id);
      const cragData = cragRes.data;

      if (!cragData) {
        throw new Error('岩场不存在');
      }

      // 2. 加载区域信息
      const areasRes = await api.getAreas();
      const areaData = areasRes.data.find(a => a.id === cragData.areaId) || {};

      // 3. 判断是否有场地分区
      if (cragData.hasSectors) {
        const sectorsRes = await api.getSectors(id);
        const sectorsData = sectorsRes.data || [];

        if (sectorsData.length > 0) {
          // 加载第一个场地的路线
          const routesRes = await api.getRoutesBySector(sectorsData[0].id);
          const routesData = routesRes.data || [];

          setCrag(cragData);
          setArea(areaData);
          setSectors(sectorsData);
          setRoutes(routesData);
          setCurrentSectorIndex(0);
        } else {
          // 场地列表为空，直接加载岩场的路线
          const routesRes = await api.getRoutesByCrag(id);
          const routesData = routesRes.data || [];

          setCrag(cragData);
          setArea(areaData);
          setSectors([]);
          setRoutes(routesData);
        }
      } else {
        // 无场地分区 → 直接加载岩场的所有路线
        const routesRes = await api.getRoutesByCrag(id);
        const routesData = routesRes.data || [];

        setCrag(cragData);
        setArea(areaData);
        setSectors([]);
        setRoutes(routesData);
      }

      setLoading(false);
      Taro.setNavigationBarTitle({ title: cragData.name || '岩场详情' });
      Taro.hideLoading();
    } catch (error) {
      console.error('加载数据失败:', error);
      Taro.hideLoading();
      Taro.showToast({ title: '加载失败', icon: 'none' });
      setLoading(false);
    }
  };

  // 场地 Tab 切换
  const handleSectorTabTap = async (index) => {
    if (index === currentSectorIndex) return;

    try {
      Taro.showLoading({ title: '加载中...' });

      const sectorId = sectors[index].id;
      const routesRes = await api.getRoutesBySector(sectorId);
      const routesData = routesRes.data || [];

      setCurrentSectorIndex(index);
      setRoutes(routesData);

      Taro.hideLoading();
    } catch (error) {
      console.error('加载路线失败:', error);
      Taro.hideLoading();
      Taro.showToast({ title: '加载失败', icon: 'none' });
    }
  };

  // 点击路线卡片
  const handleRouteTap = (routeId) => {
    Taro.showToast({ title: '路线详情页开发中', icon: 'none' });
  };

  // 下载离线数据
  const handleDownload = () => {
    Taro.showModal({
      title: '下载离线数据',
      content: `确定要下载 ${crag.name} 的离线数据吗？`,
      confirmText: '下载',
      success: (res) => {
        if (res.confirm) {
          Taro.showLoading({ title: '下载中...' });
          setTimeout(() => {
            Taro.hideLoading();
            Taro.showToast({ title: '下载成功', icon: 'success' });
            setCrag({ ...crag, offline: true });
          }, 2000);
        }
      }
    });
  };

  return (
    <View className="crag-detail-page">
      {/* 岩场信息卡片 */}
      <View className="crag-info-card">
        <View className="crag-header">
          <Text className="crag-name">{crag.name}</Text>
          <View className="crag-location">
            <Text className="location-icon">📍</Text>
            <Text className="location-text">{area.name}</Text>
          </View>
        </View>

        <View className="crag-stats">
          <View className="stat-item">
            <Text className="stat-value">{crag.routeCount || 0}</Text>
            <Text className="stat-label">条路线</Text>
          </View>
          <View className="stat-item">
            <Text className="stat-value">
              {crag.difficulty?.min || '-'} ~ {crag.difficulty?.max || '-'}
            </Text>
            <Text className="stat-label">难度范围</Text>
          </View>
          <View className="stat-item">
            <Text className="stat-value">{crag.checkInCount || 0}</Text>
            <Text className="stat-label">打卡</Text>
          </View>
        </View>

        <View className="action-buttons">
          <View className="btn-download" onClick={handleDownload}>
            <Text className="btn-text">
              {crag.offline ? '✓ 已离线' : '↓ 离线下载'}
            </Text>
          </View>
        </View>
      </View>

      {/* 场地 Tabs（仅当有场地时显示）*/}
      {sectors.length > 0 && (
        <View className="sector-tabs">
          <ScrollView scrollX className="tabs-scroll">
            {sectors.map((sector, index) => (
              <View
                key={sector.id}
                className={`tab-item ${currentSectorIndex === index ? 'active' : ''}`}
                onClick={() => handleSectorTabTap(index)}
              >
                <Text className="tab-text">{sector.name}</Text>
                <Text className="tab-count">{sector.routeCount}条</Text>
              </View>
            ))}
          </ScrollView>
        </View>
      )}

      {/* 路线列表 */}
      <View className="routes-section">
        <View className="section-title">
          <Text>路线列表</Text>
          <Text className="route-count">共 {routes.length} 条</Text>
        </View>

        <View className="routes-list">
          {routes.map((route) => (
            <View
              key={route.id}
              className="route-card"
              onClick={() => handleRouteTap(route.id)}
            >
              <View className="route-header">
                <Text className="route-name">{route.name}</Text>
                <View className={`difficulty-badge grade-${route.difficulty?.grade || '5'}`}>
                  <Text className="difficulty-text">{route.difficulty?.display || '-'}</Text>
                </View>
              </View>
              <View className="route-meta">
                <Text className="route-type">{route.type}</Text>
                <Text className="route-separator">•</Text>
                <Text className="route-length">{route.length}m</Text>
                {route.bolts && (
                  <>
                    <Text className="route-separator">•</Text>
                    <Text className="route-bolts">{route.bolts}个挂片</Text>
                  </>
                )}
              </View>
            </View>
          ))}
        </View>

        {routes.length === 0 && !loading && (
          <View className="empty-state">
            <Text className="empty-text">暂无路线数据</Text>
          </View>
        )}
      </View>
    </View>
  );
}
