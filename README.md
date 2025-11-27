# 待办事项管理应用

一个功能完善的待办事项管理应用，使用 React + TypeScript 构建，支持任务的添加、编辑、标记完成、删除、分类和筛选功能。

## 功能特性

### 基本功能
- ✅ 添加新任务（标题、描述、分类标签）
- ✅ 编辑现有任务
- ✅ 标记任务完成/未完成
- ✅ 删除任务
- ✅ 任务列表展示

### 优化功能
- 🏷️ 支持为任务添加分类标签（工作、个人、购物、学习）
- 🔍 按任务状态筛选（全部、进行中、已完成）
- 💾 使用 localStorage 实现本地持久化存储
- 📱 响应式设计，适配移动端和桌面端

## 技术栈

- **React 18** - UI 框架
- **TypeScript** - 类型安全
- **Vite** - 构建工具
- **CSS3** - 样式设计

## 项目结构

```
.
├── src/
│   ├── components/          # React 组件
│   │   ├── TaskForm.tsx    # 任务表单组件
│   │   ├── TaskList.tsx    # 任务列表组件
│   │   └── Filter.tsx      # 筛选组件
│   ├── hooks/              # 自定义 Hooks
│   │   └── useTasks.ts     # 任务管理 Hook
│   ├── types/              # TypeScript 类型定义
│   │   └── Task.ts         # 任务类型
│   ├── utils/              # 工具函数
│   │   └── storage.ts      # 本地存储工具
│   ├── App.tsx             # 主应用组件
│   ├── main.tsx            # 应用入口
│   └── index.css           # 全局样式
├── index.html              # HTML 模板
├── package.json            # 项目配置
├── tsconfig.json           # TypeScript 配置
├── vite.config.ts          # Vite 配置
└── README.md               # 项目说明
```

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

应用将在 `http://localhost:5173` 启动。

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 使用说明

1. **添加任务**：在表单中输入任务标题、描述（可选），选择分类标签，然后点击"添加任务"
2. **编辑任务**：点击任务卡片上的"编辑"按钮，修改任务信息后点击"更新任务"
3. **标记完成**：点击任务左侧的复选框
4. **删除任务**：点击任务卡片上的"删除"按钮
5. **筛选任务**：使用顶部的筛选按钮查看不同状态的任务

## 数据存储

所有任务数据都保存在浏览器的 localStorage 中，刷新页面后数据不会丢失。

## 浏览器支持

- Chrome (推荐)
- Firefox
- Safari
- Edge

## 许可证

MIT

## 功能特性

- **待办事项管理**：添加、编辑、删除待办事项，设置优先级和截止日期
- **日历视图**：查看月度日历，添加和管理日程事件
- **提醒功能**：设置定时提醒，支持重复提醒
- **备忘录**：创建和管理各种类型的备忘录
- **简洁界面**：现代化的 UI 设计，操作便捷

## 技术栈

- **前端**：Vue 3 + TypeScript + Vite
- **后端**：Tauri 框架
- **存储**：LocalStorage

## 安装和运行

### 环境要求

- Node.js >= 16.0.0
- Rust >= 1.70.0
- Tauri CLI >= 1.5.0

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run tauri dev
```

### 构建生产版本

```bash
npm run tauri build
```

## 项目结构

```
.
├── src/
│   ├── components/          # Vue 组件
│   │   ├── TodoList.vue    # 待办事项组件
│   │   ├── Calendar.vue    # 日历组件
│   │   ├── Reminders.vue   # 提醒组件
│   │   └── Notes.vue       # 备忘录组件
│   ├── App.vue             # 根组件
│   ├── main.ts             # 入口文件
│   └── style.css           # 全局样式
├── index.html              # HTML 模板
├── vite.config.ts          # Vite 配置
├── tsconfig.json           # TypeScript 配置
├── tauri.conf.json         # Tauri 配置
└── package.json            # 项目依赖
```

## 功能说明

### 待办事项

- 添加新的待办事项，设置标题、描述、截止日期和优先级
- 标记待办事项为已完成或未完成
- 根据优先级显示不同的颜色标识
- 支持删除待办事项

### 日历

- 查看月度日历视图
- 点击日期查看当天的事件
- 添加、编辑和删除事件
- 支持不同类型的事件（会议、任务、提醒、其他）

### 提醒

- 设置定时提醒
- 支持重复提醒（每天、每周、每月、每年）
- 可以开启或关闭提醒
- 提醒会以系统通知的形式弹出

### 备忘录

- 创建不同类别的备忘录（工作、个人、购物、学习、其他）
- 查看备忘录详情
- 编辑和删除备忘录
- 根据类别显示不同的颜色标识

## 许可证

MIT