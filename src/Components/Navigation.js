'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import LoginModal from '@/Components/LoginModal'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
 
  const menuItems = [
    { name: 'หน้าแรก', href: '/' },
    { name: 'เกี่ยวกับเรา', href: '/about' },
    { name: 'บริการของเรา', href: '/service' },
    { name: 'ติดต่อเรา', href: '/contact' },
  ]

  // 🛠️ กำหนดตัวแปรสำหรับควบคุมสีข้อความ และเอฟเฟกต์ Glow ตามการเลื่อนสกอร์
  const textColor = isScrolled ? 'text-cyan-100' : 'text-white'
  const hoverBgColor = isScrolled ? 'hover:bg-cyan-500/10 hover:text-cyan-300' : 'hover:bg-white/10 hover:text-cyan-200'

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#070D1D]/85 backdrop-blur-xl border-b border-cyan-500/20 shadow-[0_4px_25px_rgba(7,13,29,0.8)] py-2'
            : 'bg-transparent py-4'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
           
            {/* Logo Section */}
            <Link
              href="/"
              className="flex items-center gap-3 group"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-pink-500 text-white font-black text-xl shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-transform group-hover:scale-110">
                🌺
              </div>

              <div className="flex flex-col">
                <h1 className="text-xl font-black tracking-tight bg-gradient-to-r from-cyan-300 via-pink-300 to-amber-200 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(236,72,153,0.2)]">
                  Ohana Stitch
                </h1>
                <p className="text-[10px] font-bold uppercase tracking-widest text-amber-300/80">
                  Mystery Box
                </p>
              </div>
            </Link>

            {/* Right Section: Menu, Cart, Login, Mobile Toggle */}
            <div className="flex items-center gap-2 md:gap-4">
             
              {/* Desktop Menu Items */}
              <div className="hidden md:flex items-center gap-1 mr-2">
                {menuItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`px-4 py-2 text-sm font-semibold rounded-full transition-all duration-300 ${textColor} ${hoverBgColor}`}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>

              {/* Cart Button */}
              <Link
                href="/cart"
                className={`relative p-2.5 rounded-full transition-all duration-300 ${textColor} ${hoverBgColor}`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                </svg>
                {/* Badge ตะกร้าสินค้าสไตล์ Glow Pink */}
                <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-pink-500 text-[10px] font-extrabold text-white ring-2 ring-[#070D1D] shadow-[0_0_8px_rgba(236,72,153,0.8)]">
                  3
                </span>
              </Link>

              {/* Login Button (Desktop) */}
              <div className="hidden md:block">
                <button
                  onClick={() => setIsLoginModalOpen(true)}
                  className="inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm font-bold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-pink-500 hover:from-cyan-400 hover:to-pink-400 shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all duration-300 hover:scale-105 active:scale-95"
                >
                  เข้าสู่ระบบ ✨
                </button>
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className={`md:hidden rounded-full p-2.5 transition-all duration-300 ${textColor} ${hoverBgColor}`}
              >
                <div className="space-y-1.5">
                  <span className={`block h-0.5 w-5 bg-current transition-all duration-300 ${isOpen ? 'translate-y-2 rotate-45' : ''}`} />
                  <span className={`block h-0.5 w-5 bg-current transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`} />
                  <span className={`block h-0.5 w-5 bg-current transition-all duration-300 ${isOpen ? '-translate-y-2 -rotate-45' : ''}`} />
                </div>
              </button>
            </div>
          </div>

          {/* Mobile Menu Dropdown (ปรับเป็นธีมมืด Glassmorphic) */}
          <div
            className={`md:hidden transition-all duration-300 ease-in-out origin-top ${
              isOpen ? 'opacity-100 scale-y-100 mb-4' : 'opacity-0 scale-y-0 h-0'
            }`}
          >
            <div className="flex flex-col gap-1 p-4 bg-[#0B132B]/95 backdrop-blur-xl border border-cyan-500/30 rounded-2xl shadow-2xl">
              {menuItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-3 text-sm font-medium text-cyan-100/90 rounded-xl transition-all duration-200 hover:bg-cyan-500/10 hover:text-cyan-300"
                >
                  {item.name}
                </Link>
              ))}
             
              <div className="h-px bg-slate-800 my-2 w-full"></div>
             
              <button
                onClick={() => {
                  setIsOpen(false)
                  setIsLoginModalOpen(true)
                }}
                className="mt-1 w-full rounded-xl bg-gradient-to-r from-cyan-500 to-pink-500 px-4 py-3 text-center text-sm font-bold text-white shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all active:scale-95"
              >
                เข้าสู่ระบบ ✨
              </button>
            </div>
          </div>
        </div>
      </nav>

      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
      />
    </>
  )
}