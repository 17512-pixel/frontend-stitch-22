import Link from 'next/link'

export default function Herosection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#070D1D] via-[#0B132B] to-[#1C2541] text-white py-20 lg:py-28">
      {/* เอฟเฟกต์แสงฟุ้งเรืองแสงยามค่ำคืน (Background Magic Lights) */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-cyan-500/15 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-pink-500/15 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-purple-600/10 blur-[160px] pointer-events-none rounded-full" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 z-10">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          
          {/* ฝั่งซ้าย: ข้อความและปุ่ม Call to Action */}
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full bg-slate-900/80 px-4 py-2 text-xs sm:text-sm font-extrabold text-amber-300 border border-amber-400/30 backdrop-blur shadow-[0_0_15px_rgba(251,191,36,0.2)]">
              <span>🌴</span> Welcome to Ohana Mystery World 🌺
            </span>

            <h1 className="mt-6 text-4xl font-black leading-tight tracking-tight md:text-6xl">
              ท่องเกาะมหาสนุก
              <span className="block mt-2 bg-gradient-to-r from-cyan-400 via-pink-400 to-amber-300 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(236,72,153,0.3)]">
                กล่องสุ่ม Stitch & Friends
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-cyan-100/80 font-light leading-relaxed">
              อาณาจักร Art Toy ลิขสิทธิ์แท้ 100% สัมผัสความมนต์เสน่ห์ยามค่ำคืนสไตล์ Hawaiian
              ลุ้นตัวละครเรืองแสงและ Secret สุดหายาก ส่งตรงถึงมือคุณจากเชียงใหม่! ✨
            </p>

            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
              {/* ปุ่มหลัก: Gradient สีฟ้า-น้ำเงิน พร้อม Glow */}
              <Link
                href="/shop"
                className="rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-7 py-3.5 font-extrabold text-white shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all hover:scale-105 hover:from-cyan-400 hover:to-blue-500 active:scale-95 text-center"
              >
                สุ่มกล่องเลย! 🤙
              </Link>

              {/* ปุ่มรอง: กรอบเรืองแสง Glassmorphism */}
              <Link
                href="/about"
                className="rounded-2xl border border-cyan-400/30 bg-slate-900/50 backdrop-blur px-7 py-3.5 font-bold text-cyan-200 shadow-lg transition-all hover:bg-cyan-500/10 hover:border-cyan-300 hover:text-white active:scale-95 text-center"
              >
                เกี่ยวกับเรา 🌺
              </Link>
            </div>
          </div>

          {/* ฝั่งขวา: กรอบ Magic Frame ใส่ GIF หรือ MP4 */}
          <div className="flex justify-center">
            <div className="relative group w-full max-w-[420px]">
              {/* แสง Glow ด้านหลัง */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-cyan-500 via-pink-500 to-amber-400 opacity-60 blur-2xl transition duration-1000 group-hover:opacity-100 group-hover:duration-200" />

              {/* กรอบรูปภาพ/ภาพเคลื่อนไหว */}
              <div className="relative overflow-hidden rounded-3xl border border-cyan-400/30 bg-slate-900/80 p-2 backdrop-blur">
                <div className="relative h-[350px] sm:h-[420px] w-full overflow-hidden rounded-2xl bg-slate-950">
                  
                  {/* Option A: ใช้ GIF (เปิดใช้งานส่วนนี้ถ้าใช้ GIF) */}
                  <img
                    src="/bfc7baa6fd1267516b4c842050a7ce94.gif" /* 👈 นำไฟล์ GIF มาวาง เช่น /stitch.gif */
                    alt="Stitch Magic Animation"
                    className="w-full h-full object-cover transition duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Option B: ใช้ วิดีโอ MP4 (หากต้องการใช้วิดีโอแทน GIF ให้ลบ <img> ด้านบน แล้วเปิดคอมเมนต์ส่วนนี้) */}
                  {/* 
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover transition duration-700 ease-out group-hover:scale-105"
                  >
                    <source src="/stitch-video.mp4" type="video/mp4" />
                  </video> 
                  */}

                  {/* Gradient ปูทับภาพด้านล่างให้เนียนไปกับ Theme */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B] via-transparent to-transparent opacity-60 pointer-events-none" />
                  
                  {/* Badge ลอยบนรูป */}
                  <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-slate-900/80 backdrop-blur border border-pink-500/30 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-pink-300 font-semibold"> Rare Item Series </p>
                      <p className="text-sm font-bold text-white"> Glowing Experiment 626 </p>
                    </div>
                    <span className="text-xl">🌌</span>
                  </div>

                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}