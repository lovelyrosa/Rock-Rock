# 红点攀岩路书小程序 - 项目规范

## 项目概述

**项目名称**：红点（Redpoint）
**定位**：攀岩路书小程序 - 离线优先、易用、移动端优化
**MVP范围**：北京地区（白河、昌平、怀柔、门头沟）
**Figma设计**：https://www.figma.com/design/I3xGqzMmGV2rqAQACKaENn

## 目录结构

```
红点/
├── CLAUDE.md              # 本文件：项目规范
├── README.md              # 项目说明
├── docs/                  # 📄 文档：设计、计划、数据结构
├── miniprogram/           # 📱 主力：微信小程序源码
├── demos/                 # 🎮 演示：各种原型和demo
│   ├── web/              # Web演示版本
│   ├── codesandbox/      # CodeSandbox版本
│   └── taro-simple/      # Taro简化版
└── archive/               # 📦 归档：备份和早期版本
```

## 工作流程

### 公司（无微信开发者工具）
1. **Figma设计** - 新页面、优化现有设计
2. **数据整理** - 真实岩场数据、路线数据、图片资源
3. **后端开发** - API、数据库（如果需要）
4. **文档编写** - 更新 `docs/` 中的文档

### 在家（有微信开发者工具）
1. **小程序开发** - `miniprogram/` 目录
2. **功能测试** - 真机测试、Bug修复
3. **性能优化** - 代码优化、体验提升

## 开发规范

### 小程序开发（miniprogram/）
- 使用模拟数据（`utils/mockData.js`）开发，后续切换真实API
- 页面文件命名：`pages/页面名/` 包含 `.wxml .wxss .js .json`
- 组件命名：`components/组件名/` 同上
- 新增页面后更新 `app.json`

### 设计规范
- 主题色：`#F26634`（橙红色）
- 背景色：`#F8F8F8`
- 卡片圆角：16-32rpx
- 字体：Noto Sans SC
- 适配尺寸：iPhone X (375x812)

### 文档规范
- 技术文档放 `docs/`
- 更新功能后同步更新 `docs/小程序开发完成.md`
- 大的改动记录在 `docs/更新日志.md`
- 日常计划查看 `docs/工作计划-公司vs在家.md`

## 数据结构

4级层级：**北京 → 区域 → 岩场 → [场地] → 路线**

- 场地（Sector）是**可选**的
- 有场地的岩场（如天门山）：显示tabs切换
- 无场地的岩场（如精灵谷）：直接显示路线

详见：`docs/数据层级说明.md`

## Git 规范

- commit message 用英文，描述变更
- 不提交 `node_modules/`、`dist/`、`.DS_Store`
- 敏感信息不进代码

## 测试流程

1. 微信开发者工具打开 `miniprogram/` 目录
2. 测试页面跳转、数据加载、tabs切换
3. 真机预览扫码测试
4. 记录问题到 `docs/` 相关文档

## 里程碑

- ✅ v0.1.0 - MVP核心功能（首页、区域、岩场、场地tabs）
- ⏳ v0.5.0 - 路线详情、搜索、真实数据（2周）
- 🎯 v0.8.0 - 地图、打卡、离线（4周）
- 🚀 v1.0.0 - 完整白河数据、上线（6周）

## 快速参考

- **数据结构**：`docs/climbing-app-data-structure.md`
- **设计总结**：`docs/设计方案总结.md`
- **工作计划**：`docs/工作计划-公司vs在家.md`
- **API文档**：`miniprogram/utils/api.js`
