import { useState } from "react";
import "./styles.css";

// 类型定义
interface Sector {
  id: string;
  name: string;
  routeCount: number;
}

interface Route {
  id: string;
  name: string;
  difficulty: string;
  length: number;
  bolts: number;
}

export default function App() {
  // 模拟数据
  const mockCrag = {
    name: "天门山",
    area: "白河",
    routeCount: 156,
    difficulty: { min: "5.7", max: "5.13" },
    checkInCount: 234,
    hasSectors: true // ⭐ 关键：控制是否显示tabs
  };

  const mockSectors: Sector[] = [
    { id: "s1", name: "石头场", routeCount: 45 },
    { id: "s2", name: "A区", routeCount: 28 },
    { id: "s3", name: "B区", routeCount: 52 },
    { id: "s4", name: "抱石区", routeCount: 31 }
  ];

  const mockRoutes: Record<string, Route[]> = {
    s1: [
      { id: "r1", name: "彩虹墙", difficulty: "5.11a", length: 25, bolts: 8 },
      { id: "r2", name: "龙脊", difficulty: "5.10c", length: 30, bolts: 10 }
    ],
    s2: [
      { id: "r3", name: "入门线", difficulty: "5.7", length: 15, bolts: 5 },
      { id: "r4", name: "新手墙", difficulty: "5.8", length: 18, bolts: 6 }
    ],
    s3: [
      { id: "r5", name: "挑战者", difficulty: "5.12a", length: 35, bolts: 12 },
      { id: "r6", name: "勇士", difficulty: "5.11b", length: 28, bolts: 9 }
    ],
    s4: [
      { id: "r7", name: "抱石V5", difficulty: "V5", length: 5, bolts: 0 },
      { id: "r8", name: "抱石V3", difficulty: "V3", length: 4, bolts: 0 }
    ]
  };

  // State
  const [currentSectorIndex, setCurrentSectorIndex] = useState(0);
  const [routes, setRoutes] = useState<Route[]>(mockRoutes.s1);

  // ⭐ 核心功能：Tab切换
  const handleTabClick = (index: number) => {
    console.log(`🔄 切换到: ${mockSectors[index].name}`);
    setCurrentSectorIndex(index);
    const sectorId = mockSectors[index].id;
    setRoutes(mockRoutes[sectorId]);
  };

  return (
    <div className="app">
      {/* 岩场信息卡片 */}
      <div className="crag-card">
        <h1 className="crag-name">{mockCrag.name}</h1>
        <p className="crag-area">📍 {mockCrag.area}</p>

        <div className="stats">
          <div className="stat">
            <div className="stat-value">{mockCrag.routeCount}</div>
            <div className="stat-label">条路线</div>
          </div>
          <div className="stat">
            <div className="stat-value">
              {mockCrag.difficulty.min}~{mockCrag.difficulty.max}
            </div>
            <div className="stat-label">难度</div>
          </div>
          <div className="stat">
            <div className="stat-value">{mockCrag.checkInCount}</div>
            <div className="stat-label">打卡</div>
          </div>
        </div>
      </div>

      {/* ⭐ 场地Tabs - 仅当hasSectors=true时显示 */}
      {mockCrag.hasSectors && (
        <div className="tabs-section">
          <h2 className="section-title">场地分区</h2>
          <div className="tabs">
            {mockSectors.map((sector, index) => (
              <div
                key={sector.id}
                className={`tab ${
                  currentSectorIndex === index ? "active" : ""
                }`}
                onClick={() => handleTabClick(index)}
              >
                <div className="tab-name">{sector.name}</div>
                <div className="tab-count">{sector.routeCount}条</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 路线列表 */}
      <div className="routes-section">
        <h2 className="section-title">
          路线列表 ({routes.length}条)
        </h2>

        {routes.map((route) => (
          <div key={route.id} className="route-card">
            <div className="route-header">
              <div className="route-name">{route.name}</div>
              <div className="difficulty-badge">
                <div className="difficulty-text">{route.difficulty}</div>
              </div>
            </div>
            <div className="route-meta">
              {route.length}m · {route.bolts}个挂片
            </div>
          </div>
        ))}
      </div>

      {/* 说明文字 */}
      <div className="info-box">
        <h3 className="info-title">💡 核心功能说明</h3>
        <p className="info-text">
          1. 点击上方的场地tabs（石头场/A区/B区/抱石区）
        </p>
        <p className="info-text">2. 下方的路线列表会动态切换</p>
        <p className="info-text">
          3. 将第26行的 hasSectors 改为 false，tabs会隐藏
        </p>
        <p className="info-text">
          4. 打开浏览器控制台可以看到切换日志
        </p>
      </div>
    </div>
  );
}
