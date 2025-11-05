"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import DataInput from "@/components/DataInput"
import AIChartGenerator from "@/components/AIChartGenerator"

interface DataInputTabsProps {
  onDataSubmit: (data: any[]) => void
  onDataGenerated: (data: any[]) => void
  onClearData?: () => void
}

export default function DataInputTabs({ onDataSubmit, onDataGenerated, onClearData }: DataInputTabsProps) {
  return (
    <div className="w-full">
      <Tabs defaultValue="ai" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="ai" className="flex items-center gap-2">
            🤖 AI生成
          </TabsTrigger>
          <TabsTrigger value="manual" className="flex items-center gap-2">
            📊 手动输入
          </TabsTrigger>
        </TabsList>

        <TabsContent value="ai" className="mt-4">
          <AIChartGenerator onDataGenerated={onDataGenerated} />
        </TabsContent>

        <TabsContent value="manual" className="mt-4">
          <DataInput onDataSubmit={onDataSubmit} onClearData={onClearData} />
        </TabsContent>
      </Tabs>
    </div>
  )
}