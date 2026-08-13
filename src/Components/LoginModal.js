"use client";

import React, { useState } from 'react';
import Swal from 'sweetalert2';

export default function RegisterModal({ isOpen, onClose }) {
  const [form, setForm] = useState({
    txt_firstname: "",
    txt_lastname: "",
    txt_username: "",
    txt_password: ""
  });

  if (!isOpen) return null;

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
        
        onClose(); // ปิด Modal เมื่อสมัครสำเร็จ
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      
      {/* Modal Card */}
      <div className="relative w-full max-w-md rounded-3xl border border-cyan-500/30 bg-[#0B132B]/95 p-6 sm:p-8 shadow-[0_0_50px_rgba(6,182,212,0.15)] text-white">
        
        {/* Close Button (X) */}
        <button 
          onClick={onClose}
          className="absolute top-5 right-5 text-gray-400 hover:text-white transition text-xl w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10"
        >
          ✕
        </button>

        {/* Logo Header */}
        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyan-400 via-pink-500 to-purple-600 p-0.5 shadow-[0_0_20px_rgba(236,72,153,0.4)] mb-3 flex items-center justify-center">
            <div className="w-full h-full bg-[#0B132B] rounded-[14px] flex items-center justify-center text-2xl">
              🌺
            </div>
          </div>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-white via-cyan-100 to-white bg-clip-text text-transparent">
            สร้างบัญชีผู้ใช้ Ohana
          </h2>
          <p className="text-xs text-cyan-200/60 mt-1">
            กรุณากรอกข้อมูลทั้ง 4 ช่องเพื่อเข้าร่วมเป็นส่วนหนึ่งกับพวกเรา ✨
          </p>
        </div>

        {/* Form Inputs (4 ช่อง) */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* ช่องที่ 1: ชื่อ */}
          <div>
            <label className="block text-xs font-medium text-cyan-300 mb-1.5">
              ชื่อจริง
            </label>
            <input
              required
              type="text"
              name="txt_firstname"
              value={form.txt_firstname}
              onChange={handleChange}
              placeholder="กรอกชื่อจริง..."
              className="w-full rounded-xl bg-[#070D1D]/80 border border-slate-700/80 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition"
            />
          </div>

          {/* ช่องที่ 2: นามสกุล */}
          <div>
            <label className="block text-xs font-medium text-cyan-300 mb-1.5">
              นามสกุล
            </label>
            <input
              required
              type="text"
              name="txt_lastname"
              value={form.txt_lastname}
              onChange={handleChange}
              placeholder="กรอกนามสกุล..."
              className="w-full rounded-xl bg-[#070D1D]/80 border border-slate-700/80 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition"
            />
          </div>

          {/* ช่องที่ 3: Username */}
          <div>
            <label className="block text-xs font-medium text-cyan-300 mb-1.5">
              ชื่อผู้ใช้งาน (Username)
            </label>
            <input
              required
              type="text"
              name="txt_username"
              value={form.txt_username}
              onChange={handleChange}
              placeholder="ตั้งชื่อผู้ใช้งาน..."
              className="w-full rounded-xl bg-[#070D1D]/80 border border-slate-700/80 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition"
            />
          </div>

          {/* ช่องที่ 4: Password */}
          <div>
            <label className="block text-xs font-medium text-cyan-300 mb-1.5">
              รหัสผ่าน (Password)
            </label>
            <input
              required
              type="password"
              name="txt_password"
              value={form.txt_password}
              onChange={handleChange}
              placeholder="••••••••"
              className="w-full rounded-xl bg-[#070D1D]/80 border border-slate-700/80 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full mt-2 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-pink-500 py-3 text-sm font-extrabold text-white shadow-[0_0_20px_rgba(6,182,212,0.3)] transition hover:opacity-95 active:scale-98"
          >
            สมัครสมาชิก 🚀
          </button>
        </form>

        {/* Footer Link */}
        <div className="mt-6 text-center text-xs text-gray-400">
          มีบัญชีผู้ใช้อยู่แล้ว?{" "}
          <button 
            type="button"
            onClick={onClose}
            className="font-bold text-cyan-400 hover:underline"
          >
            เข้าสู่ระบบ
          </button>
        </div>

      </div>
    </div>
  );
}