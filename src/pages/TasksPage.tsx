import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { cn } from "@/lib/utils"

interface Task {
  id: number
  title: string
  desc: string
  points: number
  icon: string
  done: boolean
  action?: string
  route?: string
}

export default function TasksPage() {
  const navigate = useNavigate()
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, title: "观看训练视频", desc: "今日狗狗训练小课堂", points: 5, icon: "📹", done: false, route: "/video" },
    { id: 2, title: "记录今日遛狗", desc: "散步至少30分钟", points: 10, icon: "🦮", done: false },
    { id: 3, title: "完成喂食打卡", desc: "定时定量喂狗粮", points: 8, icon: "🍖", done: true },
    { id: 4, title: "检查饮水", desc: "确保清水充足", points: 5, icon: "💧", done: false },
    { id: 5, title: "梳毛护理", desc: "帮狗狗梳理毛发", points: 8, icon: "brush", done: false },
    { id: 6, title: "每日拍照", desc: "记录狗狗成长瞬间", points: 12, icon: "📸", done: false },
  ])

  const [totalPoints, setTotalPoints] = useState(1280)

  const completedCount = tasks.filter((t) => t.done).length
  const totalEarned = tasks.filter((t) => t.done).reduce((sum, t) => sum + t.points, 0)
  const potentialEarn = tasks.filter((t) => !t.done).reduce((sum, t) => sum + t.points, 0)

  const toggleTask = (id: number) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === id) {
          const newDone = !t.done
          if (newDone) {
            setTotalPoints((p) => p + t.points)
          } else {
            setTotalPoints((p) => p - t.points)
          }
          return { ...t, done: newDone }
        }
        return t
      })
    )
  }

  const handleTaskClick = (task: Task) => {
    if (task.route) {
      navigate(task.route)
    } else {
      toggleTask(task.id)
    }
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
        <span className="text-white font-bold">✅ 每日任务</span>
        <div className="flex items-center gap-1 bg-white/25 rounded-full px-2.5 py-1">
          <span className="text-sm">⭐</span>
          <span className="text-white font-bold text-sm">{totalPoints}</span>
        </div>
      </header>

      <div className="px-4 pt-4 space-y-4">
        {/* 进度卡片 */}
        <div className="bg-gradient-to-br from-orange-400 to-amber-500 rounded-2xl p-4 shadow-lg">
          <div className="flex items-center justify-between mb-3">
            <div>
              <div className="text-white font-bold text-lg">今日任务</div>
              <div className="text-white/80 text-xs mt-0.5">已完成 {completedCount}/{tasks.length} 个任务</div>
            </div>
            <div className="text-right">
              <div className="text-white font-bold text-2xl">+{totalEarned}</div>
              <div className="text-white/70 text-xs">已获积分</div>
            </div>
          </div>
          {/* 进度条 */}
          <div className="h-2.5 bg-white/25 rounded-full overflow-hidden">
            <div
              className="h-full bg-white rounded-full transition-all duration-500"
              style={{ width: `${(completedCount / tasks.length) * 100}%` }}
            />
          </div>
          {completedCount === tasks.length ? (
            <div className="mt-3 text-center text-white text-sm font-bold animate-pop-in">
              🎉 全部完成！太棒了！
            </div>
          ) : (
            <div className="mt-3 text-white/80 text-xs">
              完成全部任务还可获得 +{potentialEarn} 积分
            </div>
          )}
        </div>

        {/* 任务列表 */}
        <div className="space-y-2.5">
          {tasks.map((task) => (
            <div
              key={task.id}
              className={cn(
                "flex items-center gap-3 p-3.5 rounded-2xl shadow-sm transition-all active:scale-[0.98]",
                task.done ? "bg-green-50 border border-green-100" : "bg-white"
              )}
            >
              <button
                onClick={() => handleTaskClick(task)}
                className={cn(
                  "shrink-0 w-11 h-11 rounded-xl flex items-center justify-center text-xl transition-all",
                  task.done ? "bg-green-400" : "bg-orange-50"
                )}
              >
                {task.done ? "✅" : task.icon}
              </button>
              <div className="flex-1 min-w-0" onClick={() => !task.route && toggleTask(task.id)}>
                <div className={cn("font-medium text-sm", task.done ? "text-slate-400 line-through" : "text-slate-800")}>
                  {task.title}
                </div>
                <div className="text-xs text-slate-400 mt-0.5 truncate">{task.desc}</div>
              </div>
              <div className="shrink-0 text-right">
                <div className="text-amber-500 font-bold text-sm">+{task.points}</div>
                {task.route && !task.done && (
                  <button
                    onClick={() => navigate(task.route!)}
                    className="text-[10px] text-orange-400 mt-0.5"
                  >
                    去完成 ›
                  </button>
                )}
              </div>
              <button
                onClick={() => toggleTask(task.id)}
                className={cn(
                  "shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all",
                  task.done ? "bg-green-400 border-green-400" : "border-slate-200"
                )}
              >
                {task.done && (
                  <svg viewBox="0 0 24 24" className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>
            </div>
          ))}
        </div>

        {/* 额外奖励提示 */}
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-100 rounded-2xl p-4 text-center">
          <div className="text-2xl mb-1">🎁</div>
          <p className="text-sm text-purple-600 font-medium">连续完成7天任务，额外奖励 50 积分！</p>
          <p className="text-xs text-slate-400 mt-1">已连续完成 3 天</p>
        </div>
      </div>
    </div>
  )
}
