# 红点小程序 - Taro版本使用总指南

> **解决问题：** 公司无法安装微信开发者工具，如何开发小程序？
>
> **解决方案：** 使用Taro框架在浏览器中开发！

---

## 📚 你现在拥有的资源

我已经为你创建了**完整的Taro版本**，包含3个版本供你选择：

### 1️⃣ **完整项目版** - `taro-project/`

**适合：** 想要完整功能的开发者

**包含内容：**
- ✅ 3个完整页面（首页、区域详情、岩场详情）
- ✅ 完整的API封装和模拟数据
- ✅ 场地tabs核心功能（天门山4个场地）
- ✅ 全局样式和配置
- ✅ 下拉刷新、页面跳转等完整功能

**文件数量：** 25个文件

**学习时间：** 30-60分钟

**查看：**
- 📖 `taro-project/README.md` - 项目总览和使用方式
- 📖 `taro-project/PLAYGROUND-GUIDE.md` - 详细的Playground使用指南

---

### 2️⃣ **快速体验版** - `taro-starter-simple/`

**适合：** 第一次接触Taro，想快速看到效果

**包含内容：**
- ✅ 单个组件文件（200行代码）
- ✅ 场地tabs核心功能演示
- ✅ 内嵌模拟数据（无需额外文件）
- ✅ 完整注释和说明

**文件数量：** 3个文件（1个组件 + 1个样式 + 1个README）

**学习时间：** 5-10分钟

**查看：**
- 📖 `taro-starter-simple/README.md` - 5分钟快速开始

---

### 3️⃣ **原生小程序版** - `miniprogram/`（已有）

**适合：** 有微信开发者工具的环境

**包含内容：**
- ✅ 原生微信小程序代码
- ✅ 使用WXML + WXSS语法
- ✅ 功能完全相同

**使用：** 需要微信开发者工具

---

## 🎯 我应该选择哪个？

### 场景A：我是新手，想快速体验
→ **选择：快速体验版**
→ 路径：`taro-starter-simple/`
→ 阅读：`taro-starter-simple/README.md`
→ 时间：5分钟看到效果

### 场景B：我想开发完整的小程序
→ **选择：完整项目版**
→ 路径：`taro-project/`
→ 阅读：`taro-project/README.md`
→ 然后：`taro-project/PLAYGROUND-GUIDE.md`
→ 时间：30分钟导入完整项目

### 场景C：我有微信开发者工具
→ **选择：原生小程序版**
→ 路径：`miniprogram/`
→ 阅读：`miniprogram/README.md`
→ 直接在微信开发者工具中打开

---

## 🚀 快速开始路线图

### 路线1：完全新手（推荐）

```
步骤1：快速体验（10分钟）
→ 打开 taro-starter-simple/README.md
→ 访问 Taro Playground
→ 复制2个文件（组件 + 样式）
→ 看到场地tabs工作

步骤2：理解原理（20分钟）
→ 阅读代码注释
→ 尝试修改样式
→ 尝试添加数据
→ 理解核心逻辑

步骤3：完整项目（60分钟）
→ 打开 taro-project/PLAYGROUND-GUIDE.md
→ 逐步导入完整项目
→ 测试所有页面跳转
→ 测试场地tabs切换
```

### 路线2：有React经验

```
步骤1：查看完整项目结构（5分钟）
→ 阅读 taro-project/README.md
→ 了解文件组织方式

步骤2：在Playground中导入（30分钟）
→ 按照 PLAYGROUND-GUIDE.md 操作
→ 先导入utils（api.js + mockData.js）
→ 再导入pages（逐个页面）

步骤3：本地开发（可选）
→ npm install -g @tarojs/cli
→ cd taro-project
→ npm install
→ npm run dev:h5
```

### 路线3：只想看核心功能

```
直接查看场地tabs实现：
→ taro-project/src/pages/crag-detail/index.jsx
→ 重点看 loadData() 函数（如何判断hasSectors）
→ 重点看 handleSectorTabTap() 函数（如何切换路线）
→ 重点看 JSX中的条件渲染（{sectors.length > 0 && ...}）
```

---

## 📖 文档导航

### 核心文档（必读）

| 文档 | 内容 | 何时阅读 |
|------|------|---------|
| `taro-starter-simple/README.md` | 5分钟快速体验 | 第一次使用 |
| `taro-project/README.md` | 完整项目总览 | 想了解全貌 |
| `taro-project/PLAYGROUND-GUIDE.md` | Playground详细指南 | 准备导入完整项目 |
| 本文件 | 总体导航 | 不知从何开始 |

### 参考文档（按需）

