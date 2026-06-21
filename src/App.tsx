/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import RegistrationForm from "./components/RegistrationForm";
import KitViewer from "./components/KitViewer";
import { UserRegistration } from "./types";
import { motion, AnimatePresence } from "motion/react";
import {
  Sparkles,
  Bot,
  Layers,
  CheckCircle2,
  BookmarkCheck,
  Cpu,
  ArrowRight,
  TrendingUp,
  FileCheck2,
  Award
} from "lucide-react";

export default function App() {
  // Try loading user from local storage
  const [user, setUser] = useState<UserRegistration | null>(() => {
    const saved = localStorage.getItem("ai_starter_kit_user");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return null;
      }
    }
    return null;
  });

  // Track key actions for persistent visualization
  const [stats, setStats] = useState({
    promptsCount: 20,
    daysCount: 30,
  });

  // Handle successful registration
  const handleRegisterSuccess = (userData: UserRegistration) => {
    setUser(userData);
    localStorage.setItem("ai_starter_kit_user", JSON.stringify(userData));
  };

  // Handle logging out / deleting state
  const handleLogout = () => {
    if (window.confirm("Bạn có đăng xuất chuyển tài khoản khác không? (Xóa thông tin lưu trên trình duyệt của bạn)")) {
      setUser(null);
      localStorage.removeItem("ai_starter_kit_user");
      localStorage.removeItem("ai_kit_checklist");
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#FEF9F6] bg-[radial-gradient(circle_at_top_left,rgba(4,153,219,0.14),transparent_40%),radial-gradient(circle_at_bottom_right,rgba(244,129,32,0.16),transparent_40%)] flex items-center justify-center py-10 px-4 sm:px-6 md:px-8">
      {/* Main Single-View Card container */}
      <main className="w-full max-w-[1220px] bg-white rounded-[44px] border border-[#F48120]/12 p-6 sm:p-14 grid grid-cols-1 lg:grid-cols-[1.12fr_0.88fr] gap-10 lg:gap-14 shadow-[0_45px_100px_rgba(31,41,55,0.08)]">
        
        {/* Left Column: Headline and custom illustration */}
        <div className="flex flex-col justify-between h-full gap-8">
          <div>
            {/* Free badge indicator */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="w-fit mb-6 px-4 py-2.5 rounded-full bg-[#0499DB]/10 border border-[#0499DB]/15"
            >
              <span className="text-[#0499DB] text-xs sm:text-[14px] font-black tracking-wider uppercase select-none flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#0499DB] animate-bounce" /> MIỄN PHÍ DÀNH CHO NGƯỜI MỚI BẮT ĐẦU
              </span>
            </motion.div>

            {/* Core catchy headline */}
            <h1 className="text-4xl sm:text-[52px] md:text-[56px] font-black text-[#F48120] leading-[1.08] tracking-[-0.05em] mb-6">
              Nhận Bộ AI Starter Kit Giúp Bạn Dùng ChatGPT Hiệu Quả Hơn Mỗi Ngày
            </h1>

            {/* Explanatory introduction */}
            <p className="text-gray-800 text-[18px] sm:text-[21px] leading-relaxed font-medium tracking-tight mb-8">
              Bộ tài liệu gồm <span className="text-[#0499DB] font-extrabold">20 Prompt AI thực chiến</span>,{" "}
              <span className="text-[#F48120] font-extrabold">checklist 30 ngày</span> và hướng dẫn viết prompt đúng cách.
              Phù hợp cho công việc, học tập, marketing và sáng tạo nội dung của bạn.
            </p>
          </div>

          {/* Interactive Illustration Area with float animation */}
          <div className="w-full relative rounded-[32px] overflow-hidden bg-gradient-to-br from-[#0499DB]/5 via-[#FEF9F6] to-[#F48120]/5 border border-dashed border-[#0499DB]/15 p-6 sm:p-8 shadow-sm flex flex-col justify-between group min-h-[310px]">
            
            {/* Background elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-gradient-to-tr from-[#0499DB]/10 to-[#F48120]/10 rounded-full blur-2xl opacity-70" />
            
            {/* Content summary cards inside container */}
            <div className="z-10 w-full">
              <span className="text-[11px] font-extrabold text-[#0499DB] tracking-widest uppercase block mb-4">
                Hình Ảnh Trực Quan Bộ Tài Liệu Unlocked
              </span>

              {/* Graphic elements container */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Visual Kit Box 1 */}
                <motion.div
                  whileHover={{ y: -4 }}
                  className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex flex-col gap-2 relative overflow-hidden"
                >
                  <div className="w-9 h-9 rounded-xl bg-amber-50 flex items-center justify-center text-amber-500">
                    <Bot className="w-5 h-5" />
                  </div>
                  <h4 className="text-xs font-black text-gray-800">20 Prompt VIP</h4>
                  <p className="text-[10px] text-gray-500 font-medium leading-tight">
                    Viết kịch bản, sales, viết blog và tóm tắt cực xịn.
                  </p>
                  <div className="absolute -bottom-1 -right-1 opacity-10">
                    <Sparkles className="w-12 h-12 text-[#F48120]" />
                  </div>
                </motion.div>

                {/* Visual Kit Box 2 */}
                <motion.div
                  whileHover={{ y: -4 }}
                  className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex flex-col gap-2 relative overflow-hidden"
                >
                  <div className="w-9 h-9 rounded-xl bg-green-50 flex items-center justify-center text-green-500">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <h4 className="text-xs font-black text-gray-800">Checklist 30 Ngày</h4>
                  <p className="text-[10px] text-gray-500 font-medium leading-tight">
                    Từ cơ bản tới rèn luyện thói quen tự sáng tạo chuyên nghiệp.
                  </p>
                  <div className="absolute -bottom-1 -right-1 opacity-10">
                    <Layers className="w-12 h-12 text-[#F48120]" />
                  </div>
                </motion.div>

                {/* Visual Kit Box 3 */}
                <motion.div
                  whileHover={{ y: -4 }}
                  className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex flex-col gap-2 relative overflow-hidden"
                >
                  <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center text-blue-500">
                    <BookmarkCheck className="w-5 h-5" />
                  </div>
                  <h4 className="text-xs font-black text-gray-800">Phương pháp Vàng</h4>
                  <p className="text-[10px] text-gray-500 font-medium leading-tight">
                    Giải mã quy tắc viết lệnh Role, Task, Context đỉnh nhất.
                  </p>
                  <div className="absolute -bottom-1 -right-1 opacity-10">
                    <Cpu className="w-12 h-12 text-[#0499DB]" />
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Footer label of diagram */}
            <div className="z-10 mt-6 sm:mt-0 flex items-center justify-between border-t border-gray-100 pt-4 text-xs font-medium text-gray-500">
              <span className="flex items-center gap-1">
                <FileCheck2 className="w-4 h-4 text-emerald-500" /> Bản quyền miễn phí vĩnh viễn
              </span>
              <span className="flex items-center gap-1 text-[#F48120] font-bold">
                Cập nhật tháng 6/2026 <Award className="w-4 h-4 text-amber-500 animate-pulse" />
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Dynamic Form / Access Portal */}
        <div className="flex flex-col h-full justify-center">
          <AnimatePresence mode="wait">
            {!user ? (
              <motion.div
                key="register-form"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="h-full"
              >
                <RegistrationForm onSubmitSuccess={handleRegisterSuccess} />
              </motion.div>
            ) : (
              <motion.div
                key="kit-viewer"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="h-full"
              >
                <KitViewer user={user} onLogout={handleLogout} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
