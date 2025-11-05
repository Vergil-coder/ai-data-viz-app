"use client"

import React from "react"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  AreaChart,
  Area,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
  LabelList
} from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartConfig } from "./ChartEditor"

interface ChartVisualizationProps {
  data: any[]
  config: ChartConfig
}

const colorSchemes = {
  default: ['#8884d8', '#82ca9d', '#ffc658', '#ff7c7c', '#8dd1e1'],
  vibrant: ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#6c5ce7'],
  pastel: ['#ffeaa7', '#fab1a0', '#74b9ff', '#a29bfe', '#fd79a8'],
  dark: ['#2d3436', '#636e72', '#b2bec3', '#dfe6e9', '#74b9ff'],
  colorful: ['#e17055', '#fdcb6e', '#00b894', '#00cec9', '#6c5ce7']
}

export default function ChartVisualization({ data, config }: ChartVisualizationProps) {
  if (!data || data.length === 0) return null

  const colors = colorSchemes[config.colorScheme]

  const renderChart = () => {
    const commonProps = {
      width: "100%",
      height: 400,
      data: data,
      margin: { top: 20, right: 30, left: 20, bottom: 60 }
    }

    const tooltipConfig = config.showTooltip ? <Tooltip /> : null
    const legendConfig = config.showLegend ? <Legend /> : null
    const gridConfig = config.showGrid ? <CartesianGrid strokeDasharray="3 3" /> : null

    switch (config.type) {
      case "bar":
        return (
          <ResponsiveContainer {...commonProps}>
            <BarChart data={data} margin={commonProps.margin}>
              {gridConfig}
              <XAxis
                dataKey={config.xAxis}
                angle={-45}
                textAnchor="end"
                height={100}
              />
              <YAxis />
              {tooltipConfig}
              {legendConfig}
              <Bar
                dataKey={config.yAxis}
                fill={colors[0]}
                animationDuration={config.animationDuration}
                opacity={config.opacity}
              >
                {config.showDataLabels && (
                  <LabelList dataKey={config.yAxis} position="top" />
                )}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )

      case "line":
        return (
          <ResponsiveContainer {...commonProps}>
            <LineChart data={data} margin={commonProps.margin}>
              {gridConfig}
              <XAxis
                dataKey={config.xAxis}
                angle={-45}
                textAnchor="end"
                height={100}
              />
              <YAxis />
              {tooltipConfig}
              {legendConfig}
              <Line
                type="monotone"
                dataKey={config.yAxis}
                stroke={colors[0]}
                strokeWidth={config.strokeWidth}
                animationDuration={config.animationDuration}
                dot={{ fill: colors[0], opacity: config.opacity }}
              >
                {config.showDataLabels && (
                  <LabelList dataKey={config.yAxis} position="top" />
                )}
              </Line>
            </LineChart>
          </ResponsiveContainer>
        )

      case "area":
        return (
          <ResponsiveContainer {...commonProps}>
            <AreaChart data={data} margin={commonProps.margin}>
              {gridConfig}
              <XAxis
                dataKey={config.xAxis}
                angle={-45}
                textAnchor="end"
                height={100}
              />
              <YAxis />
              {tooltipConfig}
              {legendConfig}
              <Area
                type="monotone"
                dataKey={config.yAxis}
                stroke={colors[0]}
                fill={colors[0]}
                fillOpacity={config.opacity}
                strokeWidth={config.strokeWidth}
                animationDuration={config.animationDuration}
              >
                {config.showDataLabels && (
                  <LabelList dataKey={config.yAxis} position="top" />
                )}
              </Area>
            </AreaChart>
          </ResponsiveContainer>
        )

      case "pie":
        return (
          <ResponsiveContainer {...commonProps}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) =>
                  config.showDataLabels ? `${name}: ${(percent * 100).toFixed(0)}%` : null
                }
                outerRadius={120}
                fill={colors[0]}
                dataKey={config.yAxis}
                nameKey={config.xAxis}
                animationDuration={config.animationDuration}
              >
                {data.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={colors[index % colors.length]}
                    opacity={config.opacity}
                  />
                ))}
              </Pie>
              {tooltipConfig}
              {legendConfig}
            </PieChart>
          </ResponsiveContainer>
        )

      case "scatter":
        return (
          <ResponsiveContainer {...commonProps}>
            <ScatterChart data={data} margin={commonProps.margin}>
              {gridConfig}
              <XAxis
                dataKey={config.xAxis}
                type="number"
                domain={['dataMin', 'dataMax']}
              />
              <YAxis
                dataKey={config.yAxis}
                type="number"
                domain={['dataMin', 'dataMax']}
              />
              {tooltipConfig}
              {legendConfig}
              <Scatter
                dataKey={config.yAxis}
                fill={colors[0]}
                opacity={config.opacity}
                animationDuration={config.animationDuration}
              >
                {data.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={colors[index % colors.length]}
                  />
                ))}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
        )

      default:
        return null
    }
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>
          {config.title || "数据可视化图表"}
        </CardTitle>
        <CardDescription>
          基于您的数据生成的 {config.type === 'bar' ? '柱状图' :
                           config.type === 'line' ? '折线图' :
                           config.type === 'area' ? '面积图' :
                           config.type === 'pie' ? '饼图' : '散点图'}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="mt-6">
          {renderChart()}
        </div>

        <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <h4 className="text-sm font-medium mb-2">数据预览</h4>
          <div className="text-xs text-gray-600 dark:text-gray-300 overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  {Object.keys(data[0] || {}).map(key => (
                    <th key={key} className="text-left p-2">{key}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.slice(0, 5).map((item, index) => (
                  <tr key={index} className="border-b border-gray-100 dark:border-gray-700">
                    {Object.values(item).map((value: any, idx) => (
                      <td key={idx} className="p-2">{String(value)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            {data.length > 5 && (
              <p className="text-center text-gray-500 dark:text-gray-400 mt-2">
                ... 还有 {data.length - 5} 行数据
              </p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}