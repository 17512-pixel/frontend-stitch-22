"use client";
import { useState, useEffect } from "react";
import Swal from "sweetalert2";

const API_URL = "https://api.itdev.cmtc.ac.th/users";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setIsLoading(true);
    setIsError(false);
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error(`Status ${response.status}`);
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      setIsError(true);
      await Swal.fire({ 
        icon: "warning", 
        title: "ไม่สามารถโหลดข้อมูลได้",
        text: "กรุณาตรวจสอบการเชื่อมต่ออินเทอร์เน็ต"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (id) => {
    console.log("Edit user ID:", id);
  };

  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: "ยืนยันการลบ?",
      text: "คุณต้องการลบผู้ใช้คนนี้ใช่หรือไม่",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#f43f5e",
      cancelButtonColor: "#64748b",
      confirmButtonText: "ลบข้อมูล",
      cancelButtonText: "ยกเลิก",
      background: "#0B132B",
      color: "#fff"
    });

    if (confirm.isConfirmed) {
      try {
        const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
        if (res.ok) {
          await Swal.fire({
            title: "ลบสำเร็จ!",
            text: "ลบข้อมูลเรียบร้อยแล้ว",
            icon: "success",
            background: "#0B132B",
            color: "#fff"
          });
          fetchUsers();
        } else {
          throw new Error();
        }
      } catch (error) {
        await Swal.fire({
          title: "เกิดข้อผิดพลาด!",
          text: "ไม่สามารถลบข้อมูลได้",
          icon: "error",
          background: "#0B132B",
          color: "#fff"
        });
      }
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#070D1D] text-white flex items-center justify-center relative overflow-hidden">
        <div className="absolute w-72 h-72 bg-cyan-500/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="text-center space-y-4 relative z-10">
          <div className="relative w-16 h-16 mx-auto flex items-center justify-center">
            <div className="absolute inset-0 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin shadow-[0_0_20px_rgba(6,182,212,0.6)]"></div>
            <div className="w-8 h-8 border-2 border-pink-500 border-b-transparent rounded-full animate-spin [animation-duration:0.8s]"></div>
          </div>
          <p className="text-cyan-300 font-medium tracking-widest uppercase text-sm animate-pulse">กำลังโหลดข้อมูลสมาชิก...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen bg-[#070D1D] text-rose-400 flex items-center justify-center p-4">
        <div className="text-center bg-[#0B132B] border border-rose-500/30 p-8 rounded-3xl shadow-[0_0_50px_rgba(244,63,94,0.2)] backdrop-blur-xl max-w-md w-full relative overflow-hidden">
          <div className="text-5xl mb-4 animate-bounce">⚠️</div>
          <p className="text-xl font-bold text-white mb-2">เกิดข้อผิดพลาดในการโหลดข้อมูล</p>
          <p className="text-xs text-rose-300/80 mb-6">ไม่สามารถดึงข้อมูลจากเซิร์ฟเวอร์ได้ในขณะนี้ กรุณาลองใหม่อีกครั้ง</p>
          <button 
            onClick={fetchUsers} 
            className="w-full py-3.5 bg-gradient-to-r from-rose-500 via-pink-600 to-rose-500 text-white rounded-xl text-sm font-bold shadow-lg shadow-rose-500/30 hover:opacity-95 active:scale-95 transition-all"
          >
            🔄 ลองใหม่อีกครั้ง
          </button>
        </div>
      </div>
    );
  }

  if (users.length === 0) {
    return (
      <div className="min-h-screen bg-[#070D1D] text-slate-400 flex items-center justify-center p-4">
        <div className="text-center bg-[#0B132B] border border-cyan-500/30 p-8 rounded-3xl shadow-[0_0_30px_rgba(6,182,212,0.15)] backdrop-blur-md">
          <div className="text-4xl mb-3">🕸️</div>
          <p className="text-lg text-cyan-200 font-semibold">ยังไม่มีข้อมูลสมาชิกในระบบ</p>
          <p className="text-xs text-slate-400 mt-1">ขณะนี้ยังไม่มีผู้ใช้งานลงทะเบียนในระบบ Ohana</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#070D1D] text-white p-4 sm:p-8 pt-28 relative overflow-hidden selection:bg-cyan-500 selection:text-black">
      
      {/* 1. Background Glows & Ambience */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-cyan-500/10 blur-[150px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-pink-500/10 blur-[150px] pointer-events-none rounded-full" />
      <div className="absolute top-1/3 -left-20 w-80 h-80 bg-purple-600/10 blur-[140px] pointer-events-none rounded-full" />

      {/* 2. Floating Star Particles / Cyber Dots */}
      <div className="absolute inset-0 bg-[radial-gradient(#22d3ee_1px,transparent_1px)] [background-size:32px_32px] opacity-10 pointer-events-none" />

      {/* Main Container */}
      <div className="max-w-6xl mx-auto space-y-6 relative z-10 p-4 sm:p-8 rounded-[2.5rem] border border-cyan-500/30 bg-[#0B132B]/50 backdrop-blur-md shadow-[0_0_60px_rgba(6,182,212,0.12)]">
        
        {/* Decorative Side Neon Accent Lines (เส้นเรืองแสงขอบข้างซ้าย-ขวา) */}
        <div className="absolute left-0 top-1/4 bottom-1/4 w-[2px] bg-gradient-to-b from-transparent via-cyan-400 to-transparent shadow-[0_0_12px_#22d3ee]" />
        <div className="absolute right-0 top-1/4 bottom-1/4 w-[2px] bg-gradient-to-b from-transparent via-pink-500 to-transparent shadow-[0_0_12px_#ec4899]" />

        {/* Cyber Corners Accents (มุมเรืองแสงสไตล์ Sci-Fi 4 ด้าน) */}
        <div className="absolute -top-1 -left-1 w-8 h-8 border-t-2 border-l-2 border-cyan-400 rounded-tl-3xl pointer-events-none shadow-[0_0_12px_#22d3ee]" />
        <div className="absolute -top-1 -right-1 w-8 h-8 border-t-2 border-r-2 border-pink-500 rounded-tr-3xl pointer-events-none shadow-[0_0_12px_#ec4899]" />
        <div className="absolute -bottom-1 -left-1 w-8 h-8 border-b-2 border-l-2 border-pink-500 rounded-bl-3xl pointer-events-none shadow-[0_0_12px_#ec4899]" />
        <div className="absolute -bottom-1 -right-1 w-8 h-8 border-b-2 border-r-2 border-cyan-400 rounded-br-3xl pointer-events-none shadow-[0_0_12px_#22d3ee]" />

        {/* Header Section */}
        <div className="bg-[#0B132B]/80 border border-cyan-500/30 backdrop-blur-md rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-[0_0_30px_rgba(6,182,212,0.08)] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-400/5 rounded-full blur-2xl pointer-events-none"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <span className="text-3xl animate-bounce">🌺</span>
              <h1 className="text-2xl sm:text-3xl font-black bg-gradient-to-r from-cyan-300 via-pink-300 to-amber-200 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(34,211,238,0.2)]">
                รายชื่อสมาชิก
              </h1>
            </div>
            <p className="text-xs text-cyan-100/60 mt-1 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
              จัดการข้อมูลผู้ใช้งานทั้งหมดในระบบ Ohana
            </p>
          </div>
          
          <span className="px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-xs font-bold flex items-center gap-2 shadow-[0_0_15px_rgba(6,182,212,0.15)] relative z-10">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
            สมาชิกทั้งหมด <span className="text-white font-mono text-sm">{users.length}</span> รายการ
          </span>
        </div>

        {/* 1. แสดงผลแบบตาราง (Desktop Screen) */}
        <div className="hidden md:block overflow-hidden rounded-2xl border border-cyan-500/30 bg-[#0B132B]/90 shadow-2xl backdrop-blur-xl relative">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-900/90 text-cyan-300 text-xs font-bold uppercase tracking-wider border-b border-cyan-500/20">
                <th className="py-4 px-6 text-center w-16">ลำดับ</th>
                <th className="py-4 px-6">ชื่อ</th>
                <th className="py-4 px-6">นามสกุล</th>
                <th className="py-4 px-6">Username</th>
                <th className="py-4 px-6 text-center w-44">จัดการ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 text-sm">
              {users.map((user, index) => (
                <tr key={user.id || index} className="hover:bg-cyan-500/5 transition-all group relative border-l-2 border-transparent hover:border-l-cyan-400">
                  <td className="py-4 px-6 text-center text-slate-400 font-mono text-xs">
                    <span className="group-hover:text-cyan-400 transition-colors">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </td>
                  <td className="py-4 px-6 font-semibold text-white group-hover:text-cyan-300 transition-colors">
                    {user.firstname}
                  </td>
                  <td className="py-4 px-6 text-slate-300">
                    {user.lastname}
                  </td>
                  <td className="py-4 px-6">
                    <span className="bg-slate-900/80 text-cyan-200 border border-slate-700/80 px-3 py-1 rounded-lg text-xs font-mono shadow-inner group-hover:border-cyan-500/40 transition-colors">
                      @{user.username}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => handleEdit(user.id)}
                        className="px-3.5 py-1.5 bg-amber-400/15 hover:bg-amber-400/30 text-amber-300 border border-amber-400/30 rounded-xl text-xs font-bold transition-all active:scale-95 shadow-[0_0_10px_rgba(251,191,36,0.1)]"
                      >
                        ✏️ แก้ไข
                      </button>
                      <button
                        onClick={() => handleDelete(user.id)}
                        className="px-3.5 py-1.5 bg-rose-500/15 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30 rounded-xl text-xs font-bold transition-all active:scale-95 shadow-[0_0_10px_rgba(244,63,94,0.1)]"
                      >
                        🗑️ ลบ
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 2. แสดงผลแบบการ์ด (Mobile Screen) */}
        <div className="grid grid-cols-1 gap-4 md:hidden">
          {users.map((user, index) => (
            <div 
              key={user.id || index}
              className="bg-[#0B132B]/90 border border-cyan-500/30 rounded-2xl p-5 space-y-4 shadow-xl backdrop-blur-md relative overflow-hidden group hover:border-cyan-400/60 transition-all"
            >
              <div className="absolute -top-12 -right-12 w-24 h-24 bg-cyan-400/5 rounded-full blur-xl pointer-events-none"></div>

              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-md border border-cyan-400/20 shadow-[0_0_10px_rgba(6,182,212,0.1)]">
                  #{String(index + 1).padStart(2, '0')}
                </span>
                <span className="text-xs text-slate-300 font-mono bg-slate-900/60 px-2.5 py-1 rounded-md border border-slate-800">
                  @{user.username}
                </span>
              </div>
              
              <div>
                <p className="text-[10px] uppercase tracking-wider text-slate-400 mb-0.5">ชื่อ - นามสกุล</p>
                <p className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {user.firstname} {user.lastname}
                </p>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <button
                  onClick={() => handleEdit(user.id)}
                  className="flex-1 py-2.5 bg-amber-400/15 text-amber-300 border border-amber-400/30 rounded-xl text-xs font-bold text-center active:scale-95 transition-all shadow-[0_0_10px_rgba(251,191,36,0.1)]"
                >
                  ✏️ แก้ไข
                </button>
                <button
                  onClick={() => handleDelete(user.id)}
                  className="flex-1 py-2.5 bg-rose-500/15 text-rose-300 border border-rose-500/30 rounded-xl text-xs font-bold text-center active:scale-95 transition-all shadow-[0_0_10px_rgba(244,63,94,0.1)]"
                >
                  🗑️ ลบ
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}