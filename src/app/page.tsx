"use client"

import { useState } from "react"
import {
  BarChart3,
  LineChart,
  PieChart,
  ScatterChart,
  AreaChart,
  Upload,
  Bot,
  Edit3,
  Settings,
  Grid3x3,
  List,
  MessageSquare,
  Tag,
  Palette,
  Sparkles
} from "lucide-react"
import DataInputTabs from "@/components/DataInputTabs"
import ChartVisualization from "@/components/ChartVisualization"
import ChartEditor, { ChartConfig as ChartConfigType } from "@/components/ChartEditor"

export default function Home() {
  const [chartData, setChartData] = useState<any[]>([])

  // 默认图表配置
  const [chartConfig, setChartConfig] = useState<ChartConfigType>({
    type: "bar",
    title: "",
    xAxis: "",
    yAxis: "",
    showGrid: true,
    showLegend: true,
    showTooltip: true,
    animationDuration: 1000,
    colorScheme: "default",
    strokeWidth: 2,
    showDataLabels: false,
    opacity: 0.8
  })

  // 自动设置数据轴
  const autoSetDataAxes = (data: any[]) => {
    if (data.length === 0) return

    const dataKeys = Object.keys(data[0])

    // 智能检测X轴数据（优先选择非数字类型的数据，如名称、日期等）
    if (!chartConfig.xAxis && dataKeys.length > 0) {
      // 寻找最适合作为X轴的字段
      const categoryKeys = dataKeys.filter(key => {
        const values = data.map(item => item[key])
        return !values.every(value => typeof value === 'number' && !isNaN(Number(value)))
      })

      const stringKeys = dataKeys.filter(key => {
        const values = data.map(item => item[key])
        return values.some(value => typeof value === 'string')
      })

      // 优先选择字符串类型作为X轴，其次选择非数字类型
      const xAxisCandidate = stringKeys[0] || categoryKeys[0] || dataKeys[0]
      setChartConfig(prev => ({ ...prev, xAxis: xAxisCandidate }))
    }

    // 智能检测Y轴数据（优先选择数字类型的数据，如数值、数量等）
    if (!chartConfig.yAxis && dataKeys.length > 1) {
      // 寻找最适合作为Y轴的字段（纯数字数据）
      const numericKeys = dataKeys.filter(key => {
        const values = data.map(item => item[key])
        return values.every(value => typeof value === 'number' && !isNaN(Number(value)))
      })

      if (numericKeys.length > 0) {
        // 选择第一个数字字段作为Y轴
        setChartConfig(prev => ({
          ...prev,
          yAxis: numericKeys.find(key => key !== chartConfig.xAxis) || numericKeys[0]
        }))
      } else {
        // 如果没有纯数字字段，选择与X轴不同的字段
        const otherKey = dataKeys.find(key => key !== chartConfig.xAxis && key !== chartConfig.yAxis)
        if (otherKey) {
          setChartConfig(prev => ({ ...prev, yAxis: otherKey }))
        }
      }
    }
  }

  const handleDataSubmit = (data: any[]) => {
    // 验证数据是否有效
    if (!data || data.length === 0) {
      console.warn('尝试提交空数据，忽略')
      return
    }

    setChartData(data)
    autoSetDataAxes(data)
  }

  const handleDataGenerated = (data: any[]) => {
    handleDataSubmit(data)
  }

  const handleClearData = () => {
    setChartData([])
    setChartConfig(prev => ({
      ...prev,
      xAxis: "",
      yAxis: ""
    }))
  }

  const dataKeys = chartData.length > 0 ? Object.keys(chartData[0]) : []

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 简洁的顶部导航栏 */}
      <header className="bg-white border-b border-gray-200">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-semibold text-gray-900">
                数据可视化
              </h1>
            </div>
            <div className="text-sm text-gray-500">
              {chartData.length > 0 ? `${chartData.length} 条数据` : '暂无数据'}
            </div>
          </div>
        </div>
      </header>

      {/* 主内容区域 */}
      <main className="flex gap-4 p-4 h-[calc(100vh-72px)]">
        {/* 左侧 - 数据输入面板 */}
        <div className="w-96 flex-shrink-0">
          <div className="h-full bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
              <h2 className="font-semibold text-gray-900 flex items-center gap-2">
                <Upload className="w-4 h-4 text-gray-600" />
                数据输入
              </h2>
              <p className="text-gray-600 text-sm mt-1">选择数据源开始创建</p>
            </div>
            <div className="p-6 h-[calc(100%-80px)] overflow-y-auto">
              <DataInputTabs
                onDataSubmit={handleDataSubmit}
                onDataGenerated={handleDataGenerated}
                onClearData={handleClearData}
              />
            </div>
          </div>
        </div>

        {/* 中间 - 图表展示区域 */}
        <div className="flex-1 min-w-0">
          <div className="h-full bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            {chartData.length > 0 ? (
              <>
                <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="font-semibold text-gray-900">
                        {chartConfig.title || '数据图表'}
                      </h2>
                      <p className="text-gray-600 text-sm mt-1">
                        {chartConfig.type === 'bar' ? '柱状图' :
                         chartConfig.type === 'line' ? '折线图' :
                         chartConfig.type === 'area' ? '面积图' :
                         chartConfig.type === 'pie' ? '饼图' : '散点图'}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      {[
                        { type: 'bar', icon: BarChart3, label: '柱状图' },
                        { type: 'line', icon: LineChart, label: '折线图' },
                        { type: 'area', icon: AreaChart, label: '面积图' },
                        { type: 'pie', icon: PieChart, label: '饼图' },
                        { type: 'scatter', icon: ScatterChart, label: '散点图' }
                      ].map(({ type, icon: Icon, label }) => (
                        <button
                          key={type}
                          onClick={() => setChartConfig(prev => ({ ...prev, type: type as any }))}
                          className={`flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                            chartConfig.type === type
                              ? 'bg-blue-600 text-white'
                              : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
                          }`}
                          title={label}
                        >
                          <Icon className="w-4 h-4" />
                          <span className="hidden sm:inline">{label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="p-6 h-[calc(100%-80px)] overflow-auto">
                  <ChartVisualization data={chartData} config={chartConfig} />
                </div>
              </>
            ) : (
              <div className="h-full flex items-center justify-center">
                <div className="text-center px-8">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <BarChart3 className="w-8 h-8 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    创建您的第一个图表
                  </h3>
                  <p className="text-gray-600 max-w-sm mx-auto">
                    在左侧输入数据，选择图表类型，自定义样式，即可生成精美的可视化图表
                  </p>
                  <div className="mt-6 flex items-center justify-center gap-6">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Bot className="w-4 h-4" />
                      <span>AI生成</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Upload className="w-4 h-4" />
                      <span>文件上传</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Edit3 className="w-4 h-4" />
                      <span>手动输入</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 右侧 - 设置面板 */}
        <div className="w-80 flex-shrink-0">
          <div className="h-full bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
              <h2 className="font-semibold text-gray-900 flex items-center gap-2">
                <Settings className="w-4 h-4 text-gray-600" />
                图表设置
              </h2>
              <p className="text-gray-600 text-sm mt-1">自定义图表外观</p>
            </div>
            {chartData.length > 0 && (
              <div className="p-6 h-[calc(100%-80px)] overflow-y-auto space-y-6">
                {/* Quick Settings */}
                <div>
                  <h3 className="text-sm font-medium text-gray-900 mb-4 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-gray-600" />
                    Quick Settings
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700">Chart Title</label>
                      <input
                        type="text"
                        value={chartConfig.title}
                        onChange={(e) => setChartConfig(prev => ({ ...prev, title: e.target.value }))}
                        placeholder="请输入图表标题"
                        className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-sm font-medium text-gray-700">X Axis</label>
                        <select
                          value={chartConfig.xAxis}
                          onChange={(e) => setChartConfig(prev => ({ ...prev, xAxis: e.target.value }))}
                          className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        >
                          {dataKeys.map(key => (
                            <option key={key} value={key}>{key}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Y Axis</label>
                        <select
                          value={chartConfig.yAxis}
                          onChange={(e) => setChartConfig(prev => ({ ...prev, yAxis: e.target.value }))}
                          className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        >
                          {dataKeys.map(key => (
                            <option key={key} value={key}>{key}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Style Settings */}
                <div>
                  <h3 className="text-sm font-medium text-gray-900 mb-4 flex items-center gap-2">
                    <Palette className="w-4 h-4 text-gray-600" />
                    Style Settings
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700">Color Scheme</label>
                      <select
                        value={chartConfig.colorScheme}
                        onChange={(e) => setChartConfig(prev => ({ ...prev, colorScheme: e.target.value as any }))}
                        className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      >
                        <option value="default">Default</option>
                        <option value="vibrant">Vibrant</option>
                        <option value="pastel">Pastel</option>
                        <option value="dark">Dark</option>
                        <option value="colorful">Colorful</option>
                      </select>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-sm font-medium text-gray-700">线条宽度</label>
                        <input
                          type="number"
                          min="1"
                          max="10"
                          value={chartConfig.strokeWidth}
                          onChange={(e) => setChartConfig(prev => ({ ...prev, strokeWidth: Number(e.target.value) }))}
                          className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">透明度</label>
                        <input
                          type="number"
                          min="0"
                          max="1"
                          step="0.1"
                          value={chartConfig.opacity}
                          onChange={(e) => setChartConfig(prev => ({ ...prev, opacity: Number(e.target.value) }))}
                          className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700">动画时长 (毫秒)</label>
                      <input
                        type="number"
                        min="0"
                        max="5000"
                        step="100"
                        value={chartConfig.animationDuration}
                        onChange={(e) => setChartConfig(prev => ({ ...prev, animationDuration: Number(e.target.value) }))}
                        className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                  </div>
                </div>

                {/* 显示选项 */}
                <div>
                  <h3 className="text-sm font-medium text-gray-900 mb-4 flex items-center gap-2">
                    <Grid3x3 className="w-4 h-4 text-gray-600" />
                    显示选项
                  </h3>
                  <div className="space-y-3">
                    {[
                      { key: 'showGrid', label: '显示网格', icon: Grid3x3 },
                      { key: 'showLegend', label: '显示图例', icon: List },
                      { key: 'showTooltip', label: '显示提示', icon: MessageSquare },
                      { key: 'showDataLabels', label: '显示数据标签', icon: Tag }
                    ].map(({ key, label, icon: Icon }) => (
                      <label key={key} className="flex items-center justify-between cursor-pointer">
                        <div className="flex items-center gap-2">
                          <Icon className="w-4 h-4 text-gray-600" />
                          <span className="text-sm font-medium text-gray-700">{label}</span>
                        </div>
                        <input
                          type="checkbox"
                          checked={chartConfig[key as keyof ChartConfigType] as boolean}
                          onChange={(e) => setChartConfig(prev => ({ ...prev, [key]: e.target.checked }))}
                          className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                        />
                      </label>
                    ))}
                  </div>
                </div>

                {/* 颜色预览 */}
                <div>
                  <h3 className="text-sm font-medium text-gray-900 mb-4 flex items-center gap-2">
                    <Palette className="w-4 h-4 text-gray-600" />
                    颜色预览
                  </h3>
                  <div className="flex gap-2">
                    {['#8884d8', '#82ca9d', '#ffc658', '#ff7c7c', '#8dd1e1'].map((color, index) => (
                      <div
                        key={index}
                        className="w-8 h-8 rounded border border-gray-300"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {chartData.length === 0 && (
              <div className="h-full flex items-center justify-center">
                <div className="text-center px-8">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Settings className="w-6 h-6 text-gray-400" />
                  </div>
                  <p className="text-gray-600 text-sm">
                    数据输入后设置将显示在此处
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}