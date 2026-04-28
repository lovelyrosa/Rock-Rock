# 攀岩路书小程序 - 数据结构设计

## 1. 数据层级结构

```
北京 Beijing
└── 区域 Area (白河、昌平、怀柔、门头沟)
    └── 岩场 Crag (天门山、精灵谷...)
        └── 场地/分区 Sector [可选] (石头场、A区、B区、抱石区...)
            └── 路线 Route
```

**注意**：第4层"场地/分区"是可选的。有些岩场直接包含路线，有些岩场会先分为不同的场地或分区，然后每个场地/分区再包含路线。

---

## 2. 核心数据模型

### 2.1 区域 (Area)

```typescript
interface Area {
  id: string;                    // 区域ID
  name: string;                  // 名称（中文）："白河"
  nameEn?: string;              // 名称（英文）："Baihe"
  description?: string;          // 区域描述
  location: {
    province: string;            // 省份："北京"
    city: string;                // 城市："怀柔区"
    latitude?: number;           // 纬度
    longitude?: number;          // 经度
  };
  cragCount: number;             // 岩场数量
  coverImage?: string;           // 封面图片URL
  color?: string;                // 主题色（用于UI）
  tags?: string[];              // 标签：["传统攀", "运动攀", "抱石"]
  createdAt: string;             // 创建时间
  updatedAt: string;             // 更新时间
}
```

**示例数据：**
```json
{
  "id": "baihe",
  "name": "白河",
  "nameEn": "Baihe",
  "description": "北京最著名的攀岩区域，拥有丰富的天然岩壁资源",
  "location": {
    "province": "北京",
    "city": "怀柔区",
    "latitude": 40.6589,
    "longitude": 116.8236
  },
  "cragCount": 40,
  "coverImage": "https://example.com/baihe-cover.jpg",
  "color": "#F26634",
  "tags": ["运动攀", "传统攀", "多段攀"],
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-15T12:00:00Z"
}
```

---

### 2.2 岩场 (Crag)

```typescript
interface Crag {
  id: string;                    // 岩场ID
  areaId: string;                // 所属区域ID
  name: string;                  // 名称（中文）："天门山"
  nameEn?: string;              // 名称（英文）："Tianmen Mountain"
  description?: string;          // 岩场描述
  location: {
    address?: string;            // 详细地址
    latitude: number;            // 纬度
    longitude: number;           // 经度
    altitude?: number;           // 海拔（米）
  };
  images: string[];              // 图片URL数组
  hasSectors: boolean;           // 是否包含场地/分区（决定是否需要显示场地列表页）
  sectorCount?: number;          // 场地/分区数量（如果有）
  routeCount: number;            // 路线数量（包含所有场地的路线总数）
  difficulty: {
    min: string;                 // 最低难度："5.7"
    max: string;                 // 最高难度："5.13"
  };
  types: CragType[];            // 攀爬类型
  features?: {
    orientation?: string[];      // 朝向：["东", "南"]
    rockType?: string;           // 岩石类型："花岗岩"
    height?: {                   // 高度范围
      min: number;
      max: number;
      unit: string;              // "m"
    };
    access?: {                   // 到达信息
      approach: string;          // 接近方式
      time: number;              // 接近时间（分钟）
      difficulty: string;        // 接近难度
    };
  };
  conditions?: {
    bestSeason?: string[];       // 最佳季节：["春", "秋"]
    parking?: boolean;           // 是否有停车场
    facilities?: string[];       // 设施：["厕所", "饮用水"]
  };
  offline: boolean;              // 是否已下载离线数据
  checkInCount: number;          // 打卡次数
  rating?: number;               // 评分（1-5）
  tags?: string[];              // 标签
  createdAt: string;
  updatedAt: string;
}

type CragType = "sport" | "trad" | "boulder" | "multi-pitch" | "ice" | "mixed";
```

**示例数据：**
```json
{
  "id": "tianmen-mountain",
  "areaId": "baihe",
  "name": "天门山",
  "nameEn": "Tianmen Mountain",
  "description": "白河最受欢迎的岩场之一，拥有众多经典路线",
  "location": {
    "address": "北京市怀柔区白河峡谷",
    "latitude": 40.6589,
    "longitude": 116.8236,
    "altitude": 450
  },
  "images": [
    "https://example.com/tianmen-1.jpg",
    "https://example.com/tianmen-2.jpg"
  ],
  "routeCount": 156,
  "difficulty": {
    "min": "5.7",
    "max": "5.13"
  },
  "types": ["sport", "trad"],
  "features": {
    "orientation": ["南", "西南"],
    "rockType": "花岗岩",
    "height": {
      "min": 15,
      "max": 40,
      "unit": "m"
    },
    "access": {
      "approach": "从停车场步行",
      "time": 15,
      "difficulty": "简单"
    }
  },
  "conditions": {
    "bestSeason": ["春", "秋"],
    "parking": true,
    "facilities": ["厕所", "小卖部"]
  },
  "offline": true,
  "checkInCount": 234,
  "rating": 4.5,
  "tags": ["适合初学者", "多段攀", "风景优美"],
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-15T12:00:00Z"
}
```

