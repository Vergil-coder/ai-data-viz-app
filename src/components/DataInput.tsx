"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface DataInputProps {
  onDataSubmit: (data: any[]) => void
  onClearData?: () => void
}

export default function DataInput({ onDataSubmit, onClearData }: DataInputProps) {
  const [textInput, setTextInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleTextSubmit = () => {
    if (!textInput.trim()) {
      alert("请输入数据")
      return
    }

    try {
      setIsLoading(true)

      // 使用统一的解析函数
      const parsedData = parseDataFromText(textInput)

      // 验证解析后的数据是否有效
      if (!parsedData || parsedData.length === 0) {
        alert("解析的数据为空，请检查数据格式")
        return
      }

      onDataSubmit(parsedData)
      setTextInput("")
    } catch (error) {
      console.error('手动输入数据解析错误:', error)
      alert(`数据格式错误: ${error instanceof Error ? error.message : '请检查输入的数据格式'}`)
      // 解析失败时不清空现有数据
    } finally {
      setIsLoading(false)
    }
  }

  const parseDataFromText = (text: string) => {
    if (!text || text.trim().length === 0) {
      throw new Error("输入内容为空")
    }

    try {
      let parsedData
      if (text.trim().startsWith('[')) {
        // JSON format
        parsedData = JSON.parse(text)

        // 验证JSON数据结构
        if (!Array.isArray(parsedData)) {
          throw new Error("JSON数据必须是数组格式")
        }

        if (parsedData.length === 0) {
          throw new Error("JSON数组不能为空")
        }

        // 验证每个对象都有至少一个属性
        if (parsedData.some(item => !item || typeof item !== 'object' || Object.keys(item).length === 0)) {
          throw new Error("JSON数组中包含无效的对象")
        }

      } else {
        // CSV format
        const lines = text.trim().split('\n').filter(line => line.trim())
        if (lines.length < 2) {
          throw new Error("CSV数据至少需要标题行和一行数据")
        }

        const headers = lines[0].split(',').map(h => h.trim())
        if (headers.length === 0) {
          throw new Error("CSV标题行不能为空")
        }

        parsedData = lines.slice(1).map(line => {
          const values = line.split(',').map(v => v.trim())
          const obj: any = {}
          headers.forEach((header, index) => {
            const value = values[index] || '' // 处理缺少列的情况
            obj[header] = (value !== '' && !isNaN(Number(value))) ? Number(value) : value
          })
          return obj
        })

        if (parsedData.length === 0) {
          throw new Error("CSV中没有有效的数据行")
        }
      }

      return parsedData
    } catch (error) {
      if (error instanceof SyntaxError) {
        throw new Error("JSON格式错误，请检查括号和引号")
      }
      throw error
    }
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setIsLoading(true)
    const reader = new FileReader()

    reader.onload = (e) => {
      try {
        const content = e.target?.result as string

        if (!content || content.trim().length === 0) {
          alert("文件内容为空")
          setIsLoading(false)
          return
        }

        // 解析数据并直接提交
        const parsedData = parseDataFromText(content)

        // 验证解析后的数据是否有效
        if (!parsedData || parsedData.length === 0) {
          alert("文件中没有有效的数据")
          setIsLoading(false)
          return
        }

        onDataSubmit(parsedData)

        // 只有成功时才清空输入框和文件选择
        setTextInput("")
        event.target.value = ''

        setIsLoading(false)
      } catch (error) {
        console.error('文件解析错误:', error)
        alert(`文件解析失败: ${error instanceof Error ? error.message : '未知错误'}`)
        // 解析失败时重置文件选择，但不影响现有图表
        event.target.value = ''
        setIsLoading(false)
      }
    }

    reader.onerror = () => {
      alert("文件读取失败")
      event.target.value = ''
      setIsLoading(false)
    }

    reader.readAsText(file)
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>数据输入</CardTitle>
        <CardDescription>
          支持CSV或JSON格式的数据输入，可以直接粘贴文本或上传文件
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="file-upload">上传文件</Label>
          <Input
            id="file-upload"
            type="file"
            accept=".csv,.json,.txt"
            onChange={handleFileUpload}
            className="cursor-pointer"
          />
        </div>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-2 text-muted-foreground">或者</span>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="data-input">直接输入数据</Label>
          <Textarea
            id="data-input"
            placeholder="请输入CSV或JSON格式的数据...&#10;&#10;CSV示例：&#10;name,value,category&#10;产品A,100,类别1&#10;产品B,150,类别2&#10;&#10;JSON示例：&#10;[{&quot;name&quot;: &quot;产品A&quot;, &quot;value&quot;: 100, &quot;category&quot;: &quot;类别1&quot;}]"
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            rows={8}
            className="font-mono text-sm"
          />
        </div>

        <div className="flex gap-2">
          <Button
            onClick={handleTextSubmit}
            disabled={!textInput.trim() || isLoading}
            className="flex-1"
          >
            {isLoading ? "处理中..." : "生成图表"}
          </Button>
          {onClearData && (
            <Button
              variant="outline"
              onClick={onClearData}
              className="px-3"
              title="清除当前图表数据"
            >
              🗑️
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}