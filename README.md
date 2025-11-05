# 数据可视化应用

> **声明**: 本项目的整个代码库完全由AI（GLM-4.6模型）自动创建，未经任何人工修改或调整。

一个现代化的数据可视化平台，支持多种数据输入方式和丰富的图表类型。

## ✨ 功能特性

### 📊 数据输入方式
- **AI智能生成** - 通过自然语言描述生成示例数据
- **文件上传** - 支持CSV、JSON格式文件
- **手动输入** - 直接粘贴或输入CSV/JSON数据

### 📈 图表类型
- 柱状图 (Bar Chart)
- 折线图 (Line Chart)
- 面积图 (Area Chart)
- 饼图 (Pie Chart)
- 散点图 (Scatter Chart)

### 🎨 图表配置
- 智能X轴/Y轴自动设置
- 5种配色方案 (默认、鲜艳、柔和、深色、多彩)
- 自定义图表标题
- 显示/隐藏网格线、图例、数据标签、提示框
- 线条宽度、透明度、动画时长调节

### 🤖 AI数据生成
支持以下类型的智能数据生成：
- 销售数据 (产品、销量、类别、季度)
- 城市数据 (人口、GDP、地区、面积)
- 学生成绩 (姓名、科目、分数、班级)
- 月度数据 (收入、成本、利润、增长率)
- 天气数据 (温度、湿度、降雨量)
- 项目数据 (项目名称、类型、状态、优先级)

## 🚀 快速开始

### 环境要求
- Node.js 18+
- pnpm (推荐) 或 npm

**安装pnpm**:
```bash
npm install -g pnpm
```

### 安装依赖
```bash
pnpm install
```

### 启动开发服务器
```bash
pnpm dev
```

应用将在 http://localhost:3000 (或 3001) 启动

### 构建生产版本
```bash
pnpm build
pnpm start
```

## 📁 项目结构

```
src/
├── app/
│   ├── page.tsx              # 主页面
│   └── api/
│       └── generate-data/    # AI数据生成API
├── components/
│   ├── ui/                   # shadcn/ui组件
│   ├── DataInput.tsx         # 数据输入组件
│   ├── DataInputTabs.tsx     # 数据输入标签页
│   ├── AIChartGenerator.tsx  # AI数据生成器
│   ├── ChartVisualization.tsx # 图表渲染组件
│   └── ChartEditor.tsx       # 图表配置组件
└── lib/
    └── utils.ts              # 工具函数
```

## 💻 使用指南

### 1. AI生成数据
1. 在左侧面板选择"AI生成"标签
2. 输入自然语言描述，例如：
   - "生成销售数据"
   - "城市人口统计"
   - "学生成绩分析"
3. 点击"AI生成数据"按钮
4. 系统会根据描述生成相应的示例数据

### 2. 手动输入数据
1. 选择"手动输入"标签
2. 输入CSV格式数据：
   ```csv
   产品名称,销量,价格,类别
   iPhone 15,1200,6999,手机
   MacBook Pro,800,12999,电脑
   ```
3. 或输入JSON格式数据：
   ```json
   [{"month": "1月", "revenue": 50000, "cost": 30000}]
   ```
4. 点击"生成图表"按钮

### 3. 文件上传
1. 点击"上传文件"按钮
2. 选择CSV或JSON格式文件
3. 文件会自动解析并生成图表

### 4. 图表配置
在右侧面板可以：
- 切换图表类型
- 设置图表标题
- 选择X轴和Y轴数据
- 调整样式和显示选项
- 预览配色方案

### 5. 清除数据
点击手动输入面板中的🗑️按钮可以清除当前图表数据

## 🛠 技术栈

- **框架**: Next.js 16 (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **UI组件**: shadcn/ui
- **图表库**: Recharts
- **图标**: Lucide React
- **AI模型**: GLM-4.6 (智谱AI)

## ⚙️ 配置说明

### 环境变量
创建 `.env.local` 文件配置智谱AI API密钥：

```bash
# 智谱AI API配置
ZHIPU_API_KEY=your-api-key-here
```

获取API密钥：https://open.bigmodel.cn/

*注意：即使没有配置API密钥，系统也会使用智能模拟数据生成功能。*

## 📝 数据格式说明

### CSV格式
```csv
字段1,字段2,字段3
值1,值2,值3
值4,值5,值6
```

### JSON格式
```json
[
  {"字段1": "值1", "字段2": "值2", "字段3": "值3"},
  {"字段1": "值4", "字段2": "值5", "字段3": "值6"}
]
```

## 🎯 设计理念

### 美式简洁风格
- 使用灰色调配色方案
- Lucide图标替代emoji
- 简洁的卡片式布局
- 清晰的三栏结构

### 用户体验优化
- 智能数据轴自动设置
- 一键式操作流程
- 友好的错误提示
- 响应式设计

### 数据安全
- 所有数据处理都在本地进行
- 不会上传用户数据到外部服务器
- 支持离线使用（除AI功能外）

## 🔧 开发指南

### 添加新的图表类型
1. 在 `ChartVisualization.tsx` 中添加新的图表渲染逻辑
2. 在 `ChartEditor.tsx` 中更新图表类型选项
3. 更新 `ChartConfig` 接口

### 添加新的AI数据类型
1. 在 `AIChartGenerator.tsx` 的 `generateFallbackData` 函数中添加新的数据生成逻辑
2. 在 `generate-data/route.ts` 中添加相应的后端处理

### 自定义配色方案
在 `ChartVisualization.tsx` 和 `ChartEditor.tsx` 的 `colorSchemes` 对象中添加新方案。

### pnpm 使用技巧
```bash
# 添加新依赖
pnpm add package-name

# 添加开发依赖
pnpm add -D package-name

# 更新依赖
pnpm update

# 清理依赖
pnpm prune
```

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交Issue和Pull Request来改进这个项目！

## 📞 支持

如果您在使用过程中遇到问题，请：
1. 查看本文档的使用指南
2. 检查浏览器控制台是否有错误信息
3. 提交Issue描述具体问题
