import { NextRequest, NextResponse } from 'next/server'

// 模拟的API密钥，实际使用时应该从环境变量中获取
const ZHIPU_API_KEY = process.env.ZHIPU_API_KEY || 'your-api-key-here'

export async function POST(request: NextRequest) {
  try {
    const { prompt } = await request.json()

    if (!prompt) {
      return NextResponse.json(
        { error: 'Prompt is required' },
        { status: 400 }
      )
    }

    // 如果没有配置API密钥，返回模拟数据
    if (!ZHIPU_API_KEY || ZHIPU_API_KEY === 'your-api-key-here') {
      console.log('未配置智谱AI API密钥，返回模拟数据')
      const mockData = generateMockData(prompt)
      return NextResponse.json({ data: mockData })
    }

    // 调用智谱AI API
    try {
      // 设置更长的超时时间
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), 30000) // 30秒超时

      const response = await fetch('https://open.bigmodel.cn/api/paas/v4/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${ZHIPU_API_KEY}`,
          'Content-Type': 'application/json',
          'User-Agent': 'DataVizApp/1.0'
        },
        body: JSON.stringify({
          model: 'glm-4-flash',
          messages: [
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.7,
          max_tokens: 1000,
        }),
        signal: controller.signal
      })

      clearTimeout(timeoutId)

      if (!response.ok) {
        throw new Error(`API request failed: ${response.status}`)
      }

      const result = await response.json()
      const content = result.choices?.[0]?.message?.content

      if (!content) {
        throw new Error('No content received from AI')
      }

      // 尝试解析JSON数据
      let data
      try {
        // 提取JSON部分（如果AI返回了额外的文本）
        const jsonMatch = content.match(/\[[\s\S]*\]/) || content.match(/\{[\s\S]*\}/)
        const jsonContent = jsonMatch ? jsonMatch[0] : content
        data = JSON.parse(jsonContent)

        // 确保数据是数组格式
        if (!Array.isArray(data)) {
          data = [data]
        }
      } catch (parseError) {
        console.error('JSON解析失败:', parseError)
        console.error('AI返回的内容:', content)
        throw new Error('Failed to parse AI response as JSON')
      }

      return NextResponse.json({ data })

    } catch (apiError) {
      console.error('智谱AI API调用失败:', apiError)
      console.log('降级到模拟数据')
      // 降级到模拟数据
      const mockData = generateMockData(prompt)
      return NextResponse.json({ data: mockData })
    }

  } catch (error) {
    console.error('Generate data API error:', error)
    return NextResponse.json(
      { error: 'Failed to generate data' },
      { status: 500 }
    )
  }
}

// 生成模拟数据的函数
function generateMockData(prompt: string) {
  const lowerPrompt = prompt.toLowerCase()

  if (lowerPrompt.includes('销售') || lowerPrompt.includes('产品') || lowerPrompt.includes('季度')) {
    return [
      { name: "产品A", value: 120, category: "电子产品", quarter: "Q1", year: 2024 },
      { name: "产品B", value: 85, category: "家居用品", quarter: "Q1", year: 2024 },
      { name: "产品C", value: 200, category: "服装配饰", quarter: "Q1", year: 2024 },
      { name: "产品A", value: 150, category: "电子产品", quarter: "Q2", year: 2024 },
      { name: "产品B", value: 95, category: "家居用品", quarter: "Q2", year: 2024 },
      { name: "产品C", value: 180, category: "服装配饰", quarter: "Q2", year: 2024 }
    ]
  } else if (lowerPrompt.includes('城市') || lowerPrompt.includes('人口')) {
    return [
      { city: "北京", population: 2189, region: "华北", gdp: 36102, area: 16410 },
      { city: "上海", population: 2487, region: "华东", gdp: 38700, area: 6341 },
      { city: "广州", population: 1531, region: "华南", gdp: 25019, area: 7434 },
      { city: "深圳", population: 1344, region: "华南", gdp: 27670, area: 1997 },
      { city: "杭州", population: 1036, region: "华东", gdp: 16106, area: 16850 }
    ]
  } else if (lowerPrompt.includes('学生') || lowerPrompt.includes('成绩') || lowerPrompt.includes('班级')) {
    return [
      { name: "张三", subject: "数学", score: 85, class: "一班", grade: "高一" },
      { name: "李四", subject: "语文", score: 92, class: "一班", grade: "高一" },
      { name: "王五", subject: "英语", score: 78, class: "二班", grade: "高一" },
      { name: "赵六", subject: "数学", score: 95, class: "二班", grade: "高一" },
      { name: "钱七", subject: "物理", score: 88, class: "一班", grade: "高一" },
      { name: "孙八", subject: "化学", score: 82, class: "二班", grade: "高一" }
    ]
  } else if (lowerPrompt.includes('月份') || lowerPrompt.includes('月度')) {
    return [
      { month: "1月", revenue: 12000, cost: 8000, profit: 4000 },
      { month: "2月", revenue: 15000, cost: 9000, profit: 6000 },
      { month: "3月", revenue: 18000, cost: 10000, profit: 8000 },
      { month: "4月", revenue: 16000, cost: 9500, profit: 6500 },
      { month: "5月", revenue: 20000, cost: 11000, profit: 9000 },
      { month: "6月", revenue: 22000, cost: 12000, profit: 10000 }
    ]
  } else {
    // 默认通用数据
    return [
      { name: "项目A", value: 120, type: "类型1", status: "完成", priority: "高" },
      { name: "项目B", value: 85, type: "类型2", status: "进行中", priority: "中" },
      { name: "项目C", value: 200, type: "类型1", status: "完成", priority: "高" },
      { name: "项目D", value: 150, type: "类型3", status: "计划中", priority: "低" },
      { name: "项目E", value: 95, type: "类型2", status: "进行中", priority: "中" },
      { name: "项目F", value: 175, type: "类型3", status: "完成", priority: "高" }
    ]
  }
}