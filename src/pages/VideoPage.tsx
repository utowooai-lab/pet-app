import { useState, useRef, useEffect } from "react"
import { useNavigate } from "react-router-dom"

export default function VideoPage() {
  const navigate = useNavigate()
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [earned, setEarned] = useState(false)
  const timerRef = useRef<number>(0)

  const totalDuration = 30 // 模拟30秒视频

  useEffect(() => {
    if (playing) {
      timerRef.current = window.setInterval(() => {
        setProgress((p) => {
          if (p >= 100) {
            setPlaying(false)
            setEarned(true)
            return 100
          }
          return p + 100 / (totalDuration * 10)
        })
      }, 100)
    }
    return () => clearInterval(timerRef.current)
  }, [playing])

  const togglePlay = () => {
    if (progress >= 100) {
      setProgress(0)
      setEarned(false)
    }
    setPlaying(!playing)
  }

  const currentTime = Math.floor((progress / 100) * totalDuration)

  return (
    <div className="h5-container flex flex-col bg-black">
      {/* 顶部栏 */}
      <header className="safe-top bg-black px-4 py-3 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="text-white flex items-center gap-1">
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M15 18l-6-6 6-6" strokeLinecap="round" />
          </svg>
          <span className="text-sm">返回</span>
        </button>
        <span className="text-white font-bold text-sm">📹 狗狗训练小课堂</span>
        <div className="w-12" />
      </header>

      {/* 视频播放区 */}
      <div className="flex-1 flex flex-col">
        <div className="relative aspect-video bg-gradient-to-br from-orange-900 to-amber-800 flex items-center justify-center">
          {/* 模拟视频画面 */}
          <div className="absolute inset-0 flex items-center justify-center">
            {playing ? (
              <div className="text-center">
                <div className="text-6xl animate-bounce-gentle">🐕</div>
                <p className="text-white/80 text-sm mt-2">训练中...坐下！好狗狗！</p>
              </div>
            ) : progress >= 100 ? (
              <div className="text-center">
                <div className="text-5xl">🎓</div>
                <p className="text-white/80 text-sm mt-2">视频已完成</p>
              </div>
            ) : (
              <button onClick={togglePlay} className="w-16 h-16 rounded-full bg-white/20 backdrop-blur flex items-center justify-center active:scale-95 transition-transform">
                <svg viewBox="0 0 24 24" className="w-8 h-8 text-white ml-1" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </button>
            )}
          </div>

          {/* 进度条 */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
            <div className="h-full bg-orange-400 transition-all" style={{ width: `${progress}%` }} />
          </div>
        </div>

        {/* 视频信息 */}
        <div className="bg-white p-4 space-y-3">
          <div>
            <h2 className="font-bold text-slate-800 text-base">第5课：教狗狗坐下和握手</h2>
            <div className="flex items-center gap-3 mt-1 text-xs text-slate-400">
              <span>⏱️ {totalDuration}秒</span>
              <span>👁️ 2.3万次播放</span>
              <span>👍 1.2k</span>
            </div>
          </div>

          {/* 控制按钮 */}
          <div className="flex items-center gap-3">
            <button
              onClick={togglePlay}
              className="w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center active:scale-95 transition-transform shrink-0"
            >
              {playing ? (
                <svg viewBox="0 0 24 24" className="w-6 h-6 text-white" fill="currentColor">
                  <rect x="6" y="5" width="4" height="14" rx="1" />
                  <rect x="14" y="5" width="4" height="14" rx="1" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" className="w-6 h-6 text-white ml-0.5" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
            </button>
            <div className="flex-1">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                <span>{Math.floor(currentTime / 60)}:{String(currentTime % 60).padStart(2, "0")}</span>
                <span>0:{totalDuration}</span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-orange-400 rounded-full transition-all" style={{ width: `${progress}%` }} />
              </div>
            </div>
          </div>

          {/* 积分奖励 */}
          {earned && (
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-4 text-center animate-pop-in">
              <div className="text-3xl mb-1">🎉</div>
              <p className="text-green-600 font-bold text-sm">观看完成！获得 +5 积分</p>
            </div>
          )}

          {/* 视频简介 */}
          <div className="bg-slate-50 rounded-2xl p-3">
            <p className="text-xs text-slate-500 font-medium mb-2">📚 本节内容</p>
            <ul className="text-xs text-slate-600 space-y-1.5">
              <li>• 准备零食作为奖励</li>
              <li>• 用手势引导狗狗坐下</li>
              <li>• 口令要简短清晰："坐下"</li>
              <li>• 成功后立即给予奖励和夸奖</li>
              <li>• 每天练习5-10分钟，保持耐心</li>
            </ul>
          </div>

          {/* 下一课 */}
          <button className="w-full py-3 rounded-2xl bg-orange-50 border border-orange-200 text-orange-600 font-bold text-sm active:scale-95 transition-transform">
            下一课：教狗狗趴下 →
          </button>
        </div>
      </div>
    </div>
  )
}
