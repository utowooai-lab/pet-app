import { useState } from "react"
import { useNavigate } from "react-router-dom"

interface Record {
  day: number
  type: "bath" | "deworm" | "vaccine" | "walk"
  note: string
}

const records: Record[] = [
  { day: 3, type: "bath", note: "美容店洗澡+修剪" },
  { day: 8, type: "deworm", note: "体内驱虫（拜宠清）" },
  { day: 12, type: "bath", note: "在家洗澡" },
  { day: 15, type: "walk", note: "公园散步30分钟" },
  { day: 20, type: "bath", note: "美容店洗澡+造型" },
  { day: 22, type: "deworm", note: "体外驱虫（福来恩）" },
  { day: 25, type: "vaccine", note: "狂犬疫苗加强" },
]

const typeInfo = {
  bath: { emoji: "🛁", label: "洗澡", color: "bg-blue-100 text-blue-600" },
  deworm: { emoji: "💊", label: "驱虫", color: "bg-purple-100 text-purple-600" },
  vaccine: { emoji: "💉", label: "疫苗", color: "bg-green-100 text-green-600" },
  walk: { emoji: "🦮", label: "遛狗", color: "bg-orange-100 text-orange-600" },
}

export default function CalendarPage() {
  const navigate = useNavigate()
  const today = new Date()
  const currentMonth = today.getMonth() + 1
  const todayDate = today.getDate()
  const [selectedDay, setSelectedDay] = useState<number | null>(todayDate)

  const daysInMonth = 31
  const firstDayOfWeek = new Date(today.getFullYear(), today.getMonth(), 1).getDay()

  const getDayRecords = (day: number) => records.filter((r) => r.day === day)
  const selectedRecords = selectedDay ? getDayRecords(selectedDay) : []

  // 统计
  const stats = {
    bath: records.filter((r) => r.type === "bath").length,
    deworm: records.filter((r) => r.type === "deworm").length,
    vaccine: records.filter((r) => r.type === "vaccine").length,
    walk: records.filter((r) => r.type === "walk").length,
  }

  return (
    <div className="h5-container pb-6">
      {/* 顶部 */}
      <header className="safe-top bg-gradient-to-b from-orange-400 to-amber-300 px-4 py-3 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="text-white flex items-center gap-1">
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M15 18l-6-6 6-6" strokeLinecap="round" />
          </svg>
        </button>
        <span className="text-white font-bold">📅 {currentMonth}月记录</span>
        <div className="w-5" />
      </header>

      <div className="px-4 pt-4 space-y-4">
        {/* 统计卡片 */}
        <div className="grid grid-cols-4 gap-2">
          {(["bath", "deworm", "vaccine", "walk"] as const).map((t) => (
            <div key={t} className="bg-white rounded-2xl p-3 text-center shadow-sm">
              <div className="text-2xl">{typeInfo[t].emoji}</div>
              <div className={`text-lg font-bold mt-1 ${typeInfo[t].color.split(" ")[1]}`}>{stats[t]}</div>
              <div className="text-[10px] text-slate-400">{typeInfo[t].label}</div>
            </div>
          ))}
        </div>

        {/* 日历 */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="grid grid-cols-7 gap-1 text-center mb-2">
            {["日", "一", "二", "三", "四", "五", "六"].map((d) => (
              <div key={d} className="text-xs text-slate-400 font-medium py-1">{d}</div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {/* 空白填充 */}
            {Array.from({ length: firstDayOfWeek }, (_, i) => (
              <div key={`empty-${i}`} />
            ))}
            {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
              const dayRecs = getDayRecords(day)
              const isToday = day === todayDate
              const isSelected = day === selectedDay
              const isPast = day < todayDate
              return (
                <button
                  key={day}
                  onClick={() => setSelectedDay(day)}
                  className={`relative aspect-square flex flex-col items-center justify-center rounded-xl text-xs transition-all ${
                    isSelected
                      ? "bg-orange-400 text-white font-bold shadow-md"
                      : isToday
                      ? "bg-orange-100 text-orange-600 font-bold"
                      : isPast
                      ? "text-slate-400"
                      : "text-slate-600"
                  }`}
                >
                  {day}
                  {dayRecs.length > 0 && (
                    <div className="flex gap-0.5 absolute bottom-0.5">
                      {dayRecs.map((r, i) => (
                        <span key={i} className="text-[7px] leading-none">{typeInfo[r.type].emoji}</span>
                      ))}
                    </div>
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* 选中日期的记录 */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="font-bold text-slate-800 text-sm">
              {selectedDay}日 的记录
            </span>
            <button className="text-xs text-orange-400">+ 添加记录</button>
          </div>
          {selectedRecords.length > 0 ? (
            <div className="space-y-2">
              {selectedRecords.map((r, i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${typeInfo[r.type].color}`}>
                    {typeInfo[r.type].emoji}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-slate-700">{typeInfo[r.type].label}</div>
                    <div className="text-xs text-slate-400">{r.note}</div>
                  </div>
                  <span className="text-xs text-slate-300">{currentMonth}月{selectedDay}日</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-6 text-slate-300">
              <div className="text-3xl mb-2">🐾</div>
              <p className="text-xs">这天没有记录哦</p>
            </div>
          )}
        </div>

        {/* 图例 */}
        <div className="flex items-center justify-center gap-4 text-xs text-slate-400">
          {(Object.keys(typeInfo) as (keyof typeof typeInfo)[]).map((t) => (
            <div key={t} className="flex items-center gap-1">
              <span>{typeInfo[t].emoji}</span>
              <span>{typeInfo[t].label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
