# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Status

这是一个‘多功能番茄钟’项目，使用 React + TypeScript + Vite。要求代码简洁，组件使用 Tailwind CSS，逻辑部分尽量抽离成 Hooks。

## Commands

- `npm run dev` - 启动开发服务器
- `npm run build` - 构建生产版本
- `npm run preview` - 预览生产构建

## Architecture

- `src/hooks/` - 自定义 Hooks（如 useTimer）
- `src/components/` - React 组件
- 逻辑与 UI 分离，状态管理尽量使用 Hooks
