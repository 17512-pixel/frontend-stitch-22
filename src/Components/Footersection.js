export default function Footersection() {
  return (
    <footer className="bg-[#070D1D] text-slate-300 py-12 border-t border-cyan-500/20 relative overflow-hidden">
      {/* แสงฟุ้งเบาๆ มุมพื้นหลัง Footer */}
      <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[800px] h-[200px] bg-cyan-500/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* แบ่งพื้นที่เป็น 3 คอลัมน์สำหรับจอใหญ่ และ 1 คอลัมน์สำหรับมือถือ */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* ==================== ส่วนที่ 1: ข้อมูลร้านค้า ==================== */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🌴</span>
              <h2 className="text-2xl font-black bg-gradient-to-r from-cyan-400 via-pink-400 to-amber-300 bg-clip-text text-transparent">
                Ohana Art Toys
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-slate-400 mb-4 font-light">
              ศูนย์รวมกล่องสุ่ม Art Toy สติทช์และผองเพื่อน คัดสรรเฉพาะสินค้าลิขสิทธิ์แท้ 100% 
              พร้อมให้คุณมาลุ้นตัว Secret และผจญภัยท่องเกาะมหาสนุกไปด้วยกัน! ✨
            </p>
          </div>

          {/* ==================== ส่วนที่ 2: เมนูลัด (Quick Links) ==================== */}
          <div>
            <h3 className="text-amber-300 text-lg font-bold mb-4 flex items-center gap-2">
              <span>🌺</span> เมนูลัด
            </h3>
            <ul className="space-y-2.5 text-sm font-light">
              <li>
                <a href="#" className="text-slate-300 hover:text-cyan-300 transition-colors duration-200 flex items-center gap-1.5">
                  <span className="text-xs text-cyan-400">❖</span> หน้าแรก
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-300 hover:text-cyan-300 transition-colors duration-200 flex items-center gap-1.5">
                  <span className="text-xs text-cyan-400">❖</span> คอลเลกชัน Stitch ทั้งหมด
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-300 hover:text-cyan-300 transition-colors duration-200 flex items-center gap-1.5">
                  <span className="text-xs text-cyan-400">❖</span> กล่องสุ่มราคาพิเศษ
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-300 hover:text-cyan-300 transition-colors duration-200 flex items-center gap-1.5">
                  <span className="text-xs text-cyan-400">❖</span> เช็กเครดิต / รีวิวจากลูกค้า
                </a>
              </li>
            </ul>
          </div>

          {/* ==================== ส่วนที่ 3: ติดต่อเรา ==================== */}
          <div>
            <h3 className="text-amber-300 text-lg font-bold mb-4 flex items-center gap-2">
              <span>🤙</span> ติดต่อเรา (Ohana Family)
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300 font-light">
              <li className="flex items-start gap-2">
                <span>📍</span>
                <span>9 ถ.เวียงแก้ว ต.ศรีภูมิ อ.เมืองเชียงใหม่ จ.เชียงใหม่ 50200</span>
              </li>
              <li className="flex items-center gap-2">
                <span>📞</span>
                <span>02-123-4567 (จ.-ศ. 09:00 - 18:00)</span>
              </li>
              <li className="flex items-center gap-2">
                <span>✉️</span>
                <span className="text-cyan-300">support@ohana-arttoys.com</span>
              </li>
            </ul>
            
            {/* ปุ่ม Social Media พร้อม Glow Effect */}
            <div className="mt-5 flex space-x-3">
              <a href="#" className="w-9 h-9 rounded-xl bg-slate-800/80 border border-blue-500/30 flex items-center justify-center hover:bg-blue-600 hover:border-blue-400 hover:shadow-[0_0_12px_rgba(37,99,235,0.6)] transition-all">
                <span className="sr-only">Facebook</span>
                <span className="text-white font-bold text-xs">FB</span>
              </a>
              <a href="#" className="w-9 h-9 rounded-xl bg-slate-800/80 border border-cyan-500/30 flex items-center justify-center hover:bg-cyan-500 hover:border-cyan-300 hover:shadow-[0_0_12px_rgba(6,182,212,0.6)] transition-all">
                <span className="sr-only">Twitter</span>
                <span className="text-white font-bold text-xs">TW</span>
              </a>
              <a href="#" className="w-9 h-9 rounded-xl bg-slate-800/80 border border-pink-500/30 flex items-center justify-center hover:bg-pink-600 hover:border-pink-400 hover:shadow-[0_0_12px_rgba(219,39,119,0.6)] transition-all">
                <span className="sr-only">Instagram</span>
                <span className="text-white font-bold text-xs">IG</span>
              </a>
              <a href="#" className="w-9 h-9 rounded-xl bg-slate-800/80 border border-green-500/30 flex items-center justify-center hover:bg-green-500 hover:border-green-300 hover:shadow-[0_0_12px_rgba(34,197,94,0.6)] transition-all">
                <span className="sr-only">Line</span>
                <span className="text-white font-bold text-xs">LN</span>
              </a>
            </div>
          </div>

        </div>

        {/* ==================== ส่วนล่างสุด: Copyright ==================== */}
        <div className="border-t border-slate-800/80 mt-12 pt-8 text-center text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>© {new Date().getFullYear()} Ohana Art Toys. All rights reserved.</p>
          <p className="text-slate-600">"Ohana means family. Family means nobody gets left behind or forgotten."</p>
        </div>

      </div>
    </footer>
  );
}