| 文档 | 内容 | 何时阅读 |
|------|------|---------|
| `miniprogram/README.md` | 原生小程序说明 | 想对比原生版本 |
| `设计方案总结.md` | 产品设计方案 | 想了解产品思路 |
| `数据层级说明.md` | 4级数据结构 | 想了解数据模型 |
| `climbing-app-data-structure.md` | 完整数据结构定义 | 需要API文档 |

---

## 🎯 关键功能位置速查

### 场地Tabs功能（最核心）

**原理实现：**
- 完整版：`taro-project/src/pages/crag-detail/index.jsx` 第52-96行
- 简化版：`taro-starter-simple/SimpleCragDetail.jsx` 第47-50行

**样式实现：**
- 完整版：`taro-project/src/pages/crag-detail/index.scss` 第49-93行
- 简化版：`taro-starter-simple/index.scss` 第46-85行

**数据模型：**
```javascript
// 岩场数据
{
  hasSectors: true,  // ⭐ 关键：控制tabs显示
  sectorCount: 4
}

// 场地数据
sectors: [
  { id: 's1', name: '石头场', routeCount: 45 },
  { id: 's2', name: 'A区', routeCount: 28 },
  // ...
]

// 路线数据
routes: [
  { sectorId: 's1', name: '彩虹墙', ... },  // 属于石头场
  { sectorId: 's2', name: '入门线', ... },  // 属于A区
  // ...
]
```

### API封装

**位置：**
- `taro-project/src/utils/api.js`
- `miniprogram/utils/api.js`（原生版本）

**关键方法：**
```javascript
api.getCrag(cragId)                 // 获取岩场详情
api.getSectors(cragId)              // 获取场地列表
api.getRoutesBySector(sectorId)     // 获取场地的路线
api.getRoutesByCrag(cragId)         // 获取岩场的路线（无场地分区时）
```

### 模拟数据

**位置：**
- `taro-project/src/utils/mockData.js`
- `miniprogram/utils/mockData.js`（原生版本）

**包含：**
- 4个区域（白河、昌平、怀柔、门头沟）
- 8个岩场
- 天门山的4个场地
- 示例路线

---

## ⚙️ 开发环境对比

### Taro Playground（在线）

**优点：**
- ✅ 无需安装任何工具
- ✅ 浏览器即可使用
- ✅ 即时预览
- ✅ 免费

**缺点：**
- ❌ 代码保存在浏览器（清缓存会丢失）
- ❌ 无法上传图片
- ❌ 性能有限

**适合：**
- 快速体验
- 学习和实验
- 公司限制安装的场景

### CodeSandbox（在线）

**优点：**
- ✅ 云端保存，不会丢失
- ✅ 完整的IDE体验
- ✅ 支持多人协作
- ✅ 可导出到GitHub

**缺点：**
- ❌ 需要注册账号
- ❌ 免费版有限制

**适合：**
- 长期在线开发
- 团队协作
- 需要保存代码

### 本地开发

**优点：**
- ✅ 完整功能
- ✅ 最佳性能
- ✅ 可编译为小程序
- ✅ 完全控制

**缺点：**
- ❌ 需要安装Node.js
- ❌ 需要Taro CLI
- ❌ 配置较复杂

**适合：**
- 正式项目开发
- 需要完整工具链
- 有开发环境的情况

---

## 🔄 Taro vs 原生小程序

### 相同点

- ✅ **功能完全一致** - 所有业务逻辑相同
- ✅ **页面结构相同** - 3个页面，相同的跳转流程
- ✅ **数据模型相同** - 使用同样的mockData
- ✅ **UI设计相同** - 样式和布局一致

### 不同点

| 方面 | 原生小程序 | Taro版本 |
|------|----------|---------|
| **语法** | WXML | JSX (React) |
| **样式** | WXSS | SCSS |
| **逻辑** | `Page({})` | React组件 |
| **状态管理** | `this.setData()` | `useState()` |
| **生命周期** | `onLoad()` | `useEffect()` |
| **开发工具** | 微信开发者工具 | 任何编辑器 |
| **预览方式** | 微信开发者工具 | 浏览器 |

### 代码对比

**原生小程序：**
```javascript
// pages/crag-detail/crag-detail.js
Page({
  data: {
    sectors: [],
    currentSectorIndex: 0
  },

  onSectorTabTap(e) {
    const index = e.currentTarget.dataset.index;
    this.setData({ currentSectorIndex: index });
  }
})
```

**Taro版本：**
```javascript
// src/pages/crag-detail/index.jsx
export default function CragDetail() {
  const [sectors, setSectors] = useState([]);
  const [currentSectorIndex, setCurrentSectorIndex] = useState(0);

  const handleSectorTabTap = (index) => {
    setCurrentSectorIndex(index);
  };

  return <View>...</View>;
}
```