---

### 2.3 场地/分区 (Sector)

```typescript
interface Sector {
  id: string;                    // 场地ID
  cragId: string;                // 所属岩场ID
  name: string;                  // 名称（中文）："石头场" | "A区" | "B区" | "抱石区"
  nameEn?: string;              // 名称（英文）："Stone Field" | "Zone A"
  description?: string;          // 场地描述

  routeCount: number;            // 路线数量
  difficulty?: {                 // 难度范围
    min: string;
    max: string;
  };
  types?: CragType[];           // 攀爬类型

  location?: {                   // 相对位置信息
    latitude?: number;           // 纬度（如果有精确GPS）
    longitude?: number;          // 经度
    relativePosition?: string;   // 相对位置描述："岩场西侧" | "入口右侧"
  };

  features?: {
    orientation?: string[];      // 朝向
    height?: {                   // 高度范围
      min: number;
      max: number;
      unit: string;
    };
  };

  images?: string[];            // 图片URL数组
  order?: number;               // 显示顺序
  createdAt: string;
  updatedAt: string;
}
```

**示例数据（天门山 - 石头场）：**
```json
{
  "id": "tianmen-stone-field",
  "cragId": "tianmen-mountain",
  "name": "石头场",
  "nameEn": "Stone Field",
  "description": "天门山最大的场地，包含众多经典路线",
  "routeCount": 45,
  "difficulty": {
    "min": "5.8",
    "max": "5.13"
  },
  "types": ["sport"],
  "location": {
    "relativePosition": "主岩壁西侧"
  },
  "features": {
    "orientation": ["南"],
    "height": {
      "min": 20,
      "max": 35,
      "unit": "m"
    }
  },
  "images": [
    "https://example.com/tianmen-stone-field.jpg"
  ],
  "order": 1,
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-15T12:00:00Z"
}
```

**示例数据（天门山 - A区）：**
```json
{
  "id": "tianmen-zone-a",
  "cragId": "tianmen-mountain",
  "name": "A区",
  "nameEn": "Zone A",
  "description": "适合初学者的区域",
  "routeCount": 28,
  "difficulty": {
    "min": "5.7",
    "max": "5.10"
  },
  "types": ["sport"],
  "order": 2,
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-15T12:00:00Z"
}
```

---

### 2.4 路线 (Route)

```typescript
interface Route {
  id: string;                    // 路线ID
  cragId: string;                // 所属岩场ID
  sectorId?: string;             // 所属场地/分区ID（可选，如果岩场有分区）
  name: string;                  // 名称（中文）："彩虹墙"
  nameEn?: string;              // 名称（英文）："Rainbow Wall"
  description?: string;          // 路线描述
  difficulty: {
    grade: string;               // 难度等级："5.11a"
    gradeSystem: string;         // 等级系统："YDS"（优胜美地十进制系统）
  };
  type: RouteType;              // 路线类型
  length: number;                // 长度（米）
  pitches?: number;             // 段数（多段攀）

  protection?: {
    bolts?: number;              // 保护栓数量
    type?: string;               // 保护类型："挂片" | "岩塞" | "混合"
    anchors?: string;            // 下降点类型
  };

  features?: {
    style?: string[];            // 风格：["板面", "裂缝", "屋檐"]
    crux?: string;               // 难点描述
    holds?: string[];            // 支点类型：["边缘", "口袋", "裂缝"]
  };

  gear?: {
    quickdraws?: number;         // 快挂数量
    rope?: number;               // 建议绳长（米）
    additional?: string[];       // 额外装备
  };

  images?: RouteImage[];        // 图片
  beta?: string;                // 路线攻略
  firstAscent?: {               // 首攀信息
    name?: string;
    date?: string;
  };

  rating?: number;              // 评分（1-5）
  checkInCount: number;         // 打卡次数
  tags?: string[];
  createdAt: string;
  updatedAt: string;
}

type RouteType = "sport" | "trad" | "boulder" | "top-rope" | "multi-pitch";

interface RouteImage {
  url: string;
  type: "photo" | "topo";       // 照片 | 线路图
  description?: string;
}
```

