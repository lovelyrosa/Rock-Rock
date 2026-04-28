/**
 * 🎯 红点小程序 - 简化版岩场详情页
 *
 * 这是一个最小化的示例，演示场地tabs核心功能
 * 适合在Taro Playground中快速测试
 *
 * 使用方法：
 * 1. 访问 https://taro-playground.jd.com/
 * 2. 创建新的React项目
 * 3. 复制本文件内容到 src/pages/index/index.jsx
 * 4. 右侧即可看到效果
 */

import { useState } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import './index.scss';

export default function SimpleCragDetail() {
  // 模拟数据（直接内嵌，无需额外文件）
  const mockCrag = {
    name: '天门山',
    area: '白河',
    routeCount: 156,
    difficulty: { min: '5.7', max: '5.13' },
    checkInCount: 234,
    hasSectors: true  // ⭐ 关键：控制是否显示tabs
  };

  const mockSectors = [
    { id: 's1', name: '石头场', routeCount: 45 },
    { id: 's2', name: 'A区', routeCount: 28 },
    { id: 's3', name: 'B区', routeCount: 52 },
    { id: 's4', name: '抱石区', routeCount: 31 }
  ];

  const mockRoutes = {
    s1: [
      { id: 'r1', name: '彩虹墙', difficulty: '5.11a', length: 25, bolts: 8 },
      { id: 'r2', name: '龙脊', difficulty: '5.10c', length: 30, bolts: 10 }
    ],
    s2: [
      { id: 'r3', name: '入门线', difficulty: '5.7', length: 15, bolts: 5 }
    ],
    s3: [
      { id: 'r4', name: '挑战者', difficulty: '5.12a', length: 35, bolts: 12 }
    ],
    s4: [
      { id: 'r5', name: '抱石V5', difficulty: 'V5', length: 5, bolts: 0 }
    ]
  };

  // State
  const [currentSectorIndex, setCurrentSectorIndex] = useState(0);
  const [routes, setRoutes] = useState(mockRoutes.s1);

  // ⭐ 核心功能：Tab切换
  const handleTabClick = (index) => {
    setCurrentSectorIndex(index);
    const sectorId = mockSectors[index].id;
    setRoutes(mockRoutes[sectorId]);
  };

  return (
    <View className="page">
      {/* 岩场信息 */}
      <View className="crag-card">
        <Text className="crag-name">{mockCrag.name}</Text>
        <Text className="crag-area">📍 {mockCrag.area}</Text>

        <View className="stats">
          <View className="stat">
            <Text className="stat-value">{mockCrag.routeCount}</Text>
            <Text className="stat-label">条路线</Text>
          </View>
          <View className="stat">
            <Text className="stat-value">
              {mockCrag.difficulty.min}~{mockCrag.difficulty.max}
            </Text>
            <Text className="stat-label">难度</Text>
          </View>
          <View className="stat">
            <Text className="stat-value">{mockCrag.checkInCount}</Text>
            <Text className="stat-label">打卡</Text>
          </View>
        </View>
      </View>

      {/* ⭐ 场地Tabs - 仅当hasSectors=true时显示 */}
      {mockCrag.hasSectors && (
        <View className="tabs-section">
          <Text className="section-title">场地分区</Text>
          <ScrollView scrollX className="tabs">
            {mockSectors.map((sector, index) => (
              <View
                key={sector.id}
                className={`tab ${currentSectorIndex === index ? 'active' : ''}`}
                onClick={() => handleTabClick(index)}
              >
                <Text className="tab-name">{sector.name}</Text>
                <Text className="tab-count">{sector.routeCount}条</Text>
              </View>
            ))}
          </ScrollView>
        </View>
      )}

      {/* 路线列表 */}
      <View className="routes-section">
        <Text className="section-title">
          路线列表 ({routes.length}条)
        </Text>

        {routes.map((route) => (
          <View key={route.id} className="route-card">
            <View className="route-header">
              <Text className="route-name">{route.name}</Text>
              <View className="difficulty-badge">
                <Text className="difficulty-text">{route.difficulty}</Text>
              </View>
            </View>
            <Text className="route-meta">
              {route.length}m · {route.bolts}个挂片
            </Text>
          </View>
        ))}
      </View>

      {/* 说明文字 */}
      <View className="info-box">
        <Text className="info-title">💡 核心功能说明</Text>
        <Text className="info-text">
          1. 点击上方的场地tabs（石头场/A区/B区/抱石区）
        </Text>
        <Text className="info-text">
          2. 下方的路线列表会动态切换
        </Text>
        <Text className="info-text">
          3. 将 mockCrag.hasSectors 改为 false，tabs会隐藏
        </Text>
      </View>
    </View>
  );
}