---

## 📝 常见问题

### Q1: 我应该学习Taro还是原生小程序？

**A:** 取决于你的情况：

- **选Taro如果：**
  - 你熟悉React
  - 公司无法安装微信开发者工具
  - 需要跨平台开发（小程序 + H5 + App）
  - 想要现代化的开发体验

- **选原生如果：**
  - 你是小程序新手
  - 只做微信小程序
  - 需要使用微信特有的API
  - 团队都用原生开发

**建议：** 两个都了解，本项目已经提供了两个版本！

### Q2: Taro版本能编译成真正的小程序吗？

**A:** 能！

```bash
# 本地开发时执行
npm run build:weapp

# 生成的 dist 文件夹就是标准的小程序
# 用微信开发者工具打开dist即可
```

Taro本质上是**编译工具**，最终输出标准的小程序代码。

### Q3: 我在Playground里改的代码会丢失吗？

**A:** 会！Playground使用浏览器LocalStorage保存代码。

**建议：**
1. 定期复制代码到本地文件保存
2. 重要修改后截图
3. 或者使用CodeSandbox（云端保存）

### Q4: 如何切换到真实API？

**A:** 修改 `src/utils/api.js`：

```javascript
const config = {
  apiBase: 'https://your-real-api.com/v1',  // 改为真实地址
  useMockData: false  // 关闭模拟数据
};
```

确保你的后端API返回相同格式的数据。

### Q5: 我能在手机上预览吗？

**A:** 可以，但需要本地开发：

```bash
# 编译为H5
npm run build:h5

# 部署dist/h5到服务器
# 用手机浏览器访问

# 或者编译为小程序
npm run build:weapp
# 用微信开发者工具预览二维码
```

Playground只支持在电脑浏览器中预览。

---

## 🎉 下一步建议

### 1. 立即体验（5分钟）

```bash
1. 打开 taro-starter-simple/README.md
2. 访问 https://taro-playground.jd.com/
3. 复制SimpleCragDetail.jsx代码
4. 看到场地tabs工作！
```

### 2. 深入学习（今天）

```bash
1. 完成快速体验版
2. 阅读 taro-project/README.md
3. 按照 PLAYGROUND-GUIDE.md 导入完整项目
4. 测试所有功能
5. 尝试修改代码
```

### 3. 实际开发（本周）

```bash
1. 熟悉React语法（如果不熟悉）
2. 学习Taro官方文档
3. 本地安装Taro CLI
4. 开始添加新功能
```

### 4. 完整产品（长期）

```bash
1. 开发路线详情页
2. 添加地图导航
3. 实现打卡功能
4. 开发个人中心
5. 连接真实后端API
6. 测试和优化
7. 发布上线
```

---

## 📚 学习资源

### 官方文档

- **Taro官方文档：** https://taro-docs.jd.com/
- **React官方教程：** https://react.dev/learn
- **微信小程序文档：** https://developers.weixin.qq.com/miniprogram/dev/framework/

### 在线工具

- **Taro Playground：** https://taro-playground.jd.com/
- **CodeSandbox：** https://codesandbox.io/
- **StackBlitz：** https://stackblitz.com/

### 项目文档

- 产品设计：`设计方案总结.md`
- 数据结构：`climbing-app-data-structure.md`
- 技术方案：`数据层级说明.md`

---

## 🆘 需要帮助？

### 查看文档
1. 快速问题 → `taro-starter-simple/README.md`
2. Playground问题 → `taro-project/PLAYGROUND-GUIDE.md`
3. 功能问题 → `taro-project/README.md`
4. 原理问题 → 查看代码注释

### 调试技巧
1. 打开浏览器控制台（F12）
2. 查看Console标签的错误信息
3. 检查代码拼写和语法
4. 对比本项目的示例代码

---

## ✅ 总结

你现在拥有：

✅ **3个可用的版本**
- 快速体验版（5分钟）
- 完整项目版（30分钟）
- 原生小程序版（需工具）

✅ **完整的文档**
- 使用指南
- 代码注释
- 技术文档

✅ **核心功能**
- 场地tabs切换
- 4级数据结构
- 完整的UI设计

✅ **灵活的开发方式**
- 在线Playground
- 云端CodeSandbox
- 本地开发

**现在就开始吧！🚀**

从 `taro-starter-simple/README.md` 开始，5分钟后你就能看到效果！

---

**版本：** v1.0.0
**创建时间：** 2024-01-16
**包含内容：** 完整项目 + 简化版 + 详细文档

**祝开发顺利！**