**示例数据：**
```json
{
  "id": "rainbow-wall",
  "cragId": "tianmen-mountain",
  "name": "彩虹墙",
  "nameEn": "Rainbow Wall",
  "description": "经典的技术性路线，需要良好的平衡感和手指力量",
  "difficulty": {
    "grade": "5.11a",
    "gradeSystem": "YDS"
  },
  "type": "sport",
  "length": 25,
  "pitches": 1,
  "protection": {
    "bolts": 8,
    "type": "挂片",
    "anchors": "双挂片下降点"
  },
  "features": {
    "style": ["板面", "小边缘"],
    "crux": "中段的小边缘序列",
    "holds": ["边缘", "口袋"]
  },
  "gear": {
    "quickdraws": 10,
    "rope": 60,
    "additional": []
  },
  "images": [
    {
      "url": "https://example.com/rainbow-wall-photo.jpg",
      "type": "photo",
      "description": "路线全景"
    },
    {
      "url": "https://example.com/rainbow-wall-topo.jpg",
      "type": "topo",
      "description": "线路图"
    }
  ],
  "beta": "起攀后沿着明显的裂缝向上，注意中段的小边缘序列...",
  "firstAscent": {
    "name": "张三",
    "date": "2010-05-15"
  },
  "rating": 4.7,
  "checkInCount": 89,
  "tags": ["经典路线", "技术性", "适合进阶"],
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-15T12:00:00Z"
}
```

---

## 3. 用户数据模型

### 3.1 用户 (User)

```typescript
interface User {
  id: string;                    // 用户ID（微信openid）
  profile: {
    nickname: string;            // 昵称
    avatar?: string;             // 头像URL
    bio?: string;                // 个人简介
    level?: string;              // 攀爬等级
  };
  stats: {
    totalCheckIns: number;       // 总打卡次数
    routesCompleted: number;     // 完成路线数
    cragsVisited: number;        // 去过的岩场数
    consecutiveDays: number;     // 连续打卡天数
  };
  preferences?: {
    favoriteTypes?: RouteType[]; // 偏好类型
    maxDifficulty?: string;      // 最高难度
  };
  createdAt: string;
  updatedAt: string;
}
```

---

### 3.2 打卡记录 (CheckIn)

```typescript
interface CheckIn {
  id: string;                    // 打卡ID
  userId: string;                // 用户ID
  routeId: string;               // 路线ID
  cragId: string;                // 岩场ID
  date: string;                  // 打卡日期

  result: {
    status: CheckInStatus;       // 完成状态
    attempts?: number;           // 尝试次数
    style?: string;              // 攀爬方式："on-sight" | "flash" | "redpoint"
  };

  rating?: number;               // 对路线的评分
  photos?: string[];             // 照片URL数组
  notes?: string;                // 备注

  location?: {                   // GPS定位（验证真实性）
    latitude: number;
    longitude: number;
  };

  createdAt: string;
}

type CheckInStatus = "completed" | "attempted" | "failed";
```

**示例数据：**
```json
{
  "id": "checkin-001",
  "userId": "user-123",
  "routeId": "rainbow-wall",
  "cragId": "tianmen-mountain",
  "date": "2024-01-15T14:30:00Z",
  "result": {
    "status": "completed",
    "attempts": 2,
    "style": "redpoint"
  },
  "rating": 5,
  "photos": [
    "https://example.com/checkin-photo-1.jpg"
  ],
  "notes": "很棒的路线，难点在中段",
  "location": {
    "latitude": 40.6589,
    "longitude": 116.8236
  },
  "createdAt": "2024-01-15T14:45:00Z"
}
```

---

### 3.3 收藏 (Favorite)

```typescript
interface Favorite {
  id: string;
  userId: string;
  type: "route" | "crag";       // 收藏类型
  targetId: string;              // 路线ID或岩场ID
  createdAt: string;
}
```

---

### 3.4 离线数据 (OfflineData)

```typescript
interface OfflineData {
  id: string;
  userId: string;
  cragId: string;                // 岩场ID
  downloadedAt: string;          // 下载时间
  dataSize: number;              // 数据大小（KB）
  version: string;               // 数据版本
  expiresAt?: string;           // 过期时间
}
```

---

## 4. API 端点设计

### 4.1 区域相关

```
GET    /api/areas                     # 获取所有区域
GET    /api/areas/:areaId             # 获取区域详情
GET    /api/areas/:areaId/crags       # 获取区域下的岩场列表
```

### 4.2 岩场相关

