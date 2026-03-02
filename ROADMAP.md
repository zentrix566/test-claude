# 多功能番茄钟 - 开发路线图

## Phase 1 (MVP) - 基础计时器 ✅
- 初始化 React + TypeScript + Vite 项目
- 配置 Tailwind CSS
- 实现 25 分钟倒计时
- 开始/暂停/重置功能
- 抽离计时器逻辑为 useTimer Hook

## Phase 2 (Tasks) - 任务清单 ✅
- 创建 useTasks Hook 管理任务状态（增删改查）
- 创建 TaskInput 组件：输入框 + 添加按钮
- 创建 TaskItem 组件：显示任务标题 + 删除按钮
- 创建 TaskList 组件：展示任务列表
- 任务与计时器关联：点击任务可设置为当前计时任务
- 在计时器区域显示当前正在进行的任务名称

## Phase 3 (UX/UI) - 用户体验优化 ✅
- 环形进度条动画
- Tailwind 暗黑模式切换
- 完成提示音
- 响应式设计优化

## Phase 4 (Stats) - 数据统计 ✅
- 使用 LocalStorage 存储每日完成数据
- 每日完成番茄数统计
- 简单的数据可视化

