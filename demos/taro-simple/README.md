# 红点小程序 - 5分钟快速体验版

> **🎯 目标：** 在5分钟内在浏览器中看到场地tabs功能
>
> **适合人群：** 第一次接触Taro，想快速体验核心功能

## 📦 包含内容

本文件夹包含**最简化**的示例代码：

- ✅ **SimpleCragDetail.jsx** - 单个组件，包含所有功能
- ✅ **index.scss** - 对应的样式文件
- ✅ **README.md** - 本说明文件

**特点：**
- 📝 **代码简单** - 不到200行，易于理解
- 🎯 **功能聚焦** - 只演示场地tabs核心功能
- 🚀 **快速上手** - 复制粘贴即可运行
- 💡 **内嵌数据** - 无需创建额外文件

## 🚀 3步快速开始

### 步骤1：打开Taro Playground（1分钟）

1. 浏览器访问：**https://taro-playground.jd.com/**
2. 点击 **"新建项目"**
3. 选择模板：**React**
4. 项目名称：`hongdian-demo`
5. 点击 **"创建"**

### 步骤2：替换首页代码（2分钟）

1. 在左侧文件树中，点击打开 `src/pages/index/index.jsx`
2. **全选删除**原有代码（Ctrl+A / Cmd+A，然后Delete）
3. 打开本文件夹的 `SimpleCragDetail.jsx`
4. **复制所有代码**（Ctrl+A / Cmd+A，然后Ctrl+C / Cmd+C）
5. **粘贴**到Playground（Ctrl+V / Cmd+V）
6. **保存**（Ctrl+S / Cmd+S）

### 步骤3：替换样式文件（2分钟）

1. 在左侧文件树中：
   - 右键点击 `src/pages/index/index.css`
   - 选择 **"删除"**
2. 右键点击 `src/pages/index` 文件夹
3. 选择 **"新建文件"** → 输入 `index.scss`
4. 打开本文件夹的 `index.scss`
5. **复制所有代码**
6. **粘贴**到Playground的 `index.scss`
7. **保存**

**🎉 完成！** 右侧应该已经显示红点小程序界面！

---

## 👀 你会看到什么

右侧预览窗口应该显示：

### 1. 岩场信息卡片
```
天门山
📍 白河

156        5.7~5.13      234
条路线      难度          打卡
```

### 2. 场地Tabs（⭐ 核心功能）
```
[场地分区]

[石头场]  [A区]  [B区]  [抱石区]
 45条     28条   52条   31条
```

### 3. 路线列表
```
[路线列表 (2条)]

彩虹墙                    [5.11a]
25m · 8个挂片

龙脊                      [5.10c]
30m · 10个挂片
```

### 4. 说明框
```
💡 核心功能说明

1. 点击上方的场地tabs（石头场/A区/B区/抱石区）
2. 下方的路线列表会动态切换
3. 将 mockCrag.hasSectors 改为 false，tabs会隐藏
```

---

## 🎮 试试这些操作

### 操作1：切换场地tabs

**步骤：**
1. 点击 **"石头场"** → 看到2条路线（彩虹墙、龙脊）
2. 点击 **"A区"** → 路线列表切换为1条（入门线）
3. 点击 **"B区"** → 切换为1条（挑战者）
4. 点击 **"抱石区"** → 切换为1条（抱石V5）

**观察：**
- ✅ 点击的tab变成橙色背景
- ✅ 下方路线列表立即更新
- ✅ 路线数量和内容都改变

### 操作2：隐藏tabs

**步骤：**
1. 打开 `SimpleCragDetail.jsx`
2. 找到第28行：
   ```javascript
   hasSectors: true  // ⭐ 关键：控制是否显示tabs
   ```
3. 改为：
   ```javascript
   hasSectors: false  // 改成false
   ```
4. 保存（Ctrl+S / Cmd+S）

**观察：**
- ✅ "场地分区"区域整个消失
- ✅ 直接显示路线列表
- ✅ 这就是**精灵谷**类型岩场的显示方式

### 操作3：修改样式

**改变主题色：**

1. 打开 `index.scss`
2. 找到第24行：
   ```scss
   color: #F26634;  // 橙红色
   ```
