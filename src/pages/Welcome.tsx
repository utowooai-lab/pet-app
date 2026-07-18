import { useNavigate } from "react-router-dom"
import { useState } from "react"

export default function Welcome() {
  const navigate = useNavigate()
  const [taps, setTaps] = useState(0)

  const handleTap = () => {
    if (taps < 2) {
      setTaps((t) => t + 1)
    } else {
      navigate("/home")
    }
  }

  const messages = [
    "点击我！🐾",
    "汪汪！再点一下～ 🐶",
    "走吧！带你去看我的家 🏠",
  ]

  return (
    <div className="h5-container flex flex-col items-center justify-center relative overflow-hidden bg-gradient-to-b from-orange-100 via-amber-50 to-orange-50">
      {/* 背景装饰 */}
      <div className="absolute top-10 left-8 text-4xl opacity-20 animate-float">🦴</div>
      <div className="absolute top-24 right-10 text-3xl opacity-20 animate-float" style={{ animationDelay: "0.5s" }}>🐾</div>
      <div className="absolute bottom-32 left-12 text-3xl opacity-20 animate-float" style={{ animationDelay: "1s" }}>🦴</div>
      <div className="absolute bottom-20 right-16 text-4xl opacity-20 animate-float" style={{ animationDelay: "1.5s" }}>🐾</div>

      {/* 顶部标题 */}
      <div className="absolute top-16 left-0 right-0 text-center">
        <h1 className="text-2xl font-bold text-orange-600">铲屎官</h1>
        <p className="text-orange-400 text-sm mt-1">和你的毛孩子一起成长</p>
      </div>

      {/* 小狗 */}
      <button
        onClick={handleTap}
        className="relative active:scale-95 transition-transform"
        aria-label="点击小狗"
      >
        {/* 脉冲圈 */}
        <div className="absolute inset-0 rounded-full bg-orange-300 animate-pulse-ring" />
        <div className="absolute inset-0 rounded-full bg-orange-400 animate-pulse-ring" style={{ animationDelay: "0.5s" }} />

        {/* 小狗SVG */}
        <svg viewBox="0 0 200 200" className="w-48 h-48 relative z-10 animate-bounce-gentle drop-shadow-xl">
          {/* 身体 */}
          <ellipse cx="100" cy="130" rx="55" ry="45" fill="#D4A574" />
          {/* 肚子 */}
          <ellipse cx="100" cy="140" rx="35" ry="28" fill="#F5DEB3" />
          {/* 头 */}
          <circle cx="100" cy="75" r="48" fill="#D4A574" />
          {/* 左耳 */}
          <path d="M 58 50 Q 40 30 35 55 Q 38 75 60 70 Z" fill="#B8895A" />
          {/* 右耳 */}
          <path d="M 142 50 Q 160 30 165 55 Q 162 75 140 70 Z" fill="#B8895A" />
          {/* 脸部白色 */}
          <ellipse cx="100" cy="90" rx="30" ry="25" fill="#FFF8DC" />
          {/* 左眼 */}
          <circle cx="82" cy="72" r="6" fill="#1F2937" />
          <circle cx="84" cy="70" r="2" fill="white" />
          {/* 右眼 */}
          <circle cx="118" cy="72" r="6" fill="#1F2937" />
          <circle cx="120" cy="70" r="2" fill="white" />
          {/* 鼻子 */}
          <ellipse cx="100" cy="88" rx="7" ry="5" fill="#1F2937" />
          {/* 嘴 */}
          <path d="M 100 93 Q 100 100 92 100" stroke="#1F2937" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M 100 93 Q 100 100 108 100" stroke="#1F2937" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          {/* 舌头 */}
          <ellipse cx="100" cy="102" rx="4" ry="6" fill="#F87171" />
          {/* 腮红 */}
          <circle cx="70" cy="85" r="6" fill="#FCA5A5" opacity="0.6" />
          <circle cx="130" cy="85" r="6" fill="#FCA5A5" opacity="0.6" />
          {/* 尾巴 */}
          <path d="M 150 120 Q 175 100 170 80" stroke="#D4A574" strokeWidth="12" fill="none" strokeLinecap="round" />
        </svg>

        {/* 对话气泡 */}
        <div className="absolute -top-2 left-1/2 -translate-x-1/2 -translate-y-full whitespace-nowrap">
          <div className="bg-white rounded-2xl px-4 py-2 shadow-lg border-2 border-orange-200 relative">
            <span className="text-orange-600 font-bold text-sm">{messages[taps]}</span>
            {/* 气泡尾巴 */}
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-white" />
          </div>
        </div>
      </button>

      {/* 提示文字 */}
      <p className="absolute bottom-20 text-orange-400 text-sm animate-pulse">
        👆 点点小狗
      </p>
    </div>
  )
}
