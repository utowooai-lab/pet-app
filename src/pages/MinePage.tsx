import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { cn } from "@/lib/utils"

interface Badge {
  id: number
  name: string
  emoji: string
  desc: string
  cost: number
  unlocked: boolean
  color: string
}

interface Product {
  id: number
  name: string
  points: number
  emoji: string
  tag?: string
  stock: number
}

const initialBadges: Badge[] = [
  { id: 1, name: "初次见面", emoji: "👋", desc: "注册成为铲屎官", cost: 500, unlocked: true, color: "from-blue-400 to-cyan-400" },
  { id: 2, name: "忠实伙伴", emoji: "🤝", desc: "陪伴狗狗30天", cost: 500, unlocked: true, color: "from-green-400 to-emerald-400" },
  { id: 3, name: "运动健将", emoji: "🏃", desc: "累计遛狗100公里", cost: 500, unlocked: false, color: "from-orange-400 to-amber-400" },
  { id: 4, name: "美食家", emoji: "🍖", desc: "尝试5种狗粮", cost: 500, unlocked: false, color: "from-red-400 to-rose-400" },
  { id: 5, name: "美容达人", emoji: "✂️", desc: "完成10次美容", cost: 500, unlocked: false, color: "from-purple-400 to-violet-400" },
  { id: 6, name: "健康卫士", emoji: "💉", desc: "完成全部疫苗", cost: 500, unlocked: false, color: "from-teal-400 to-cyan-400" },
  { id: 7, name: "摄影高手", emoji: "📸", desc: "发布50张狗狗照片", cost: 500, unlocked: false, color: "from-pink-400 to-rose-400" },
  { id: 8, name: "训练大师", emoji: "🎓", desc: "完成全部训练课程", cost: 500, unlocked: false, color: "from-indigo-400 to-blue-400" },
  { id: 9, name: "传奇铲屎官", emoji: "👑", desc: "达成所有成就", cost: 500, unlocked: false, color: "from-amber-400 to-yellow-400" },
]

const products: Product[] = [
  { id: 1, name: "进口天然狗粮 2kg", points: 800, emoji: "🍖", tag: "热门", stock: 36 },
  { id: 2, name: "狗狗零食大礼包", points: 300, emoji: "🦴", tag: "热销", stock: 120 },
  { id: 3, name: "自动饮水器", points: 1200, emoji: "💧", stock: 15 },
  { id: 4, name: "狗狗玩具球套装", points: 200, emoji: "🎾", tag: "新品", stock: 80 },
  { id: 5, name: "宠物梳毛器", points: 350, emoji: "🪮", stock: 45 },
  { id: 6, name: "狗狗牵引绳", points: 250, emoji: "🔗", stock: 60 },
]

const foodBrands = [
  { id: 1, name: "皇家金毛专用粮", emoji: "🍖", points: 800, desc: "5kg · 适合成犬" },
  { id: 2, name: "渴望无谷六种鱼", emoji: "🐟", points: 1500, desc: "2kg · 高蛋白" },
  { id: 3, name: "爱肯拿农场盛宴", emoji: "🍗", points: 1200, desc: "2kg · 均衡营养" },
]

