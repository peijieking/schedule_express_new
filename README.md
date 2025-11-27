# 待办事项管理应用 (Schedule Express)

一个功能完整的待办事项管理应用，使用 React + TypeScript + Tailwind CSS 构建。

## 功能特性

### 基本功能
- ✅ 添加任务（标题、描述）
- ✅ 编辑任务
- ✅ 标记任务完成/未完成
- ✅ 删除任务

### 优化功能
- ✅ 为任务添加分类标签
- ✅ 按完成状态筛选任务（全部/进行中/已完成）
- ✅ 本地持久化存储（localStorage）
- ✅ 响应式布局，适配移动端
- ✅ 任务统计信息（总任务数、进行中、已完成）
- ✅ 优雅的动画效果和交互体验

## 技术栈

- **框架**: React 18
- **语言**: TypeScript
- **构建工具**: Vite
- **样式**: Tailwind CSS
- **状态管理**: Zustand
- **图标**: lucide-react
- **代码规范**: ESLint + Prettier

## 项目结构

```
.
├── src/
│   ├── components/          # React 组件
│   │   ├── TaskForm.tsx     # 任务表单组件
│   │   ├── TaskList.tsx     # 任务列表组件
│   │   ├── TaskItem.tsx     # 任务项组件
│   │   ├── TaskEditForm.tsx # 任务编辑表单组件
│   │   ├── Filter.tsx       # 筛选器组件
│   │   └── Stats.tsx        # 统计信息组件
│   ├── store/               # 状态管理
│   │   └── taskStore.ts     # Zustand store
│   ├── types/               # TypeScript 类型定义
│   │   └── task.ts          # 任务类型定义
│   ├── styles/              # 样式文件
│   │   └── globals.css      # 全局样式
│   ├── App.tsx              # 主应用组件
│   └── main.tsx             # 应用入口
├── index.html               # HTML 模板
├── package.json             # 项目依赖
├── tsconfig.json            # TypeScript 配置
├── vite.config.ts           # Vite 配置
└── tailwind.config.js       # Tailwind CSS 配置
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

应用将在 `http://localhost:3000` 启动。

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 使用说明

1. **添加任务**: 在任务表单中输入标题、描述（可选）和分类标签（可选），点击"添加任务"按钮。
2. **编辑任务**: 点击任务项右侧的编辑图标，修改任务信息后点击"保存"。
3. **标记完成**: 点击任务项左侧的圆形复选框。
4. **删除任务**: 点击任务项右侧的删除图标。
5. **筛选任务**: 使用顶部的筛选按钮选择显示全部任务、进行中任务或已完成任务。
6. **查看统计**: 在任务列表上方查看总任务数、进行中任务数和已完成任务数。

## 数据持久化

应用使用 localStorage 存储任务数据，刷新页面后数据不会丢失。

## 响应式设计

应用支持移动端、平板和桌面端，在不同屏幕尺寸下都能提供良好的用户体验。
