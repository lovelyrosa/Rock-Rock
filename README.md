# 红点 - 攀岩路书小程序

一个专为攀岩爱好者设计的离线路书小程序，MVP 版本聚焦北京地区。

---

## 项目概述

**项目名称**：红点（Redpoint）

**定位**：攀岩路书小程序 - 离线优先、易用、移动端优化

**核心优势**：
- ✅ 离线查看路书和岩场信息
- ✅ 打卡记录攀爬历程
- ✅ 地图导航到岩场
- ✅ 优秀的移动端体验

---

## MVP 范围

### 地理范围
- 📍 **北京市**
  - 白河（40个岩场）
  - 昌平（8个岩场）
  - 怀柔（12个岩场）
  - 门头沟（6个岩场）

### 核心功能
1. **浏览路书**
   - 区域列表
   - 岩场详情
   - 路线信息

2. **离线功能**
   - 下载岩场数据
   - 离线查看路书
   - 离线地图（预存）

3. **打卡系统**
   - 记录完成的路线
   - 统计攀爬数据
   - 个人成长追踪

4. **地图导航**
   - 查看岩场位置
   - 导航到岩场
   - 附近岩场推荐

---

## 数据层级

```
北京 Beijing
└── 区域 Area (白河、昌平、怀柔、门头沟)
    └── 岩场 Crag (天门山、精灵谷、秘密花园...)
        └── 场地/分区 Sector [可选] (石头场、A区、B区、抱石区...)
            └── 路线 Route (彩虹墙、龙脊、晨曦...)
```

**注意**：第4层"场地/分区"是可选的。有些岩场直接包含路线，有些岩场会先划分为不同的场地或分区。

---

## 技术栈

### 前端
- 微信小程序
- 原生小程序框架
- 字体：Noto Sans SC

### 后端（待定）
- Node.js / Python
- 数据库：MongoDB / MySQL
- 存储：腾讯云 COS

### 地图
- 腾讯地图（小程序官方支持）
- 离线地图切片

---

## 设计资源

### Figma 设计文件
🎨 [查看完整设计](https://www.figma.com/design/I3xGqzMmGV2rqAQACKaENn)

**已完成页面**：
- MVP-01-首页（推荐岩场 + 区域列表）
- MVP-02-区域详情-白河（岩场列表）
- MVP-03-岩场详情-天门山（包含场地tabs切换，支持4级层级）
  - 有场地分区：通过tabs切换不同场地的路线（石头场、A区、B区、抱石区）
  - 无场地分区：直接显示路线列表，不显示tabs

**设计特点**：
- 纯中文界面
- Noto Sans SC 字体
- 橙红色主题（#F26634）
- 离线标识清晰

---

## 项目结构

```
红点/
├── CLAUDE.md              # 项目规范
├── README.md              # 本文件
├── docs/                  # 📄 所有文档
├── miniprogram/           # 📱 微信小程序（主力开发）
├── demos/                 # 🎮 演示和原型
│   ├── web/              # Web演示版本
│   ├── codesandbox/      # CodeSandbox版本
│   └── taro-simple/      # Taro简化版
└── archive/               # 📦 归档备份
```

## 数据结构

详细的数据模型设计请查看：
📄 [数据结构设计文档](docs/climbing-app-data-structure.md)

**核心实体**：
- Area（区域）
- Crag（岩场）
- Sector（场地/分区，可选）
- Route（路线）
- User（用户）
- CheckIn（打卡记录）
- Favorite（收藏）
- OfflineData（离线数据）

---

## 项目进度

### ✅ 已完成（v0.1.0）
- [x] 产品定位和需求分析
- [x] MVP 范围确定（北京地区）
- [x] 数据层级设计（4层结构）
- [x] UI/UX 设计（3个核心页面）
- [x] 数据结构设计
- [x] API 端点规划
- [x] 小程序核心页面（首页、区域详情、岩场详情、场地tabs）

### 🚧 进行中（v0.5.0 目标：2周内）
- [ ] 路线详情页设计
- [ ] 路线详情页开发
- [ ] 搜索功能
- [ ] 真实数据整理（至少5个岩场）

### 📋 计划中（v0.8.0 - v1.0.0）
- [ ] 地图导航
- [ ] 打卡功能
- [ ] 离线下载
- [ ] 个人中心
- [ ] 后端API开发
- [ ] 完整白河数据（40个岩场）

---

## 白河区域岩场列表

基于 thecrag 数据，白河区域包含以下岩场：

1. 天门山 (Tianmen Mountain)
2. 精灵谷 (Jinglinggu)
3. 秘密花园 (Secret Garden)
4. 前哨 (Frontier Outpost)
5. 鸽壁 (Pigeon Crag / Gebi)
6. 老怪 (Demon Crag / Lao Guai)
7. 小怪 (Monster / Xiao Guai)
8. Cool Day
9. 春天里 (Springtime / Chuntianli)
10. NB峡谷 (New B Gorge)
11. 老岩场 (Old School)
12. 纪念碑 (Monument)
13. 70年代 (70's Decade)
14. 东岸 (East Bank)
15. 清凉洞 (Qing Liang Cave)
16. 完美世界 (Utopia)
17. 迪士尼 (Disney)
18. 风之谷 (The Valley of Freewind)
19. 云蒙峡 (Yun Meng Gorge)
20. 桃谷 (Peach Gorge)
21. 黑龙潭
22. 捧河湾 (Peng He Wan)
23. 五道岭 (Wu Dao Ling)
24. 二道河 (Er Dao He Crag)
25. 蜜蜂峡谷 (Honeybee Gorge)
... 等共约 40 个岩场

---

## 快速开始

### 查看小程序
1. 安装[微信开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)
2. 导入 `miniprogram/` 目录
3. 测试核心功能（场地tabs切换）

### 查看演示
- **Web版演示**：打开 `demos/web/interactive.html`
- **简化版演示**：查看 `demos/taro-simple/`

### 开发
- **工作计划**：`docs/工作计划-公司vs在家.md`
- **设计规范**：`docs/设计方案总结.md`
- **快速参考**：`docs/快速参考.md`
- **CI 预览/上传**：`docs/miniprogram-ci.md`

---

**当前版本**：v0.1.0 MVP
**最后更新**：2024-04-14