export default function MinePage() {
  const navigate = useNavigate()
  const [points, setPoints] = useState(1280)
  const [badges, setBadges] = useState(initialBadges)
  const [showMall, setShowMall] = useState(false)
  const [showFood, setShowFood] = useState(false)
  const [toast, setToast] = useState<{ type: "success" | "fail"; msg: string } | null>(null)

  const showToast = (type: "success" | "fail", msg: string) => {
    setToast({ type, msg })
    setTimeout(() => setToast(null), 2000)
  }

  const unlockBadge = (badge: Badge) => {
    if (badge.unlocked) return
    if (points < badge.cost) {
      showToast("fail", "积分不足，还差 " + (badge.cost - points) + " 积分")
      return
    }
    setPoints((p) => p - badge.cost)
    setBadges((prev) => prev.map((b) => (b.id === badge.id ? { ...b, unlocked: true } : b)))
    showToast("success", `🎉 解锁徽章「${badge.name}」！`)
  }

  const exchangeProduct = (p: Product) => {
    if (points < p.points) {
      showToast("fail", "积分不足")
      return
    }
    setPoints((pp) => pp - p.points)
    showToast("success", `✅ 兑换成功：${p.name}`)
  }

  const exchangeFood = (f: typeof foodBrands[0]) => {
    if (points < f.points) {
      showToast("fail", "积分不足")
      return
    }
    setPoints((pp) => pp - f.points)
    showToast("success", `✅ 换购成功：${f.name}`)
  }

  const unlockedCount = badges.filter((b) => b.unlocked).length

  return (
    <div className="h5-container pb-6">
      {/* 顶部 - 积分显示 */}
      <header className="safe-top bg-gradient-to-b from-orange-400 to-amber-400">
        <div className="px-4 pt-3 pb-5">
          <div className="flex items-center justify-between mb-4">
            <button onClick={() => navigate(-1)} className="text-white flex items-center gap-1">
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M15 18l-6-6 6-6" strokeLinecap="round" />
              </svg>
            </button>
            <span className="text-white font-bold">🐾 我的</span>
            <div className="w-5" />
          </div>
          {/* 积分显示 */}
          <div className="bg-white/20 backdrop-blur rounded-2xl p-4 flex items-center justify-between">
            <div>
              <div className="text-white/80 text-xs">我的积分</div>
              <div className="text-white font-bold text-3xl tabular-nums">{points.toLocaleString()}</div>
            </div>
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-yellow-300 to-amber-400 flex items-center justify-center shadow-lg">
              <svg viewBox="0 0 24 24" className="w-8 h-8 text-amber-700" fill="currentColor">
                <path d="M12 2l2.4 7.4H22l-6 4.4 2.3 7.2-6.3-4.6-6.3 4.6L8 13.8 2 9.4h7.6z" />
              </svg>
            </div>
          </div>
        </div>
      </header>

      <div className="px-4 -mt-2 space-y-4">
        {/* 换狗粮 */}
        <section className="bg-white rounded-2xl p-4 shadow-sm">
          <button
            onClick={() => setShowFood(!showFood)}
            className="w-full flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-400 to-amber-400 flex items-center justify-center text-2xl shadow-md">
                🍖
              </div>
              <div className="text-left">
                <div className="font-bold text-slate-800 text-sm">换狗粮</div>
                <div className="text-xs text-slate-400">用积分兑换优质狗粮</div>
              </div>
            </div>
            <svg viewBox="0 0 24 24" className={cn("w-5 h-5 text-slate-300 transition-transform", showFood && "rotate-90")} fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M9 6l6 6-6 6" strokeLinecap="round" />
            </svg>
          </button>

          {showFood && (
            <div className="mt-3 space-y-2 animate-slide-up">
              {foodBrands.map((f) => (
                <div key={f.id} className="flex items-center gap-3 p-3 bg-orange-50 rounded-xl">
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-lg">
                    {f.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-slate-700">{f.name}</div>
                    <div className="text-xs text-slate-400">{f.desc}</div>
                  </div>
                  <button
                    onClick={() => exchangeFood(f)}
                    disabled={points < f.points}
                    className={cn(
                      "shrink-0 px-3 py-1.5 rounded-full text-xs font-bold transition-all active:scale-95",
                      points >= f.points ? "bg-orange-500 text-white" : "bg-slate-100 text-slate-400"
                    )}
                  >
                    {f.points}积分
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* 积分商城 */}
        <section className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-800 text-sm">🛍️ 积分商城</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-orange-100 text-orange-600 font-medium">铲屎官专享</span>
            </div>
            <button
              onClick={() => setShowMall(!showMall)}
              className="text-xs text-orange-400"
            >
              {showMall ? "收起" : "展开全部"}
            </button>
          </div>
          <div className={cn("grid grid-cols-2 gap-3", !showMall && "max-h-48 overflow-hidden")}>
            {products.map((p) => {
              const affordable = points >= p.points
              return (
                <div key={p.id} className="bg-slate-50 rounded-xl overflow-hidden">
                  <div className="relative aspect-square bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center">
                    <span className="text-3xl">{p.emoji}</span>
                    {p.tag && (
                      <span className={cn(
                        "absolute top-1.5 left-1.5 text-[9px] px-1.5 py-0.5 rounded font-medium text-white",
                        p.tag === "热门" && "bg-orange-500",
                        p.tag === "热销" && "bg-red-500",
                        p.tag === "新品" && "bg-blue-500"
                      )}>
                        {p.tag}
                      </span>
                    )}
                  </div>
                  <div className="p-2">
                    <div className="text-xs font-medium text-slate-700 truncate">{p.name}</div>
                    <div className="flex items-end justify-between mt-1">
                      <div className="flex items-center gap-0.5">
                        <span className="text-[10px]">⭐</span>
                        <span className="text-amber-600 font-bold text-xs">{p.points}</span>
                      </div>
                      <button
                        onClick={() => exchangeProduct(p)}
                        disabled={!affordable}
                        className={cn(
                          "text-[10px] px-2 py-0.5 rounded-full font-medium transition-all active:scale-95",
                          affordable ? "bg-orange-500 text-white" : "bg-slate-200 text-slate-400"
                        )}
                      >
                        {affordable ? "兑换" : "不足"}
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* 徽章 */}
        <section className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="font-bold text-slate-800 text-sm">🏅 徽章墙</span>
            <span className="text-xs text-slate-400">{unlockedCount}/9 已解锁</span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {badges.map((b) => (
              <button
                key={b.id}
                onClick={() => unlockBadge(b)}
                className="flex flex-col items-center active:scale-95 transition-transform"
              >
                <div className={cn(
                  "relative w-20 h-20 rounded-2xl flex items-center justify-center text-3xl mb-1.5 shadow-sm",
                  b.unlocked
                    ? `bg-gradient-to-br ${b.color}`
                    : "bg-slate-100 grayscale"
                )}>
                  {b.unlocked ? (
                    b.emoji
                  ) : (
                    <svg viewBox="0 0 24 24" className="w-7 h-7 text-slate-300" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="5" y="11" width="14" height="10" rx="2" />
                      <path d="M8 11V7a4 4 0 018 0v4" />
                    </svg>
                  )}
                  {!b.unlocked && (
                    <div className="absolute -bottom-1 -right-1 bg-amber-400 text-white text-[8px] px-1 py-0.5 rounded-full font-bold">
                      {b.cost}
                    </div>
                  )}
                </div>
                <span className={cn("text-[10px] font-medium text-center", b.unlocked ? "text-slate-700" : "text-slate-400")}>
                  {b.name}
                </span>
              </button>
            ))}
          </div>
          <div className="mt-3 bg-amber-50 rounded-xl p-2.5 text-center">
            <p className="text-xs text-amber-600">💡 每个徽章需 500 积分解锁，点击灰色徽章即可兑换</p>
          </div>
        </section>

        {/* 其他功能 */}
        <section className="bg-white rounded-2xl shadow-sm overflow-hidden">
          {[
            { icon: "📋", label: "我的订单", desc: "查看兑换记录" },
            { icon: "📍", label: "收货地址", desc: "管理配送地址" },
            { icon: "⚙️", label: "设置", desc: "通知·隐私·关于" },
            { icon: "💬", label: "联系客服", desc: "在线帮助" },
          ].map((item, i) => (
            <button
              key={i}
              className="w-full flex items-center gap-3 px-4 py-3 border-b border-slate-50 last:border-0 active:bg-slate-50 transition-colors"
            >
              <span className="text-xl">{item.icon}</span>
              <div className="flex-1 text-left">
                <div className="text-sm font-medium text-slate-700">{item.label}</div>
                <div className="text-xs text-slate-400">{item.desc}</div>
              </div>
              <svg viewBox="0 0 24 24" className="w-4 h-4 text-slate-300" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M9 6l6 6-6 6" strokeLinecap="round" />
              </svg>
            </button>
          ))}
        </section>
      </div>

      {/* Toast 提示 */}
      {toast && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 animate-pop-in">
          <div className={cn(
            "px-5 py-3 rounded-2xl shadow-lg text-sm font-medium",
            toast.type === "success" ? "bg-green-500 text-white" : "bg-red-500 text-white"
          )}>
            {toast.msg}
          </div>
        </div>
      )}
    </div>
  )
}