```
GET    /api/crags/:cragId             # 获取岩场详情
GET    /api/crags/:cragId/sectors     # 获取岩场的场地/分区列表（如果有）
GET    /api/crags/:cragId/routes      # 获取岩场的路线列表（如果无分区）
GET    /api/crags/nearby              # 获取附近岩场（需要经纬度参数）
POST   /api/crags/:cragId/download    # 下载岩场离线数据
```

### 4.3 场地/分区相关

```
GET    /api/sectors/:sectorId         # 获取场地/分区详情
GET    /api/sectors/:sectorId/routes  # 获取场地/分区的路线列表
```

### 4.4 路线相关

```
GET    /api/routes/:routeId           # 获取路线详情
GET    /api/routes/search             # 搜索路线（支持难度、类型等筛选）
```

### 4.5 用户相关

```
GET    /api/user/profile              # 获取用户资料
PUT    /api/user/profile              # 更新用户资料
GET    /api/user/stats                # 获取用户统计
GET    /api/user/checkins             # 获取打卡记录
POST   /api/user/checkins             # 创建打卡
GET    /api/user/favorites            # 获取收藏列表
POST   /api/user/favorites            # 添加收藏
DELETE /api/user/favorites/:id        # 取消收藏
```

---

## 5. 本地存储结构（小程序）

### 5.1 Storage Keys

```typescript
// 用户数据
const STORAGE_KEYS = {
  USER_PROFILE: 'user_profile',
  USER_TOKEN: 'user_token',

  // 离线数据
  OFFLINE_AREAS: 'offline_areas',
  OFFLINE_CRAGS: 'offline_crags_',    // + cragId
  OFFLINE_SECTORS: 'offline_sectors_', // + cragId
  OFFLINE_ROUTES: 'offline_routes_',   // + cragId 或 sectorId

  // 缓存数据
  CACHE_AREAS: 'cache_areas',
  CACHE_HOT_CRAGS: 'cache_hot_crags',

  // 用户记录
  CHECKINS: 'user_checkins',
  FAVORITES: 'user_favorites',

  // 设置
  SETTINGS: 'app_settings',
};
```

### 5.2 离线数据包结构

```typescript
interface OfflinePackage {
  version: string;
  cragId: string;
  downloadedAt: string;
  data: {
    crag: Crag;
    sectors?: Sector[];          // 场地/分区列表（如果有）
    routes: Route[];
    images: {
      [key: string]: string;    // base64编码的图片
    };
  };
}
```

---

## 6. 搜索索引设计

为了支持高效搜索，建议建立以下索引：

```typescript
interface SearchIndex {
  // 岩场索引
  crags: {
    byArea: Map<string, string[]>;           // areaId -> cragIds
    byDifficulty: Map<string, string[]>;     // difficulty -> cragIds
    byType: Map<RouteType, string[]>;        // type -> cragIds
    byName: Map<string, string>;             // name -> cragId
  };

  // 场地/分区索引
  sectors: {
    byCrag: Map<string, string[]>;           // cragId -> sectorIds
    byName: Map<string, string>;             // name -> sectorId
  };

  // 路线索引
  routes: {
    byCrag: Map<string, string[]>;           // cragId -> routeIds
    bySector: Map<string, string[]>;         // sectorId -> routeIds
    byDifficulty: Map<string, string[]>;     // grade -> routeIds
    byType: Map<RouteType, string[]>;        // type -> routeIds
    byName: Map<string, string>;             // name -> routeId
  };
}
```

---

## 7. 数据同步策略

### 7.1 初次加载
1. 加载区域列表（缓存1天）
2. 加载热门岩场（缓存12小时）
3. 按需加载岩场详情和路线

### 7.2 离线数据
1. 用户选择下载岩场
2. 下载岩场信息、路线列表、关键图片
3. 存储到本地 Storage
4. 定期检查更新（每周）

### 7.3 用户数据同步
1. 打卡记录：实时上传，本地保留7天
2. 收藏：实时同步
3. 统计数据：每天同步一次

---

## 8. 数据版本控制

```typescript
interface DataVersion {
  version: string;              // "1.0.0"
  lastUpdate: string;           // 最后更新时间
  changelog?: string[];         // 更新日志
}
```

---

## 总结

这个数据结构设计具有以下特点：

✅ **层级清晰**：区域 → 岩场 → 场地/分区（可选）→ 路线
✅ **灵活架构**：支持有场地分区和无场地分区的岩场
✅ **扩展性强**：预留了英文字段，支持未来双语
✅ **离线优先**：完整的离线数据支持
✅ **用户中心**：完善的用户数据和打卡系统
✅ **性能优化**：合理的缓存和索引设计
