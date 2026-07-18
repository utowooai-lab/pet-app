import { useState } from "react"
import { useNavigate } from "react-router-dom"

interface ProfileData {
  name: string
  breed: string
  gender: string
  birthday: string
  age: string
  weight: string
  color: string
  microchip: string
  habits: string
  allergies: string
  favoriteFood: string
  notes: string
}

export default function ProfilePage() {
  const navigate = useNavigate()
  const [editing, setEditing] = useState(false)
  const [data, setData] = useState<ProfileData>({
    name: "豆豆",
    breed: "金毛寻回犬",
    gender: "男孩 ♂",
    birthday: "2023-04-15",
    age: "2岁3个月",
    weight: "28.5kg",
    color: "金色",
    microchip: "CHN-2023-04-8852",
    habits: "喜欢追球、爱游泳、每天早上要散步、听到门铃会叫",
    allergies: "对鸡肉过敏、花粉敏感",
    favoriteFood: "牛肉、三文鱼、胡萝卜",
    notes: "性格温顺友好，怕打雷，需要多陪伴",
  })

  const handleChange = (key: keyof ProfileData, value: string) => {
    setData((d) => ({ ...d, [key]: value }))
  }

  const fields: { key: keyof ProfileData; label: string; icon: string; type?: "text" | "date" | "textarea" }[] = [
    { key: "name", label: "名字", icon: "🏷️" },
    { key: "breed", label: "品种", icon: "🐕" },
    { key: "gender", label: "性别", icon: "⚥" },
    { key: "birthday", label: "出生日期", icon: "🎂", type: "date" },
    { key: "age", label: "年龄", icon: "📅" },
    { key: "weight", label: "体重", icon: "⚖️" },
    { key: "color", label: "毛色", icon: "🎨" },
    { key: "microchip", label: "芯片号", icon: "🔢" },
    { key: "habits", label: "生活习惯", icon: "🐾", type: "textarea" },
    { key: "allergies", label: "过敏信息", icon: "⚠️", type: "textarea" },
    { key: "favoriteFood", label: "喜爱的食物", icon: "🥩", type: "textarea" },
    { key: "notes", label: "备注", icon: "📝", type: "textarea" },
  ]

  return (
    <div className="h5-container pb-6">
      {/* 顶部 */}
      <header className="safe-top bg-gradient-to-b from-orange-400 to-amber-300 px-4 py-3 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="text-white flex items-center gap-1">
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M15 18l-6-6 6-6" strokeLinecap="round" />
          </svg>
        </button>
        <span className="text-white font-bold">📋 小狗档案</span>
        <button
          onClick={() => setEditing(!editing)}
          className="text-white text-sm font-medium"
        >
          {editing ? "完成" : "编辑"}
        </button>
      </header>

      <div className="px-4 pt-4 space-y-4">
        {/* 身份证卡片 */}
        <div className="relative bg-gradient-to-br from-amber-400 to-orange-500 rounded-3xl p-5 shadow-xl overflow-hidden">
          {/* 装饰 */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-10 -mt-10" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-8 -mb-8" />

          <div className="relative flex gap-4">
            {/* 左侧小狗图片 */}
            <div className="shrink-0">
              <div className="w-28 h-28 rounded-2xl bg-white/30 backdrop-blur flex items-center justify-center overflow-hidden border-2 border-white/40">
                <svg viewBox="0 0 100 100" className="w-24 h-24">
                  <ellipse cx="50" cy="62" rx="30" ry="24" fill="#D4A574" />
                  <ellipse cx="50" cy="68" rx="18" ry="14" fill="#F5DEB3" />
                  <circle cx="50" cy="38" r="26" fill="#D4A574" />
                  <path d="M 26 24 Q 14 10 12 26 Q 16 40 28 36 Z" fill="#B8895A" />
                  <path d="M 74 24 Q 86 10 88 26 Q 84 40 72 36 Z" fill="#B8895A" />
                  <ellipse cx="50" cy="48" rx="16" ry="13" fill="#FFF8DC" />
                  <circle cx="40" cy="36" r="3.5" fill="#1F2937" />
                  <circle cx="60" cy="36" r="3.5" fill="#1F2937" />
                  <circle cx="41" cy="35" r="1.2" fill="white" />
                  <circle cx="61" cy="35" r="1.2" fill="white" />
                  <ellipse cx="50" cy="46" rx="4" ry="3" fill="#1F2937" />
                  <path d="M 50 49 Q 50 55 45 55" stroke="#1F2937" strokeWidth="2" fill="none" strokeLinecap="round" />
                  <path d="M 50 49 Q 50 55 55 55" stroke="#1F2937" strokeWidth="2" fill="none" strokeLinecap="round" />
                  <ellipse cx="50" cy="56" rx="3" ry="4" fill="#F87171" />
                  <circle cx="32" cy="44" r="4" fill="#FCA5A5" opacity="0.6" />
                  <circle cx="68" cy="44" r="4" fill="#FCA5A5" opacity="0.6" />
                </svg>
              </div>
              <div className="text-center mt-2">
                <span className="text-white font-bold text-sm">{data.name}</span>
              </div>
            </div>

            {/* 右侧信息 */}
            <div className="flex-1 text-white space-y-1.5">
              <div className="text-xs text-white/70">宠物身份证</div>
              <div className="text-lg font-bold">{data.breed}</div>
              <div className="text-sm">{data.gender} · {data.age}</div>
              <div className="text-xs text-white/80">🎂 {data.birthday}</div>
              <div className="text-xs text-white/80">⚖️ {data.weight}</div>
              <div className="text-xs text-white/60 font-mono mt-1">{data.microchip}</div>
            </div>
          </div>
        </div>

        {/* 详细信息 */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="font-bold text-slate-800 text-sm">详细信息</span>
            <span className="text-xs text-slate-400">{editing ? "✏️ 编辑中" : "🔒 只读"}</span>
          </div>
          <div className="space-y-3">
            {fields.map((f) => (
              <div key={f.key} className="flex items-start gap-3">
                <div className="shrink-0 w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center text-base">
                  {f.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <label className="text-xs text-slate-400">{f.label}</label>
                  {editing ? (
                    f.type === "textarea" ? (
                      <textarea
                        value={data[f.key]}
                        onChange={(e) => handleChange(f.key, e.target.value)}
                        rows={2}
                        className="w-full mt-0.5 text-sm text-slate-700 border border-orange-200 rounded-lg px-2 py-1.5 focus:outline-none focus:border-orange-400 resize-none"
                      />
                    ) : (
                      <input
                        type={f.type === "date" ? "date" : "text"}
                        value={data[f.key]}
                        onChange={(e) => handleChange(f.key, e.target.value)}
                        className="w-full mt-0.5 text-sm text-slate-700 border border-orange-200 rounded-lg px-2 py-1.5 focus:outline-none focus:border-orange-400"
                      />
                    )
                  ) : (
                    <p className="text-sm text-slate-700 mt-0.5 break-words">{data[f.key]}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 健康提醒 */}
        <div className="bg-gradient-to-r from-rose-50 to-pink-50 border border-rose-100 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-base">⚠️</span>
            <span className="font-bold text-rose-600 text-sm">健康提醒</span>
          </div>
          <p className="text-xs text-rose-500">{data.allergies}</p>
          <p className="text-xs text-slate-400 mt-1">下次疫苗：2026年10月</p>
        </div>
      </div>
    </div>
  )
}