3. 改为：
   ```scss
   color: #4A90E2;  // 蓝色
   ```
4. 保存

**观察：**
- ✅ 岩场名称"天门山"变成蓝色
- ✅ 激活的tab背景也变成蓝色

**改变tab样式：**

1. 在 `index.scss` 中找到第64-67行：
   ```scss
   &.active {
     background: #F26634;
     // ...
   }
   ```
2. 改为：
   ```scss
   &.active {
     background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
     // ...
   }
   ```
3. 保存

**观察：**
- ✅ 激活的tab显示渐变色背景

---

## 📖 代码解释

### 核心逻辑（20行）

```javascript
// 1. 定义状态
const [currentSectorIndex, setCurrentSectorIndex] = useState(0);
const [routes, setRoutes] = useState(mockRoutes.s1);

// 2. Tab点击处理
const handleTabClick = (index) => {
  setCurrentSectorIndex(index);        // 更新当前tab
  const sectorId = mockSectors[index].id;
  setRoutes(mockRoutes[sectorId]);     // 切换路线列表
};

// 3. 条件渲染tabs
{mockCrag.hasSectors && (
  <View className="tabs-section">
    {/* tabs内容 */}
  </View>
)}

// 4. 渲染tab项
{mockSectors.map((sector, index) => (
  <View
    className={`tab ${currentSectorIndex === index ? 'active' : ''}`}
    onClick={() => handleTabClick(index)}
  >
    {/* tab内容 */}
  </View>
))}
```

**关键点：**
1. `hasSectors` → 控制是否显示tabs
2. `currentSectorIndex` → 跟踪当前选中的tab
3. `handleTabClick` → 切换路线数据
4. 条件渲染 `&&` → tabs可见性控制

---

## 🎓 学到了什么

完成以上操作后，你已经理解：

✅ **Taro Playground** - 如何在浏览器中开发小程序
✅ **React Hooks** - useState的基本用法
✅ **条件渲染** - 使用 `{condition && <Component>}`
✅ **事件处理** - onClick绑定和状态更新
✅ **列表渲染** - map()遍历数组生成UI
✅ **动态样式** - 根据状态添加/移除CSS类
✅ **核心业务逻辑** - 场地tabs如何工作

---

## ➡️ 下一步

### 选项A：继续实验（推荐新手）

1. **添加更多路线：**
   - 在 `mockRoutes` 中为每个场地添加更多路线
   - 观察列表如何变化

2. **修改样式：**
   - 改变颜色、字体大小、圆角
   - 添加动画效果

3. **添加功能：**
   - 添加"下载离线数据"按钮
   - 添加路线筛选功能

### 选项B：使用完整版本

1. 进入 `../taro-project/` 文件夹
2. 查看 `README.md` 了解完整项目结构
3. 查看 `PLAYGROUND-GUIDE.md` 逐步导入完整项目

### 选项C：本地开发

如果有Node.js环境：

```bash
npm install -g @tarojs/cli
taro init hongdian
cd hongdian
npm install
npm run dev:h5
```

---

## ❓ 常见问题

### Q: 右侧显示空白？

**A:** 检查浏览器控制台（F12）是否有红色错误：
- 语法错误？检查复制的代码是否完整
- 导入错误？确认 `import` 语句正确
- 组件名错误？确认使用大写开头的组件名

### Q: 点击tab没反应？

**A:** 检查：
1. `onClick={handleTabClick}` 是否正确？（不是 `onclick` 小写）
2. 控制台有无报错？
3. `handleTabClick` 函数是否定义？

### Q: 样式不生效？

**A:** 确认：
1. 文件名是 `index.scss` 不是 `index.css`
2. 类名拼写正确（区分大小写）
3. 文件已保存（Ctrl+S / Cmd+S）

---

## 📚 参考资料

- **Taro官方文档：** https://taro-docs.jd.com/
- **React官方教程：** https://react.dev/learn
- **完整项目文档：** `../taro-project/README.md`
- **详细Playground指南：** `../taro-project/PLAYGROUND-GUIDE.md`

---

**祝学习愉快！🎉**

从这个简单示例开始，逐步深入，你很快就能开发完整的小程序！
