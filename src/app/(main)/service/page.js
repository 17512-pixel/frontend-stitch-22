import React from 'react'
import Link from 'next/link'

export default function Service() {
  const services = [
    {
      icon: '📦',
      title: 'บริการสุ่มกล่อง (Mystery Box Delivery)',
      description: 'จัดส่งกล่องสุ่ม Art Toy Stitch & Friends ลิขสิทธิ์แท้ 100% ส่งตรงถึงหน้าบ้าน ลุ้น Secret ทุกกล่อง แพ็กแน่นหนาด้วยบับเบิลอย่างดี',
      highlight: 'ส่งไวจากเชียงใหม่ 🌺',
      color: 'border-cyan-500/30 hover:border-cyan-400',
      badgeBg: 'bg-cyan-500/20 text-cyan-300'
    },
    {
      icon: '✨',
      title: 'บริการแกะเช็คการ์ดในไลฟ์ (Live Unboxing)',
      description: 'อยากรู้ผลทันที? ฝากเราแกะเช็คการ์ดในไลฟ์สดได้! ลุ้นตัวละคร Rare ไปพร้อมกับเพื่อนๆ ในคอมมูนิตี้ Ohana ลุ้นสนุก สะใจ ไม่ต้องรอของถึงบ้าน',
      highlight: 'ลุ้นสดในไลฟ์ 🎥',
      color: 'border-pink-500/30 hover:border-pink-400',
      badgeBg: 'bg-pink-500/20 text-pink-300'
    },
    {
      icon: '🛡️',
      title: 'รับประกันสินค้าแท้ 100% (Authentic Guarantee)',
      description: 'หมดความกังวลเรื่องของเลียนแบบ สินค้าทุกชิ้นสั่งตรงจาก Manufacturer และตัวแทนจำหน่ายอย่างเป็นทางการ ยินดีคืนเงินหากพบว่าไม่แท้',
      highlight: 'การันตีแท้ชัวร์ 💯',
      color: 'border-amber-500/30 hover:border-amber-400',
      badgeBg: 'bg-amber-500/20 text-amber-300'
    },
    {
      icon: '🎁',
      title: 'บริการห่อของขวัญ & เขียนการ์ด (Gift Wrapping)',
      description: 'ส่งมอบความสุขให้คนพิเศษ ด้วยบริการห่อของขวัญธีม Hawaiian Night พร้อมการ์ดอวยพรสติทช์สุดน่ารัก เขียนข้อความตามใจคุณฟรี!',
      highlight: 'ฟรีการ์ดอวยพร 💌',
      color: 'border-purple-500/30 hover:border-purple-400',
      badgeBg: 'bg-purple-500/20 text-purple-300'
    }
  ]

  const faqs = [
    {
      q: 'สั่งซื้อแล้วใช้เวลาจัดส่งกี่วัน?',
      a: 'สำหรับพื้นที่ในเชียงใหม่และภาคเหนือ ใช้เวลา 1-2 วันทำการ / พื้นที่อื่นๆ ทั่วประเทศ ใช้เวลา 2-3 วันทำการครับ'
    },
    {
      q: 'ถ้าสินค้าชำรุดจากการขนส่งทำอย่างไร?',
      a: 'หากมีคลิปวิดีโอขณะแกะกล่องพัสดุ ทางร้านยินดีเปลี่ยนสินค้าชิ้นใหม่หรือดูแลให้อย่างเต็มที่แบบ Ohana ครับ!'
    },
    {
      q: 'มีบริการยกเซ็ต (Full Case) ไหม?',
      a: 'มีครับ! ยกเซ็ตการันตีได้ตัวไม่ซ้ำ และมีสิทธิ์ลุ้นตัว Secret ประจำซีรีส์นั้นๆ ด้วยครับ'
    }
  ]

  return (
    <div className="min-h-screen bg-[#070D1D] text-white pt-28 pb-20 overflow-hidden relative">
      {/* Background Magic Lights */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-cyan-500/10 blur-[150px] pointer-events-none rounded-full" />
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-pink-500/10 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 left-1/3 w-[500px] h-[250px] bg-purple-600/10 blur-[160px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Header Section พร้อม GIF เคลื่อนไหวขนาดพอดีข้างๆ */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16 bg-[#0B132B]/60 p-8 rounded-3xl border border-cyan-500/20 backdrop-blur">
          
          {/* ฝั่งข้อความ */}
          <div className="text-center md:text-left max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-slate-900/80 px-4 py-2 text-xs sm:text-sm font-extrabold text-amber-300 border border-amber-400/30 backdrop-blur shadow-[0_0_15px_rgba(251,191,36,0.2)]">
              <span>🤙</span> Ohana Care & Services 🌺
            </span>
            <h1 className="mt-4 text-3xl sm:text-5xl font-black tracking-tight">
              บริการของเรา
              <span className="block mt-2 bg-gradient-to-r from-cyan-300 via-pink-300 to-amber-200 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(236,72,153,0.3)]">
                ส่งมอบความสุขในทุกๆ กล่องสุ่ม
              </span>
            </h1>
            <p className="mt-4 text-cyan-100/70 text-sm sm:text-base font-light leading-relaxed">
              เราตั้งใจมอบประสบการณ์การสุ่ม Art Toy Stitch & Friends ที่ดีที่สุด ให้คุณตื่นเต้นและประทับใจในทุกขั้นตอน
            </p>
          </div>

          {/* ฝั่งขวา: กรอบใส่ GIF เคลื่อนไหว */}
          <div className="relative group shrink-0">
            {/* แสง Glow เรืองแสงรอบๆ GIF */}
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-cyan-400 via-pink-500 to-amber-300 opacity-70 blur-xl transition duration-500 group-hover:opacity-100" />
            
            {/* กรอบแสดงผล GIF ขนาด 192px (มือถือ) / 224px (จอใหญ่) */}
            <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-2xl overflow-hidden border-2 border-cyan-300/40 bg-slate-900 shadow-2xl">
              <img
                src="/0903edb3f0155b00f5b62f43ef0bb815.gif" /* 👈 นำไฟล์ GIF ใน public มาเปลี่ยนใส่ตรงนี้ได้เลย เช่น /stitch.gif */
                alt="Stitch Animation"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              
              {/* Overlay ปรับแสงให้ละมุนเนียนเข้ากับธีม */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B]/60 via-transparent to-transparent pointer-events-none" />
              
              {/* Badge ข้อความน่ารักๆ */}
              <div className="absolute bottom-2 left-2 right-2 text-center py-1 px-2 bg-slate-900/80 backdrop-blur rounded-lg border border-pink-400/30">
                <span className="text-[11px] font-bold text-pink-300">Magic Stitch 🌌✨</span>
              </div>
            </div>
          </div>

        </div>

        {/* Section 1: Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          {services.map((item, index) => (
            <div
              key={index}
              className={`p-8 rounded-3xl bg-[#0B132B]/80 backdrop-blur border transition duration-300 hover:-translate-y-1.5 shadow-xl ${item.color} group relative overflow-hidden`}
            >
              <div className="flex items-start justify-between mb-6">
                <div className="w-16 h-16 rounded-2xl bg-slate-900/80 border border-slate-700/50 flex items-center justify-center text-3xl group-hover:scale-110 transition duration-300 shadow-inner">
                  {item.icon}
                </div>
                <span className={`text-xs font-bold px-3 py-1.5 rounded-full border border-current ${item.badgeBg}`}>
                  {item.highlight}
                </span>
              </div>

              <h3 className="text-xl font-extrabold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                {item.title}
              </h3>
              <p className="text-sm text-cyan-100/70 font-light leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Section 2: FAQ Section */}
        <div className="max-w-4xl mx-auto mb-20">
          <div className="text-center mb-12">
            <span className="text-2xl">❓</span>
            <h2 className="mt-2 text-3xl font-extrabold text-white">
              คำถามที่พบบ่อย <span className="text-pink-400">(FAQ)</span>
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#0B132B]/80 border border-cyan-500/20 backdrop-blur"
              >
                <h4 className="text-base font-bold text-amber-300 mb-2 flex items-center gap-2">
                  <span>💙</span> {faq.q}
                </h4>
                <p className="text-sm text-cyan-100/70 font-light leading-relaxed pl-6">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Section 3: Call to Action Banner */}
        <div className="relative rounded-3xl overflow-hidden p-8 sm:p-12 text-center bg-gradient-to-r from-cyan-600 via-blue-700 to-pink-600 shadow-[0_0_30px_rgba(6,182,212,0.3)]">
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <span className="text-4xl">🌌🌺✨</span>
            <h2 className="text-3xl sm:text-4xl font-black text-white">
              มีคำถามเพิ่มเติมหรือต้องการบริการพิเศษ?
            </h2>
            <p className="text-cyan-100 text-sm sm:text-base font-light">
              ทีมงาน Stitch & Friends พร้อมดูแลและตอบทุกข้อสงสัยของคุณเสมอครับ
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <Link
                href="/contact"
                className="rounded-2xl bg-amber-300 hover:bg-amber-200 text-slate-900 px-8 py-3.5 font-extrabold shadow-lg transition-all hover:scale-105 active:scale-95"
              >
                ติดต่อเราเลย 💬
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}