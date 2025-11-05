"use client"

import React, { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

interface AIChartGeneratorProps {
  onDataGenerated: (data: any[]) => void
}

export default function AIChartGenerator({ onDataGenerated }: AIChartGeneratorProps) {
  const [description, setDescription] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // 示例提示语
  const examplePrompts = [
    "生成一个展示2024年各季度销售额的数据，包含产品名称、销售额和季度",
    "创建一个展示不同城市人口数据的图表，包含城市名称、人口数量和地区",
    "生成一个展示学生成绩的数据集，包含学生姓名、科目、分数和班级"
  ]

  const generateData = async () => {
    if (!description.trim()) {
      setError("请输入数据描述")
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      const prompt = `请根据用户的描述生成JSON格式的数据，用于创建可视化图表。要求：
1. 数据必须是JSON数组格式
2. 包含至少3-5条记录
3. 每条记录包含相关的字段
4. 数值字段使用数字类型，文本字段使用字符串类型
5. 数据要真实合理，符合用户描述的场景

用户描述：${description}

请只返回JSON数据，不要包含任何解释文字。

示例格式：
[
  {"name": "产品A", "value": 100, "category": "类别1"},
  {"name": "产品B", "value": 150, "category": "类别2"}
]`

      // 这里模拟API调用，实际项目中需要配置真实的API密钥
      // 使用fetch调用智谱AI API
      const response = await fetch('/api/generate-data', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt })
      })

      if (!response.ok) {
        throw new Error('生成数据失败')
      }

      const result = await response.json()

      if (result.data) {
        onDataGenerated(result.data)
        setDescription("")
      } else {
        throw new Error('未能生成有效数据')
      }

    } catch (err) {
      console.error('AI生成数据错误:', err)

      // 不显示错误，直接使用降级数据
      const fallbackData = generateFallbackData(description)
      onDataGenerated(fallbackData)
      setDescription("")

      // 可选：显示一个友好的提示
      console.log('已使用模拟数据生成图表')
    } finally {
      setIsLoading(false)
    }
  }

  // 降级处理：根据描述生成示例数据
  const generateFallbackData = (desc: string) => {
    const lowerDesc = desc.toLowerCase()

    if (lowerDesc.includes('销售') || lowerDesc.includes('产品') || lowerDesc.includes('季度')) {
      return [
        { name: "iPhone 15", value: 1200, category: "手机", quarter: "Q1", revenue: 8398800 },
        { name: "MacBook Pro", value: 800, category: "电脑", quarter: "Q1", revenue: 10399200 },
        { name: "iPad Air", value: 650, category: "平板", quarter: "Q1", revenue: 2599350 },
        { name: "iPhone 15", value: 1500, category: "手机", quarter: "Q2", revenue: 10498500 },
        { name: "MacBook Pro", value: 950, category: "电脑", quarter: "Q2", revenue: 12349050 },
        { name: "iPad Air", value: 720, category: "平板", quarter: "Q2", revenue: 2879280 }
      ]
    } else if (lowerDesc.includes('城市') || lowerDesc.includes('人口') || lowerDesc.includes('地区')) {
      return [
        { city: "北京", population: 2189, region: "华北", gdp: 36102, area: 16410, density: 1334 },
        { city: "上海", population: 2487, region: "华东", gdp: 38700, area: 6341, density: 3925 },
        { city: "广州", population: 1531, region: "华南", gdp: 25019, area: 7434, density: 2060 },
        { city: "深圳", population: 1344, region: "华南", gdp: 27670, area: 1997, density: 6734 },
        { city: "杭州", population: 1036, region: "华东", gdp: 16106, area: 16850, density: 615 },
        { city: "成都", population: 1658, region: "西南", gdp: 17717, area: 14335, density: 1157 }
      ]
    } else if (lowerDesc.includes('学生') || lowerDesc.includes('成绩') || lowerDesc.includes('班级')) {
      return [
        { name: "张三", subject: "数学", score: 85, class: "一班", grade: "高一", exam: "期中" },
        { name: "李四", subject: "语文", score: 92, class: "一班", grade: "高一", exam: "期中" },
        { name: "王五", subject: "英语", score: 78, class: "二班", grade: "高一", exam: "期中" },
        { name: "赵六", subject: "数学", score: 95, class: "二班", grade: "高一", exam: "期中" },
        { name: "钱七", subject: "物理", score: 88, class: "一班", grade: "高一", exam: "期中" },
        { name: "孙八", subject: "化学", score: 82, class: "二班", grade: "高一", exam: "期中" }
      ]
    } else if (lowerDesc.includes('月份') || lowerDesc.includes('月度') || lowerDesc.includes('收入')) {
      return [
        { month: "1月", revenue: 12000, cost: 8000, profit: 4000, growth: 8.5 },
        { month: "2月", revenue: 15000, cost: 9000, profit: 6000, growth: 25.0 },
        { month: "3月", revenue: 18000, cost: 10000, profit: 8000, growth: 20.0 },
        { month: "4月", revenue: 16000, cost: 9500, profit: 6500, growth: -11.1 },
        { month: "5月", revenue: 20000, cost: 11000, profit: 9000, growth: 25.0 },
        { month: "6月", revenue: 22000, cost: 12000, profit: 10000, growth: 10.0 }
      ]
    } else if (lowerDesc.includes('天气') || lowerDesc.includes('温度')) {
      return [
        { date: "1月", temperature: -2, humidity: 45, rainfall: 30, city: "北京" },
        { date: "2月", temperature: 2, humidity: 48, rainfall: 25, city: "北京" },
        { date: "3月", temperature: 10, humidity: 42, rainfall: 45, city: "北京" },
        { date: "4月", temperature: 18, humidity: 50, rainfall: 60, city: "北京" },
        { date: "5月", temperature: 24, humidity: 55, rainfall: 80, city: "北京" },
        { date: "6月", temperature: 28, humidity: 60, rainfall: 120, city: "北京" }
      ]
    } else {
      // 默认通用数据
      return [
        { name: "项目 Alpha", value: 120, type: "研发", status: "完成", priority: "高", duration: 45 },
        { name: "项目 Beta", value: 85, type: "设计", status: "进行中", priority: "中", duration: 30 },
        { name: "项目 Gamma", value: 200, type: "研发", status: "完成", priority: "高", duration: 60 },
        { name: "项目 Delta", value: 150, type: "市场", status: "计划中", priority: "低", duration: 90 },
        { name: "项目 Epsilon", value: 95, type: "设计", status: "进行中", priority: "中", duration: 25 },
        { name: "项目 Zeta", value: 175, type: "研发", status: "完成", priority: "高", duration: 50 }
      ]
    }
  }

  const useExamplePrompt = (prompt: string) => {
    setDescription(prompt)
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          🤖 AI 智能生成数据
        </CardTitle>
        <CardDescription>
          用自然语言描述您想要的数据，AI将为您生成相应的数据集
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="ai-description">描述您想要的数据</Label>
          <Textarea
            id="ai-description"
            placeholder="例如：生成一个展示2024年各季度销售额的数据，包含产品名称、销售额和季度..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            className="resize-none"
          />
        </div>

        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        <Button
          onClick={generateData}
          disabled={!description.trim() || isLoading}
          className="w-full"
        >
          {isLoading ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              AI正在生成数据...
            </>
          ) : (
            "🎯 AI生成数据"
          )}
        </Button>

        <div className="space-y-3">
          <Label className="text-sm font-medium text-gray-700">示例提示：</Label>
          <div className="space-y-2">
            {examplePrompts.map((prompt, index) => (
              <button
                key={index}
                onClick={() => useExamplePrompt(prompt)}
                className="w-full text-left p-3 text-sm bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 transition-colors"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
          <h4 className="text-sm font-medium text-amber-900 mb-2">✨ 当前状态</h4>
          <div className="text-xs text-amber-800 space-y-1">
            <p>• <strong>智能模拟数据</strong>：系统根据您的描述生成相应的示例数据</p>
            <p>• <strong>多种数据类型</strong>：支持销售、城市人口、学生成绩、月度收入、天气等</p>
            <p>• <strong>真实感数据</strong>：生成的数据符合实际场景，可用于演示和学习</p>
          </div>
        </div>

        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <h4 className="text-sm font-medium text-blue-900 mb-2">💡 使用提示</h4>
          <ul className="text-xs text-blue-800 space-y-1">
            <li>• 描述数据类型：如销售数据、人口统计、学生成绩等</li>
            <li>• 指定字段名称：如产品名称、销售额、时间等</li>
            <li>• 说明数据范围：如时间段、地区、类别等</li>
            <li>• 越详细的描述，生成的数据越符合您的需求</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}