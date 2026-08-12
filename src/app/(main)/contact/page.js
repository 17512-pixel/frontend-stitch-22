'use client'

import React, { useState } from 'react'

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // ทำการส่งข้อมูลที่นี่ (เช่น ส่งไปยัง API)
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-[#070D1D] text-white pt-28 pb-20 overflow-hidden relative">
      {/* Background Magic Lights */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-cyan-500/10 blur-[150px] pointer-events-none rounded-full" />
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-pink-500/10 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 left-1/3 w-[500px] h-[250px] bg-purple-600/10 blur-[160px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 rounded-full bg-slate-900/80 px-4 py-2 text-xs sm:text-sm font-extrabold text-amber-300 border border-amber-400/30 backdrop-blur shadow-[0_0_15px_rgba(251,191,36,0.2)]">
            <span>🤙</span> Say Aloha To Us! 🌺
          </span>
          <h1 className="mt-6 text-4xl sm:text-5xl font-black tracking-tight">
            ติดต่อพวกเรา
            <span className="block mt-2 bg-gradient-to-r from-cyan-300 via-pink-300 to-amber-200 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(236,72,153,0.3)]">
              Ohana Community & Support
            </span>
          </h1>
          <p className="mt-4 text-cyan-100/70 text-base sm:text-lg font-light leading-relaxed">
            มีคำถามตามหากล่องสุ่ม Stitch เช็คสถานะพัสดุ หรืออยากพูดคุยทักทาย ทักหาพวกเราได้เลย! 💙✨
          </p>
        </div>

        {/* Content Section: Form & Info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          
          {/* ฝั่งซ้าย: ช่องใส่ GIF + ข้อมูลการติดต่อ */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* 🎬 ช่องใส่ GIF เคลื่อนไหว */}
            <div className="relative group">
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-cyan-400 via-pink-500 to-amber-300 opacity-70 blur-xl transition duration-500 group-hover:opacity-100" />
              
              <div className="relative overflow-hidden rounded-3xl border-2 border-cyan-400/40 bg-slate-900 shadow-2xl p-2 backdrop-blur">
                <div className="relative h-64 sm:h-72 w-full overflow-hidden rounded-2xl bg-slate-950">
                  <img
                    src="/1d8a9c9b680c0a4d839c7a1861c966ed.gif"
                    alt="Stitch Calling Animation"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B]/80 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-3 left-3 right-3 text-center py-2 px-3 bg-slate-900/80 backdrop-blur rounded-xl border border-pink-400/30">
                    <p className="text-xs font-extrabold text-amber-300">"We are always here for you!" 📞🌺</p>
                  </div>
                </div>
              </div>
            </div>

            {/* 📌 ข้อมูลการติดต่อ */}
            <div className="p-8 rounded-3xl bg-[#0B132B]/80 border border-cyan-500/20 backdrop-blur space-y-6">
              <h3 className="text-xl font-black text-white flex items-center gap-2">
                <span>📍</span> ช่องทางติดต่อ Ohana Store
              </h3>

              <div className="space-y-4 text-sm text-cyan-100/80 font-light">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">🏡</span>
                  <div>
                    <p className="font-bold text-white">หน้าร้าน / คลังจัดส่ง</p>
                    <p className="text-xs text-cyan-200/70">จังหวัดเชียงใหม่, ประเทศไทย 🏔️</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-2xl">📱</span>
                  <div>
                    <p className="font-bold text-white">เบอร์โทรศัพท์ / Line Official</p>
                    <p className="text-xs text-pink-300 font-semibold">@ohana_stitch (มี @ ด้วยน้า)</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-2xl">⏰</span>
                  <div>
                    <p className="font-bold text-white">เวลาทำการตอบแชต</p>
                    <p className="text-xs text-cyan-200/70">เปิดบริการทุกวัน 10:00 - 22:00 น. 🌙</p>
                  </div>
                </div>
              </div>

              {/* Social Buttons */}
              <div className="pt-2 flex gap-3">
                <a href="#" className="p-3 rounded-2xl bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 hover:bg-cyan-500/20 transition hover:scale-110">
                  📘 Facebook
                </a>
                <a href="#" className="p-3 rounded-2xl bg-pink-500/10 border border-pink-400/30 text-pink-300 hover:bg-pink-500/20 transition hover:scale-110">
                  📸 Instagram
                </a>
                <a href="#" className="p-3 rounded-2xl bg-amber-500/10 border border-amber-400/30 text-amber-300 hover:bg-amber-500/20 transition hover:scale-110">
                  🎵 TikTok
                </a>
              </div>
            </div>

          </div>

          {/* ฝั่งขวา: ฟอร์มส่งข้อความ */}
          <div className="lg:col-span-7 p-8 sm:p-10 rounded-3xl bg-[#0B132B]/80 border border-cyan-500/20 backdrop-blur shadow-2xl">
            <div className="mb-8">
              <span className="text-xs font-bold text-pink-300 px-3 py-1 rounded-full bg-pink-500/20 border border-pink-400/30">
                💌 ส่งข้อความหาเรา
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-3">
                ฝากข้อความไว้ตรงนี้ได้เลย ✨
              </h2>
            </div>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-3">
                <span className="text-4xl">🎉</span>
                <h3 className="text-xl font-bold text-emerald-300">ส่งข้อความเรียบร้อยแล้ว!</h3>
                <p className="text-sm text-cyan-100/70">ขอบคุณสำหรับการติดต่อ ทีมงานจะรีบตอบกลับโดยไวที่สุดครับ 💙</p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 px-6 py-2 rounded-xl bg-slate-800 text-xs font-bold text-cyan-300 hover:bg-slate-700"
                >
                  ส่งข้อความอีกครั้ง
                </button>
              </div>
            ) : (
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-cyan-200 mb-2">
                      👤 ชื่อของคุณ / ชื่อเล่น
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="เช่น น้องลิโล่"
                      className="w-full px-4 py-3 rounded-2xl bg-slate-900/80 border border-cyan-500/30 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-cyan-200 mb-2">
                      📧 อีเมล หรือ Line ID
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="stitch@ohana.com"
                      className="w-full px-4 py-3 rounded-2xl bg-slate-900/80 border border-cyan-500/30 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-cyan-200 mb-2">
                    🏷️ หัวข้อเรื่อง
                  </label>
                  <select className="w-full px-4 py-3 rounded-2xl bg-slate-900/80 border border-cyan-500/30 text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition">
                    <option value="buy">📦 สอบถามเกี่ยวกับสินค้า / สุ่มกล่อง</option>
                    <option value="tracking">🚚 เช็คสถานะการจัดส่ง</option>
                    <option value="claim">🛡️ แจ้งเคลมสินค้าชำรุด</option>
                    <option value="other">💬 อื่นๆ</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-cyan-200 mb-2">
                    📝 ข้อความของคุณ
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="พิมพ์ข้อความที่คุณต้องการสอบถามตรงนี้ได้เลยน้า..."
                    className="w-full px-4 py-3 rounded-2xl bg-slate-900/80 border border-cyan-500/30 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-pink-500 py-4 font-black text-white shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all hover:scale-[1.02] active:scale-95 text-center flex items-center justify-center gap-2"
                >
                  <span>ส่งข้อความเลย! 🚀</span>
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </div>
  )
}