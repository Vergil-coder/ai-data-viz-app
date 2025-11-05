"use client"

import React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

export interface ChartConfig {
  type: "bar" | "line" | "area" | "pie" | "scatter"
  title: string
  xAxis: string
  yAxis: string
  showGrid: boolean
  showLegend: boolean
  showTooltip: boolean
  animationDuration: number
  colorScheme: "default" | "vibrant" | "pastel" | "dark" | "colorful"
  strokeWidth: number
  showDataLabels: boolean
  opacity: number
}

interface ChartEditorProps {
  config: ChartConfig
  onConfigChange: (config: ChartConfig) => void
  dataKeys: string[]
}

const colorSchemes = {
  default: ['#8884d8', '#82ca9d', '#ffc658', '#ff7c7c', '#8dd1e1'],
  vibrant: ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#6c5ce7'],
  pastel: ['#ffeaa7', '#fab1a0', '#74b9ff', '#a29bfe', '#fd79a8'],
  dark: ['#2d3436', '#636e72', '#b2bec3', '#dfe6e9', '#74b9ff'],
  colorful: ['#e17055', '#fdcb6e', '#00b894', '#00cec9', '#6c5ce7']
}

export default function ChartEditor({ config, onConfigChange, dataKeys }: ChartEditorProps) {
  const updateConfig = (updates: Partial<ChartConfig>) => {
    onConfigChange({ ...config, ...updates })
  }

  return (
    <Card className="w-full">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-lg">
          ⚙️ 图表设置
        </CardTitle>
        <CardDescription className="text-sm">
          自定义图表外观和显示效果
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 pt-0">
        {/* 基本设置 */}
        <div className="space-y-4">
          <h4 className="text-sm font-medium text-gray-900 dark:text-white">基本设置</h4>

          <div className="space-y-2">
            <Label htmlFor="chart-title">图表标题</Label>
            <Input
              id="chart-title"
              value={config.title}
              onChange={(e) => updateConfig({ title: e.target.value })}
              placeholder="输入图表标题"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="chart-type">图表类型</Label>
            <Select value={config.type} onValueChange={(value: any) => updateConfig({ type: value })}>
              <SelectTrigger>
                <SelectValue placeholder="选择图表类型" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="bar">柱状图</SelectItem>
                <SelectItem value="line">折线图</SelectItem>
                <SelectItem value="area">面积图</SelectItem>
                <SelectItem value="pie">饼图</SelectItem>
                <SelectItem value="scatter">散点图</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="x-axis">X轴数据</Label>
              <Select value={config.xAxis} onValueChange={(value) => updateConfig({ xAxis: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="选择X轴" />
                </SelectTrigger>
                <SelectContent>
                  {dataKeys.map(key => (
                    <SelectItem key={key} value={key}>{key}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="y-axis">Y轴数据</Label>
              <Select value={config.yAxis} onValueChange={(value) => updateConfig({ yAxis: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="选择Y轴" />
                </SelectTrigger>
                <SelectContent>
                  {dataKeys.map(key => (
                    <SelectItem key={key} value={key}>{key}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* 样式设置 */}
        <div className="space-y-4">
          <h4 className="text-sm font-medium text-gray-900 dark:text-white">样式设置</h4>

          <div className="space-y-2">
            <Label htmlFor="color-scheme">配色方案</Label>
            <Select value={config.colorScheme} onValueChange={(value: any) => updateConfig({ colorScheme: value })}>
              <SelectTrigger>
                <SelectValue placeholder="选择配色" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="default">默认</SelectItem>
                <SelectItem value="vibrant">鲜艳</SelectItem>
                <SelectItem value="pastel">柔和</SelectItem>
                <SelectItem value="dark">深色</SelectItem>
                <SelectItem value="colorful">多彩</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="stroke-width">线条宽度</Label>
              <Input
                id="stroke-width"
                type="number"
                min="1"
                max="10"
                value={config.strokeWidth}
                onChange={(e) => updateConfig({ strokeWidth: Number(e.target.value) })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="opacity">透明度</Label>
              <Input
                id="opacity"
                type="number"
                min="0"
                max="1"
                step="0.1"
                value={config.opacity}
                onChange={(e) => updateConfig({ opacity: Number(e.target.value) })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="animation-duration">动画时长 (毫秒)</Label>
            <Input
              id="animation-duration"
              type="number"
              min="0"
              max="5000"
              step="100"
              value={config.animationDuration}
              onChange={(e) => updateConfig({ animationDuration: Number(e.target.value) })}
            />
          </div>
        </div>

        {/* 显示选项 */}
        <div className="space-y-4">
          <h4 className="text-sm font-medium text-gray-900 dark:text-white">显示选项</h4>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="show-grid" className="text-sm">显示网格</Label>
              <Switch
                id="show-grid"
                checked={config.showGrid}
                onCheckedChange={(checked) => updateConfig({ showGrid: checked })}
              />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="show-legend" className="text-sm">显示图例</Label>
              <Switch
                id="show-legend"
                checked={config.showLegend}
                onCheckedChange={(checked) => updateConfig({ showLegend: checked })}
              />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="show-data-labels" className="text-sm">显示数据标签</Label>
              <Switch
                id="show-data-labels"
                checked={config.showDataLabels}
                onCheckedChange={(checked) => updateConfig({ showDataLabels: checked })}
              />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="show-tooltip" className="text-sm">显示提示框</Label>
              <Switch
                id="show-tooltip"
                checked={config.showTooltip}
                onCheckedChange={(checked) => updateConfig({ showTooltip: checked })}
              />
            </div>
          </div>
        </div>

        {/* 颜色预览 */}
        <div className="space-y-4">
          <h4 className="text-sm font-medium text-gray-900 dark:text-white">颜色预览</h4>
          <div className="flex gap-2">
            {colorSchemes[config.colorScheme].map((color, index) => (
              <div
                key={index}
                className="w-6 h-6 rounded border border-gray-200"
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}