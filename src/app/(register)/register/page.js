"use client";

import React, { useState } from 'react';
import Swal from 'sweetalert2';

export default function RegisterPage() {
  const [form, setForm] = useState({
    txt_firstname: "",
    txt_lastname: "",
    txt_username: "",
    txt_password: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("https://api.itdev.cmtc.ac.th/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ 
          firstname: form.txt_firstname, 
          lastname: form.txt_lastname,
          username: form.txt_username,
          password: form.txt_password
        }), 
      });

      const result = await response.json();

      if (response.ok) {
        await Swal.fire({ 
          icon: "success", 
          title: `บันทึกสำเร็จ (status: ${response.status})`, 
          text: "เพิ่มข้อมูลผู้ใช้เรียบร้อยแล้ว", 
          confirmButtonText: "ตกลง", 
          confirmButtonColor: "#2E75B6", 
        });

        setForm({
          txt_firstname: "",
          txt_lastname: "",
          txt_username: "",
          txt_password: ""
        });
      } else if (response.status === 400) {
        await Swal.fire({ 
          icon: "warning", 
          title: `ข้อมูลไม่ถูกต้อง (status: ${response.status})`, 
          text: result.message || "เกิดข้อผิดพลาด", 
          confirmButtonText: "ตกลง", 
          confirmButtonColor: "#fecc00", 
        });
      } else if (response.status === 500) {
        await Swal.fire({
          icon: "error", 
          title: `เกิดข้อผิดพลาดที่เซิร์ฟเวอร์ (status: ${response.status})`, 
          text: result.message || "เกิดข้อผิดพลาด", 
          confirmButtonText: "ตกลง", 
          confirmButtonColor: "#fe0505", 
        }); 
      } 
    } catch (error) {
      await Swal.fire({ 
        icon: "warning", 
        title: "ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ได้", 
        text: "กรุณาตรวจสอบการเชื่อมต่ออินเทอร์เน็ต แล้วลองใหม่อีกครั้ง", 
        confirmButtonText: "ตกลง", 
        confirmButtonColor: "#fc006dcc", 
      }); 
    } 
  };

  return (
    <div className="min-h-screen bg-[#070D1D] text-white pt-32 pb-20 px-4 relative overflow-hidden flex items-center justify-center">
      {/* Background Magic Lights */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-cyan-500/10 blur-[150px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-pink-500/10 blur-[140px] pointer-events-none rounded-full" />

      {/* Form Container */}
      <div className="w-full max-w-xl mx-auto relative z-10">
        <div className="bg-[#0B132B]/90 rounded-3xl shadow-2xl border border-cyan-500/30 backdrop-blur-md overflow-hidden">
          
          {/* Header */}
          <div className="bg-slate-900/80 px-8 py-6 border-b border-cyan-500/20 text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-cyan-500/10 px-4 py-1 text-xs font-bold text-cyan-300 border border-cyan-400/30 mb-2">
              🌺 Join Our Ohana
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-white">
              เข้าสู่ระบบ / สมัครสมาชิก
            </h1>
            <p className="text-xs text-cyan-100/70 mt-1">
              กรุณากรอกข้อมูลให้ครบถ้วนทั้ง 4 ข้อด้านล่าง ✨
            </p>
          </div>

          {/* Form Content */}
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5">

            {/* ข้อที่ 1: ชื่อ */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-cyan-200">
                1. ชื่อจริง (Firstname) <span className="text-pink-400">*</span>
              </label>
              <input 
                required
                type="text" 
                name="txt_firstname" 
                value={form.txt_firstname} 
                onChange={handleChange} 
                className="w-full bg-slate-900/80 border border-cyan-500/30 text-white placeholder-slate-500 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition" 
                placeholder="กรอกชื่อจริง..." 
              />
            </div>

            {/* ข้อที่ 2: นามสกุล */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-cyan-200">
                2. นามสกุล (Lastname) <span className="text-pink-400">*</span>
              </label>
              <input 
                required
                type="text" 
                name="txt_lastname" 
                value={form.txt_lastname} 
                onChange={handleChange} 
                className="w-full bg-slate-900/80 border border-cyan-500/30 text-white placeholder-slate-500 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition" 
                placeholder="กรอกนามสกุล..." 
              />
            </div>

            {/* ข้อที่ 3: Username */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-cyan-200">
                3. ชื่อผู้ใช้งาน (Username) <span className="text-pink-400">*</span>
              </label>
              <input 
                required
                type="text" 
                name="txt_username" 
                value={form.txt_username} 
                onChange={handleChange} 
                className="w-full bg-slate-900/80 border border-cyan-500/30 text-white placeholder-slate-500 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition" 
                placeholder="ตั้งชื่อผู้ใช้งาน..." 
              />
            </div>

            {/* ข้อที่ 4: Password */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-cyan-200">
                4. รหัสผ่าน (Password) <span className="text-pink-400">*</span>
              </label>
              <input 
                required
                type="password" 
                name="txt_password" 
                value={form.txt_password} 
                onChange={handleChange} 
                className="w-full bg-slate-900/80 border border-cyan-500/30 text-white placeholder-slate-500 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition" 
                placeholder="ตั้งรหัสผ่าน..." 
              />
            </div>

            {/* ปุ่มบันทึก */}
            <div className="pt-3">
              <button 
                type="submit" 
                className="w-full py-3 bg-gradient-to-r from-cyan-500 via-blue-600 to-pink-500 text-white font-black rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:scale-[1.02] active:scale-95 transition-all duration-200 text-sm"
              >
                บันทึกข้อมูลสมัครสมาชิก 🚀
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}