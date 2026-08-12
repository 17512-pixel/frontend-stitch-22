'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function LoginModal({ isOpen, onClose }) {
  // 1. State ควบคุมโหมด (True = Login, False = Register)
  const [isLoginMode, setIsLoginMode] = useState(true)

  // 2. State สำหรับเก็บข้อมูลฟอร์ม
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  // 3. รีเซ็ตฟอร์มกลับเป็นหน้า Login เสมอ เมื่อเปิด Modal ขึ้นมาใหม่
  useEffect(() => {
    if (isOpen) {
      setIsLoginMode(true)
      setFirstName('')
      setLastName('')
      setEmail('')
      setPassword('')
    }
  }, [isOpen])

  if (!isOpen) return null

  // 4. ฟังก์ชันจัดการเมื่อกดปุ่ม Submit
  const handleSubmit = (e) => {
    e.preventDefault()
    if (isLoginMode) {
      console.log('เข้าสู่ระบบด้วย:', { email, password })
      // Logic เข้าสู่ระบบ
    } else {
      console.log('สมัครสมาชิกด้วย:', { firstName, lastName, email, password })
      // Logic สมัครสมาชิก
    }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#070D1D]/70 backdrop-blur-md p-4 animate-in fade-in duration-200">
      
      {/* กล่อง Modal สไตล์ Glassmorphism พร้อมออร่าเรืองแสง */}
      <div className="relative w-full max-w-md bg-[#0B132B]/90 backdrop-blur-xl rounded-3xl shadow-[0_0_50px_rgba(6,182,212,0.15)] border border-cyan-500/30 p-8 transform transition-all animate-in fade-in zoom-in-95 duration-200 text-white overflow-hidden">
        
        {/* แสงฟุ้งเวทมนตร์ภายในกล่อง */}
        <div className="absolute -top-12 -right-12 w-36 h-36 bg-pink-500/20 blur-3xl pointer-events-none rounded-full" />
        <div className="absolute -bottom-12 -left-12 w-36 h-36 bg-cyan-500/20 blur-3xl pointer-events-none rounded-full" />

        {/* ปุ่มปิด Modal */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-slate-400 hover:text-white hover:bg-slate-800/60 rounded-full transition-colors z-20"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* ส่วนหัว (Header & Logo) */}
        <div className="text-center mb-8 mt-2 relative z-10">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-pink-500 text-white font-black text-2xl shadow-[0_0_20px_rgba(6,182,212,0.4)] mb-3">
            🌺
          </div>
          <h2 className="text-2xl font-black tracking-tight bg-gradient-to-r from-cyan-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
            {isLoginMode ? 'ยินดีต้อนรับกลับ Ohana' : 'เข้าร่วมครอบครัว Ohana'}
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-cyan-100/70 font-light">
            {isLoginMode
              ? 'กรุณากรอกข้อมูลเพื่อเข้าสู่ระบบบัญชีกล่องสุ่มของคุณ'
              : 'สมัครสมาชิกวันนี้ รับสิทธิพิเศษและส่วนลดสุ่มกล่อง Secret!'}
          </p>
        </div>

        {/* ฟอร์ม */}
        <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
          
          {/* ================= ส่วนที่เพิ่มมาเฉพาะหน้า Register ================= */}
          {!isLoginMode && (
            <div className="grid grid-cols-2 gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
              <div>
                <label className="block text-xs font-semibold text-cyan-200 mb-1">
                  ชื่อ
                </label>
                <input
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-700 bg-slate-900/80 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                  placeholder="ชื่อจริง"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-cyan-200 mb-1">
                  นามสกุล
                </label>
                <input
                  type="text"
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-700 bg-slate-900/80 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                  placeholder="นามสกุล"
                />
              </div>
            </div>
          )}

          {/* อีเมล */}
          <div>
            <label className="block text-xs font-semibold text-cyan-200 mb-1">
              อีเมล
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-700 bg-slate-900/80 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
              placeholder="stitch@ohana.com"
            />
          </div>

          {/* รหัสผ่าน */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-semibold text-cyan-200">
                รหัสผ่าน
              </label>
              {isLoginMode && (
                <Link
                  href="/forgot-password"
                  className="text-xs font-medium text-amber-300 hover:text-amber-200 transition-colors"
                  onClick={onClose}
                >
                  ลืมรหัสผ่าน?
                </Link>
              )}
            </div>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-700 bg-slate-900/80 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
              placeholder="••••••••"
            />
          </div>

          {/* ปุ่ม Submit */}
          <button
            type="submit"
            className="w-full flex justify-center py-3 px-4 mt-2 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-pink-500 hover:from-cyan-400 hover:to-pink-400 shadow-[0_0_20px_rgba(6,182,212,0.4)] active:scale-95 transition-all"
          >
            {isLoginMode ? 'เข้าสู่ระบบ ✨' : 'สมัครสมาชิก 🤙'}
          </button>
        </form>

        {/* ตัวคั่น (Divider) */}
        <div className="mt-6 mb-5 relative z-10">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-800" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="px-3 bg-[#0B132B] text-slate-400">หรือ</span>
            </div>
          </div>
        </div>

        {/* ส่วนปุ่มสลับโหมด (Toggle) */}
        <div className="text-center relative z-10">
          <p className="text-xs text-slate-400">
            {isLoginMode ? 'ยังไม่มีบัญชีใช่ไหม? ' : 'มีบัญชีอยู่แล้วใช่ไหม? '}
            <button
              type="button"
              onClick={() => setIsLoginMode(!isLoginMode)}
              className="font-bold text-cyan-300 hover:text-cyan-200 transition-colors ml-1 underline underline-offset-4"
            >
              {isLoginMode ? 'สมัครสมาชิกเลย' : 'เข้าสู่ระบบ'}
            </button>
          </p>
        </div>
        
      </div>
    </div>
  )
}