# 红点小程序 - 开发说明

## 项目结构

```
miniprogram/
├── pages/                      # 页面
│   ├── index/                 # 首页
│   ├── area-detail/           # 区域详情（岩场列表）
│   └── crag-detail/           # 岩场详情（含场地tabs + 路线列表）
├── utils/                      # 工具函数
│   ├── api.js                 # API请求封装
│   └── mockData.js            # 模拟数据
├── components/                 # 组件（待开发）
├── images/                     # 图片资源
├── app.js                      # 小程序入口
├── app.json                    # 小程序配置
├── app.wxss                    # 全局样式
└── sitemap.json               # 搜索配置
```

## 如何运行

### 1. 安装微信开发者工具

从 [微信公众平台](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html) 下载并安装微信开发者工具。

### 2. 导入项目

1. 打开微信开发者工具
2. 点击「导入项目」
3. 选择 `miniprogram` 文件夹作为项目目录
4. 填写 AppID（可以使用测试号，点击「使用测试号」）
5. 项目名称：红点
6. 点击「导入」

### 3. 查看效果

项目导入后，开发者工具会自动编译并运行小程序。

## 功能说明

### 已完成功能

#### 1. 首页 (`pages/index`)
- ✅ 推荐岩场横向滑动列表
- ✅ 区域卡片列表（白河、昌平、怀柔、门头沟）
- ✅ 点击区域跳转到区域详情页
- ✅ 点击岩场跳转到岩场详情页
- ✅ 下拉刷新

#### 2. 区域详情页 (`pages/area-detail`)
- ✅ 区域信息展示
- ✅ 岩场卡片列表
- ✅ 筛选功能（全部/已离线/收藏）
- ✅ 岩场详细信息（路线数、难度、打卡数等）
- ✅ 点击岩场跳转到岩场详情页
- ✅ 下拉刷新
- ✅ 分享功能

#### 3. 岩场详情页 (`pages/crag-detail`) ⭐ 核心功能
- ✅ 岩场信息卡片（名称、位置、路线数、难度范围）
- ✅ **场地tabs切换**（仅当 `hasSectors = true` 时显示）
- ✅ 动态加载场地的路线列表
- ✅ 自动适配有/无场地分区两种类型
- ✅ 离线下载按钮（UI完成，功能待实现）
- ✅ 下拉刷新
- ✅ 分享功能

### 待开发功能

- ⏳ 路线详情页
- ⏳ 地图页
- ⏳ 打卡页
- ⏳ 个人中心页
- ⏳ 离线数据下载和管理
- ⏳ 搜索功能
- ⏳ 收藏功能
- ⏳ 真实后端API集成

## 数据说明

### 开发模式

当前使用 **模拟数据** 进行开发，无需后端API。

- 模拟数据位置：`utils/mockData.js`
- 切换开关：`app.js` 中的 `globalData.useMockData = true`

### 模拟数据包含

1. **区域数据**：白河、昌平、怀柔、门头沟
2. **岩场数据**：
   - 天门山（有场地分区：石头场、A区、B区、抱石区）
   - 精灵谷（无场地分区）
   - 秘密花园、前哨、鸽壁、老怪等
3. **路线数据**：
   - 天门山-石头场：彩虹墙、龙脊、晨曦、夕阳岭
   - 精灵谷：初心、进阶、挑战

### 切换到真实API

当后端API准备好后：

1. 修改 `app.js`：
   ```javascript
   globalData: {
     apiBase: 'https://your-api-domain.com/api',  // 改为真实API地址
     useMockData: false  // 关闭模拟数据
   }
   ```

2. API端点格式参考 `utils/api.js`

## 场地tabs功能说明

这是本小程序的核心特性，支持4级数据层级：

### 工作原理

1. **加载岩场时判断**：
   ```javascript
   if (crag.hasSectors) {
     // 有场地分区 → 显示tabs
     const sectors = await api.getSectors(cragId);
     const routes = await api.getRoutesBySector(sectors[0].id);
   } else {
     // 无场地分区 → 隐藏tabs
     const routes = await api.getRoutesByCrag(cragId);
   }
   ```

2. **Tab切换**：
   ```javascript
   onSectorTabTap(e) {
     const index = e.currentTarget.dataset.index;
     const sectorId = this.data.sectors[index].id;
     const routes = await api.getRoutesBySector(sectorId);
     this.setData({ currentSectorIndex: index, routes });
   }
   ```

3. **WXML条件渲染**：
   ```html
   <!-- 仅当有场地时显示tabs -->
   <view class="sector-tabs" wx:if="{{sectors.length > 0}}">
     ...
   </view>
   ```

### 两种展示模式

| 岩场类型 | hasSectors | 显示效果 |
|---------|-----------|---------|
| 天门山 | true | 显示场地tabs，点击切换路线列表 |
| 精灵谷 | false | 隐藏tabs，直接显示所有路线 |

## 样式规范

### 颜色

- 主色：`#F26634`（橙红色）
- 文本主色：`#333333`
- 文本次色：`#666666`
- 文本辅助色：`#999999`
- 文本禁用色：`#CCCCCC`
- 背景色：`#F8F8F8`
- 卡片背景：`#FFFFFF`

### 字体

- 主要字体：Noto Sans SC, -apple-system
- 标题字号：48rpx (加粗)
- 副标题字号：36rpx (加粗)
- 正文字号：28rpx
- 辅助文本：24rpx
- 小字：20rpx

### 间距

- 页面边距：32rpx
- 卡片圆角：16rpx / 24rpx
- 按钮圆角：12rpx / 48rpx
- 元素间距：16rpx / 24rpx / 32rpx

## 常见问题

### Q: 图片无法显示？
A: 当前图片路径为占位路径（如 `/images/crags/tianmen-1.jpg`），需要在 `images/` 文件夹中添加实际图片，或使用网络图片URL。

### Q: 如何添加新的岩场数据？
A: 编辑 `utils/mockData.js`，在对应区域的数组中添加岩场对象。

### Q: 如何添加新的场地？
A: 在 `mockData.js` 的 `sectors` 对象中，为岩场ID添加场地数组。

### Q: tabs不显示？
A: 检查岩场数据中的 `hasSectors` 是否为 `true`，以及 `sectors` 是否有数据。

## 下一步开发建议

1. **完善图片资源**
   - 添加岩场封面图
   - 添加路线图片
   - 添加图标（搜索、位置、下载等）

2. **实现离线功能**
   - 使用 `wx.setStorage` 存储岩场数据
   - 实现离线数据管理页面
   - 实现数据同步机制

3. **开发其他页面**
   - 路线详情页
   - 地图导航页
   - 打卡记录页
   - 个人中心页

4. **后端集成**
   - 搭建后端API服务
   - 实现数据库
   - 集成真实API

## 参考文档

- [微信小程序官方文档](https://developers.weixin.qq.com/miniprogram/dev/framework/)
- [红点项目设计方案总结](../设计方案总结.md)
- [数据结构设计文档](../climbing-app-data-structure.md)
- [数据层级说明](../数据层级说明.md)

---

**创建时间**：2024-01-16
**版本**：v0.1.0 (MVP)
