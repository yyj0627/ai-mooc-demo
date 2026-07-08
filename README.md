# AI MOOC Demo — 高职 AI 互动课堂

基于 [OpenMAIC](https://github.com/THU-MAIC/OpenMAIC)（MIT 协议）搭建的 AI 互动课堂演示项目，面向高职院校零基础学生，已生成 **基础会计与财务实务** 完整课程。

## 快速体验

### Mac 一键启动

双击 `RUN_DEMO.command`，等待终端显示 `Ready` 后，打开：

```
http://localhost:3000/classroom/UgQWJq0Pn9
```

### 命令行启动

```bash
pnpm install
pnpm dev
```

打开 `http://localhost:3000/classroom/UgQWJq0Pn9` 即可体验。

> 课程已预生成 AI 语音讲解音频，无需配置任何 TTS API Key，开箱即听。

## 课程内容

**基础会计与财务实务** — 面向高职大数据与会计专业零基础新生

- 用奶茶店、小卖部等生活化案例讲解会计概念
- AI 教师"李老师"口语化互动教学
- AI 同学"阿明"课堂提问讨论
- 包含幻灯片讲解 + 随堂测验 + 互动练习 + PBL 项目实训
- 7 个教学场景，覆盖会计六要素、借贷记账法、财务报表等核心知识点

## 技术栈

- [OpenMAIC](https://github.com/THU-MAIC/OpenMAIC) — 开源多智能体互动课堂平台
- Next.js 16 + React 19 + TypeScript 5
- LangGraph 多智能体编排
- DeepSeek-V4-Pro 驱动课程生成

## 说明

本项目是 OpenMAIC 的自部署实例，聚焦**高职教育**垂直场景，通过 AI 生成式教学降低课程制作门槛。所有课程内容由 AI 自动生成，非人工编写。
