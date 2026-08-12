import React from 'react'
import Link from 'next/link'

export default function About() {
  return (
    <div className="min-h-screen bg-[#070D1D] text-white pt-28 pb-20 overflow-hidden relative">
      {/* Background Magic Lights */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-cyan-500/10 blur-[150px] pointer-events-none rounded-full" />
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-pink-500/10 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-purple-600/10 blur-[140px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 rounded-full bg-slate-900/80 px-4 py-2 text-xs sm:text-sm font-extrabold text-amber-300 border border-amber-400/30 backdrop-blur shadow-[0_0_15px_rgba(251,191,36,0.2)]">
            <span>🌺</span> About Our Mystery World 🌴
          </span>
          <h1 className="mt-6 text-4xl sm:text-5xl font-black tracking-tight">
            เรื่องราวของพวกเรา
            <span className="block mt-2 bg-gradient-to-r from-cyan-300 via-pink-300 to-amber-200 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(236,72,153,0.3)]">
              Ohana & Stitch Mystery Box
            </span>
          </h1>
          <p className="mt-4 text-cyan-100/70 text-base sm:text-lg font-light leading-relaxed">
            จุดเริ่มต้นจากความหลงใหลในเจ้าตัวป่วนสีฟ้า Experiment 626 สู่ดินแดนแห่งกล่องสุ่ม Art Toy ลิขสิทธิ์แท้ที่พร้อมส่งต่อความสุขให้ทุกคน!
          </p>
        </div>

        {/* Section 1: Hero Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
          <div className="relative group">
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-cyan-500 via-pink-500 to-amber-400 opacity-50 blur-2xl transition duration-500 group-hover:opacity-80" />
            <div className="relative overflow-hidden rounded-3xl border border-cyan-500/30 bg-[#0B132B]/80 p-2 backdrop-blur">
              <div className="relative h-[350px] sm:h-[420px] w-full overflow-hidden rounded-2xl bg-slate-950">
                
                {/* 🎥 ส่วนสำหรับใส่วิดีโอ (.mp4) */}
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                >
                  {/* เปลี่ยน path /stitch-video.mp4 เป็นที่อยู่วิดีโอของคุณได้เลยครับ */}
                  <source src="/videoplayback.mp4" type="video/mp4" />
                </video>

                {/* 🖼️ หรือหากต้องการเปลี่ยนเป็น GIF ให้ลบแท็ก <video> ด้านบนแล้วเปิดใช้งานแท็ก <img> นี้แทน: */}
                {/* 
                <img
                  src="https://media.giphy.com/media/13A7YeaVSDBGHm/giphy.gif"
                  alt="Stitch Story GIF"
                  className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                /> 
                */}

                <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B] via-transparent to-transparent opacity-60 pointer-events-none" />
                
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-slate-900/80 backdrop-blur border border-pink-500/30 text-center z-10">
                  <p className="text-sm font-bold text-amber-300">"Ohana means family. Family means nobody gets left behind or forgotten." 🌺</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="inline-block px-3 py-1 rounded-lg bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-xs font-bold">
              💙 ทำความรู้จักสติทช์ & พวกพ้อง
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              จากสิ่งทดลองสุดป่วน สู่เพื่อนรักแห่งหมู่เกาะฮาวาย ✨
            </h2>
            <p className="text-cyan-100/70 leading-relaxed font-light">
              <strong>Stitch (สติทช์)</strong> หรือสิ่งทดลองหมายเลข 626 ตัวละครสุดน่ารักจากห้วงอวกาศ ถูกสร้างขึ้นเพื่อสร้างความวุ่นวาย แต่เมื่อเขาได้ตกลงมายังเกาะฮาวายและพบกับ <strong>Lilo (ลิโล่)</strong> เขาก็ได้เรียนรู้ความหมายของคำว่า <span className="text-pink-300 font-semibold">"Ohana" (ครอบครัว)</span>
            </p>
            <p className="text-cyan-100/70 leading-relaxed font-light">
              ร้านเราจึงถือกำเนิดขึ้นมาด้วยหัวใจที่รักในตัวละคร Stitch & Friends เพื่อเป็นศูนย์รวมกล่องสุ่ม Art Toy แท้ 100% ที่รวมรวบคอลเลกชันน่ารักๆ ให้สาวกและสะสมได้ลุ้นความสุขในทุกๆ กล่อง!
            </p>

            <div className="pt-4 flex flex-wrap gap-4">
              <div className="px-4 py-3 rounded-2xl bg-[#0B132B] border border-slate-800 flex items-center gap-3">
                <span className="text-2xl">📦</span>
                <div>
                  <p className="text-xs text-slate-400">การันตีสินค้า</p>
                  <p className="text-sm font-bold text-cyan-300">แท้ 100% ลิขสิทธิ์ถูกต้อง</p>
                </div>
              </div>
              <div className="px-4 py-3 rounded-2xl bg-[#0B132B] border border-slate-800 flex items-center gap-3">
                <span className="text-2xl">🚚</span>
                <div>
                  <p className="text-xs text-slate-400">จัดส่งจาก</p>
                  <p className="text-sm font-bold text-pink-300">เชียงใหม่ ไวทันใจ 🤙</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Why Choose Us (Cards Feature) */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-white">
              ทำไมต้องสุ่มกล่องกับ <span className="text-cyan-400">Ohana Stitch?</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="p-8 rounded-3xl bg-[#0B132B]/80 border border-cyan-500/20 backdrop-blur hover:border-cyan-400/50 transition duration-300 group hover:-translate-y-1">
              <div className="w-14 h-14 rounded-2xl bg-cyan-500/20 flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition duration-300">
                🎁
              </div>
              <h3 className="text-xl font-bold text-white mb-3">คอลเลกชันใหม่ล่าสุด</h3>
              <p className="text-sm text-cyan-100/70 font-light leading-relaxed">
                อัปเดตซีรีส์ใหม่ก่อนใคร ทั้งเวอร์ชัน Hawaiian, Glow in the dark, Space Odyssey และ Secret ตัว Rare มากมาย
              </p>
            </div>

            {/* Card 2 */}
            <div className="p-8 rounded-3xl bg-[#0B132B]/80 border border-pink-500/20 backdrop-blur hover:border-pink-400/50 transition duration-300 group hover:-translate-y-1">
              <div className="w-14 h-14 rounded-2xl bg-pink-500/20 flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition duration-300">
                ✨
              </div>
              <h3 className="text-xl font-bold text-white mb-3">กล่องสภาพสมบูรณ์</h3>
              <p className="text-sm text-cyan-100/70 font-light leading-relaxed">
                แพ็กอย่างดีด้วยการห่อกันกระแทกอย่างหนา มั่นใจได้ว่ากล่อง Art Toy จะส่งถึงมือคุณในสภาพดีเยี่ยม ไร้รอยยับ
              </p>
            </div>

            {/* Card 3 */}
            <div className="p-8 rounded-3xl bg-[#0B132B]/80 border border-amber-500/20 backdrop-blur hover:border-amber-400/50 transition duration-300 group hover:-translate-y-1">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/20 flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition duration-300">
                🌺
              </div>
              <h3 className="text-xl font-bold text-white mb-3">ดูแลแบบ Ohana</h3>
              <p className="text-sm text-cyan-100/70 font-light leading-relaxed">
                ทีมงานพร้อมดูแลและให้คำแนะนำด้วยความใส่ใจดั่งครอบครัว ตอบแชตไว แก้ปัญหาให้ทันที ไม่ทิ้งลูกค้าแน่นอน
              </p>
            </div>
          </div>
        </div>

        {/* Section 3: Call to Action Banner */}
        <div className="relative rounded-3xl overflow-hidden p-8 sm:p-12 text-center bg-gradient-to-r from-cyan-600 via-blue-700 to-pink-600 shadow-[0_0_30px_rgba(6,182,212,0.3)]">
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <span className="text-4xl">🌌🤙✨</span>
            <h2 className="text-3xl sm:text-4xl font-black text-white">
              พร้อมจะเริ่มลุ้นความสนุกไปกับเราหรือยัง?
            </h2>
            <p className="text-cyan-100 text-sm sm:text-base font-light">
              เข้าสู่โลกแห่งการสะสมสติทช์และเพื่อนๆ ลุ้นตัวเรืองแสงยามค่ำคืนได้เลยตอนนี้!
            </p>
            <div>
              <Link
                href="/shop"
                className="inline-block rounded-2xl bg-amber-300 hover:bg-amber-200 text-slate-900 px-8 py-3.5 font-extrabold shadow-lg transition-all hover:scale-105 active:scale-95"
              >
                ไปเลือกสุ่มกล่องเลย 🎁
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}