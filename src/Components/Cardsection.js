import Image from 'next/image';

export default function Cardsection() {
  return (
    <section className="py-16 bg-gradient-to-b from-[#0B132B] via-[#1C2541] to-[#0D1B2A] text-white relative overflow-hidden">
      {/* เอฟเฟกต์แสงฟุ้งยามค่ำคืนในฉากหลัง */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-cyan-500/10 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-pink-500/10 blur-[150px] pointer-events-none rounded-full" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* หัวข้อ Section - โทนส้มเหลืองเรืองแสง sunset + ฟ้าอมม่วง */}
        <div className="mb-14 text-center">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 mb-3 text-xs font-extrabold text-amber-300 bg-amber-400/10 border border-amber-400/30 rounded-full shadow-[0_0_15px_rgba(251,191,36,0.2)]">
            🌴 Hawaiian Magical Mystery Box ✨
          </span>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight drop-shadow-md">
            กล่องสุ่ม <span className="bg-gradient-to-r from-cyan-400 via-pink-400 to-amber-300 bg-clip-text text-transparent">Stitch & Friends</span>
          </h2>
          <p className="mt-3 text-cyan-200/80 font-medium text-base sm:text-lg">
            ท่องเกาะมหาสนุก ลุ้นตัวละคร Secret ลิขสิทธิ์แท้พร้อมดีเทลเรืองแสง! 🌺
          </p>
        </div>

        {/* ตะแกรง Grid แบบ 3 คอลัมน์ */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* ==================== การ์ดใบที่ 1 (Stitch Island Paradise - ฟ้า/ชมพู/แดง) ==================== */}
          <div className="group relative bg-slate-900/80 backdrop-blur-md rounded-3xl p-0.5 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(56,189,248,0.4)] border border-cyan-500/30 hover:border-cyan-400">
            <div className="bg-[#0f172a] rounded-[22px] overflow-hidden h-full flex flex-col justify-between">
              <div>
                <div className="relative w-full h-64 bg-slate-800 overflow-hidden">
                  <Image
                    src="/gold_lok_blind_box_-_disney_stitch_cute_island_series_original_box_of_6_different_model__250519081749.jpg"
                    alt="Stitch Island Paradise"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  {/* Gradient Overlay แบบฉากหลังรูปภาพ */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent opacity-80" />
                  <span className="absolute top-4 left-4 bg-gradient-to-r from-rose-500 to-pink-500 text-white text-xs font-black px-3.5 py-1.5 rounded-full shadow-lg border border-pink-300/30">
                    🔥 Hot Item
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[11px] font-bold text-cyan-400 bg-cyan-950/80 border border-cyan-500/30 px-2.5 py-0.5 rounded-md uppercase tracking-wider">
                      Ohana Series
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                    Stitch Island Paradise
                  </h3>
                  <p className="text-sm text-slate-300 mt-2.5 line-clamp-2 leading-relaxed font-light">
                    ผจญภัยบนเกาะฮาวายสุดป่วน ลุ้นตัว Lilo & Stitch ท่ามกลางธรรมชาติน่ารักๆ
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0">
                <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                  <div>
                    <span className="text-xs text-slate-400 block">ราคา/จุ่ม</span>
                    <span className="text-2xl font-black text-amber-300 drop-shadow-[0_0_10px_rgba(252,211,77,0.3)]">฿350</span>
                  </div>
                  <button className="px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold rounded-xl shadow-[0_0_15px_rgba(6,182,212,0.4)] active:scale-95 transition-all flex items-center gap-1.5">
                    <span>จุ่มเลย!</span> 🌺
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* ==================== การ์ดใบที่ 2 (Hawaiian Sunset - ส้ม/เหลือง/ม่วง) ==================== */}
          <div className="group relative bg-slate-900/80 backdrop-blur-md rounded-3xl p-0.5 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(251,146,60,0.4)] border border-amber-500/30 hover:border-amber-400">
            <div className="bg-[#0f172a] rounded-[22px] overflow-hidden h-full flex flex-col justify-between">
              <div>
                <div className="relative w-full h-64 bg-slate-800 overflow-hidden">
                  <Image
                    src="/miniso_blind_box_-_disney_stitch_fashionable_and_cool_series__241015033919.jpg"
                    alt="Hawaiian Sunset Party"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent opacity-80" />
                  <span className="absolute top-4 left-4 bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 text-xs font-black px-3.5 py-1.5 rounded-full shadow-lg border border-yellow-200/40">
                    🌅 Sunset Limited
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[11px] font-bold text-amber-400 bg-amber-950/80 border border-amber-500/30 px-2.5 py-1 rounded-md uppercase tracking-wider">
                      Special Edition
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white group-hover:text-amber-300 transition-colors">
                    Hawaiian Sunset Party
                  </h3>
                  <p className="text-sm text-slate-300 mt-2.5 line-clamp-2 leading-relaxed font-light">
                    ปาร์ตี้ริมหาดยามพระอาทิตย์ตก มาพร้อมเอฟเฟกต์สีส้มทองประกายระยิบระยับ
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0">
                <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                  <div>
                    <span className="text-xs text-slate-400 block">ราคา/จุ่ม</span>
                    <span className="text-2xl font-black text-amber-300 drop-shadow-[0_0_10px_rgba(252,211,77,0.3)]">฿390</span>
                  </div>
                  <button className="px-5 py-2.5 bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-slate-950 font-black rounded-xl shadow-[0_0_15px_rgba(251,146,60,0.4)] active:scale-95 transition-all flex items-center gap-1.5">
                    <span>จุ่มเลย!</span> ✨
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* ==================== การ์ดใบที่ 3 (Magical Night Space - ม่วง/น้ำเงินเรืองแสง) ==================== */}
          <div className="group relative bg-slate-900/80 backdrop-blur-md rounded-3xl p-0.5 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(192,132,252,0.4)] border border-purple-500/30 hover:border-purple-400">
            <div className="bg-[#0f172a] rounded-[22px] overflow-hidden h-full flex flex-col justify-between">
              <div>
                <div className="relative w-full h-64 bg-slate-800 overflow-hidden">
                  <Image
                    src="/OIP.webp"
                    alt="Magical Night Experiment 626"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent opacity-80" />
                  <span className="absolute top-4 left-4 bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-xs font-black px-3.5 py-1.5 rounded-full shadow-lg border border-purple-300/30">
                    🌌 Glow in Dark
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[11px] font-bold text-purple-400 bg-purple-950/80 border border-purple-500/30 px-2.5 py-1 rounded-md uppercase tracking-wider">
                      Rare Secret
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white group-hover:text-purple-300 transition-colors">
                    Magical Night Experiment
                  </h3>
                  <p className="text-sm text-slate-300 mt-2.5 line-clamp-2 leading-relaxed font-light">
                    มนต์เสน่ห์ยามค่ำคืน ตัวโมเดลเคลือบสารเรืองแสงพิเศษ ส่องสว่างใต้แสงไฟ UV!
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0">
                <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                  <div>
                    <span className="text-xs text-slate-400 block">ราคา/จุ่ม</span>
                    <span className="text-2xl font-black text-amber-300 drop-shadow-[0_0_10px_rgba(252,211,77,0.3)]">฿420</span>
                  </div>
                  <button className="px-5 py-2.5 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white font-bold rounded-xl shadow-[0_0_15px_rgba(168,85,247,0.4)] active:scale-95 transition-all flex items-center gap-1.5">
                    <span>จุ่มเลย!</span> 🦋
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}