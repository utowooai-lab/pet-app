import { useNavigate } from "react-router-dom"
import { useState } from "react"

export default function Home() {
  const navigate = useNavigate()
  const today = new Date()
  const month = today.getMonth() + 1
  const date = today.getDate()
  const [points] = useState(1280)

  return (
    <div className="h5-container pb-6">
      {/* 顶部头部 */}
      <header className="bg-gradient-to-b from-orange-400 to-amber-300 safe-top">
        <div className="px-4 pt-3 pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-full bg-white/30 backdrop-blur flex items-center justify-center text-xl">
                🐶
              </div>
              <div>
                <div className="text-white font-bold text-sm">豆豆的主页</div>
                <span className="text-orange-50 text-xs">金毛 · 2岁3个月</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5 bg-white/25 backdrop-blur rounded-full px-3 py-1.5">
              <span className="text-sm">⭐</span>
              <span className="text-white font-bold text-sm">{points}</span>
            </div>
          </div>
        </div>
      </header>

      <main className="px-4 -mt-2 space-y-4">
        {/* 视频模块 */}
        <section
          onClick={() => navigate("/video")}
          className="rounded-2xl overflow-hidden shadow-md bg-white cursor-pointer active:scale-[0.98] transition-transform"
        >
          <div className="relative aspect-video bg-gradient-to-br from-orange-200 to-amber-300 flex items-center justify-center">
            {/* 视频封面 */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-14 h-14 rounded-full bg-white/80 flex items-center justify-center shadow-lg">
                <svg viewBox="0 0 24 24" className="w-7 h-7 text-orange-500 ml-1" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>
            {/* 封面内容 */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/40 to-transparent p-3">
              <span className="text-white text-sm font-medium">今日狗狗训练小课堂</span>
            </div>
            <span className="absolute top-2 right-2 text-[10px] px-2 py-0.5 rounded-full bg-red-500 text-white font-medium">NEW</span>
          </div>
          <div className="px-3 py-2 flex items-center justify-between">
            <span className="text-xs text-slate-500">📹 点击观看视频 +5积分</span>
            <svg viewBox="0 0 24 24" className="w-4 h-4 text-slate-300" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M9 6l6 6-6 6" strokeLinecap="round" />
            </svg>
          </div>
        </section>

        {/* 日历模块 */}
        <section
          onClick={() => navigate("/calendar")}
          className="rounded-2xl bg-white p-4 shadow-sm cursor-pointer active:scale-[0.98] transition-transform"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-base font-bold text-slate-800">📅 {month}月日历</span>
            </div>
            <span className="text-xs text-orange-400">查看记录 ›</span>
          </div>
          {/* 迷你日历 */}
          <div className="grid grid-cols-7 gap-1 text-center">
            {["日", "一", "二", "三", "四", "五", "六"].map((d) => (
              <div key={d} className="text-[10px] text-slate-400 py-1">{d}</div>
            ))}
            {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => {
              const isToday = d === date
              const hasBath = [3, 12, 20].includes(d)
              const hasDeworm = [8, 22].includes(d)
              return (
                <div
                  key={d}
                  className={`relative aspect-square flex flex-col items-center justify-center rounded-lg text-xs ${
                    isToday ? "bg-orange-400 text-white font-bold" : "text-slate-600"
                  }`}
                >
                  {d}
                  <div className="flex gap-0.5 absolute bottom-0.5">
                    {hasBath && <span className="text-[8px]">🛁</span>}
                    {hasDeworm && <span className="text-[8px]">💊</span>}
                  </div>
                </div>
              )
            })}
          </div>
          <div className="flex items-center gap-4 mt-3 pt-3 border-t border-slate-50">
            <div className="flex items-center gap-1 text-xs text-slate-500">
              <span>🛁</span><span>洗澡 3次</span>
            </div>
            <div className="flex items-center gap-1 text-xs text-slate-500">
              <span>💊</span><span>驱虫 2次</span>
            </div>
          </div>
        </section>

        {/* 小狗档案 */}
        <section
          onClick={() => navigate("/profile")}
          className="rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 p-4 shadow-sm border border-orange-100 cursor-pointer active:scale-[0.98] transition-transform"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-base font-bold text-slate-800">📋 小狗档案</span>
            <span className="text-xs text-orange-400">查看详情 ›</span>
          </div>
          <div className="flex gap-3">
            {/* 左侧小狗图片 */}
            <div className="shrink-0 w-24 h-24 rounded-2xl bg-gradient-to-br from-orange-200 to-amber-300 flex items-center justify-center overflow-hidden">
              <svg viewBox="0 0 100 100" className="w-20 h-20">
                <ellipse cx="50" cy="60" rx="28" ry="22" fill="#D4A574" />
                <circle cx="50" cy="38" r="24" fill="#D4A574" />
                <path d="M 28 26 Q 18 14 16 28 Q 19 40 30 36 Z" fill="#B8895A" />
                <path d="M 72 26 Q 82 14 84 28 Q 81 40 70 36 Z" fill="#B8895A" />
                <ellipse cx="50" cy="46" rx="15" ry="12" fill="#FFF8DC" />
                <circle cx="41" cy="37" r="3" fill="#1F2937" />
                <circle cx="59" cy="37" r="3" fill="#1F2937" />
                <ellipse cx="50" cy="44" rx="3.5" ry="2.5" fill="#1F2937" />
                <path d="M 50 47 Q 50 52 46 52" stroke="#1F2937" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                <path d="M 50 47 Q 50 52 54 52" stroke="#1F2937" strokeWidth="1.5" fill="none" strokeLinecap="round" />
              </svg>
            </div>
            {/* 右侧信息 */}
            <div className="flex-1 grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs">
              <div>
                <span className="text-slate-400">名字</span>
                <p className="text-slate-700 font-medium">豆豆</p>
              </div>
              <div>
                <span className="text-slate-400">品种</span>
                <p className="text-slate-700 font-medium">金毛寻回犬</p>
              </div>
              <div>
                <span className="text-slate-400">生日</span>
                <p className="text-slate-700 font-medium">2023.04.15</p>
              </div>
              <div>
                <span className="text-slate-400">年龄</span>
                <p className="text-slate-700 font-medium">2岁3个月</p>
              </div>
            </div>
          </div>
        </section>

        {/* 每日任务 + 我的 入口 */}
        <section className="grid grid-cols-2 gap-3">
          <button
            onClick={() => navigate("/tasks")}
            className="rounded-2xl p-4 text-left bg-gradient-to-br from-orange-400 to-amber-400 shadow-md active:scale-95 transition-transform"
          >
            <div className="text-3xl mb-2">✅</div>
            <div className="text-white font-bold text-sm">每日任务</div>
            <div className="text-white/80 text-xs mt-0.5">完成任务赚积分</div>
          </button>
          <button
            onClick={() => navigate("/mine")}
            className="rounded-2xl p-4 text-left bg-gradient-to-br from-rose-400 to-pink-400 shadow-md active:scale-95 transition-transform"
          >
            <div className="text-3xl mb-2">🐾</div>
            <div className="text-white font-bold text-sm">我的</div>
            <div className="text-white/80 text-xs mt-0.5">积分·商城·徽章</div>
          </button>
        </section>
      </main>
    </div>
  )
}
