/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { SAMPLE_PROMPTS, THIRTY_DAY_CHECKLIST, CATEGORIES } from "../data/kitData";
import { AIPrompt, ChecklistItem, UserRegistration } from "../types";
import { motion, AnimatePresence } from "motion/react";
import {
  Sparkles,
  BookOpen,
  CheckSquare,
  Search,
  Copy,
  Check,
  RotateCcw,
  BookOpenCheck,
  ChevronRight,
  Filter,
  Flame,
  ArrowRight
} from "lucide-react";

interface KitViewerProps {
  user: UserRegistration;
  onLogout: () => void;
}

export default function KitViewer({ user, onLogout }: KitViewerProps) {
  // Tabs: "prompts" | "checklist" | "guide"
  const [activeTab, setActiveTab] = useState<"prompts" | "checklist" | "guide">("prompts");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  
  // Prompts state
  const [prompts, setPrompts] = useState<AIPrompt[]>(SAMPLE_PROMPTS);
  const [expandedPromptId, setExpandedPromptId] = useState<string | null>("1");
  const [copiedPromptId, setCopiedPromptId] = useState<string | null>(null);

  // Checklist state loaded from localStorage or default
  const [checklist, setChecklist] = useState<ChecklistItem[]>(() => {
    const saved = localStorage.getItem("ai_kit_checklist");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return THIRTY_DAY_CHECKLIST;
  });

  // Save checklist progress
  useEffect(() => {
    localStorage.setItem("ai_kit_checklist", JSON.stringify(checklist));
  }, [checklist]);

  // Statistics
  const completedCount = checklist.filter((item) => item.completed).length;
  const progressPercent = Math.round((completedCount / checklist.length) * 100);

  // Filtered prompts
  const filteredPrompts = prompts.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.promptTemplate.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === "all" || p.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const handleToggleChecklist = (day: number) => {
    setChecklist((prev) =>
      prev.map((item) =>
        item.day === day ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const handleResetChecklist = () => {
    if (window.confirm("Bạn có chắc chắn muốn đặt lại lộ trình 30 ngày về ban đầu không?")) {
      setChecklist(THIRTY_DAY_CHECKLIST.map((item) => ({ ...item, completed: false })));
    }
  };

  const handleCopyPrompt = (template: string, id: string) => {
    navigator.clipboard.writeText(template);
    setCopiedPromptId(id);
    setTimeout(() => {
      setCopiedPromptId(null);
    }, 2000);
  };

  return (
    <div className="bg-white rounded-[32px] border border-[#F48120]/10 shadow-xl overflow-hidden flex flex-col h-full min-h-[680px]">
      {/* Header bar of unlocked portal */}
      <div className="bg-gradient-to-r from-[#0499DB]/10 via-[#FEF9F6] to-[#F48120]/10 p-5 sm:p-7 border-b border-[#F48120]/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold tracking-widest text-[#F48120] bg-[#F48120]/10 mb-2 uppercase">
            <Sparkles className="w-3.5 h-3.5" /> ĐÃ MỞ KHÓA THÀNH CÔNG
          </span>
          <h3 className="text-xl sm:text-2xl font-black text-gray-800">
            Xin chào, <span className="text-[#0499DB]">{user.name}</span>!
          </h3>
          <p className="text-xs sm:text-sm text-gray-500 font-medium">
            Chúc mừng bạn đã sở hữu bộ tài liệu starter kit. Bắt đầu sử dụng ngay bên dưới nhé.
          </p>
        </div>
        <button
          onClick={onLogout}
          className="text-xs text-gray-400 hover:text-red-500 font-semibold border border-gray-200 hover:border-red-200 rounded-lg px-3 py-1.5 transition-all self-end sm:self-auto"
        >
          Đăng xuất / Tài khoản khác
        </button>
      </div>

      {/* Tabs navigation bar */}
      <div className="grid grid-cols-3 border-b border-gray-100 bg-gray-50/50 select-none">
        <button
          onClick={() => setActiveTab("prompts")}
          className={`py-4 px-2 text-center text-xs sm:text-base font-bold flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2 transition-all border-b-2 ${
            activeTab === "prompts"
              ? "border-[#F48120] text-[#F48120] bg-white shadow-xs"
              : "border-transparent text-gray-500 hover:text-gray-800 hover:bg-gray-50/80"
          }`}
        >
          <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-amber-500" />
          <span>20 AI Prompts</span>
        </button>
        <button
          onClick={() => setActiveTab("checklist")}
          className={`py-4 px-2 text-center text-xs sm:text-base font-bold flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2 transition-all border-b-2 ${
            activeTab === "checklist"
              ? "border-[#F48120] text-[#F48120] bg-white shadow-xs"
              : "border-transparent text-gray-500 hover:text-gray-800 hover:bg-gray-50/80"
          }`}
        >
          <CheckSquare className="w-4 h-4 sm:w-5 sm:h-5 text-green-500" />
          <span>Lộ Trình 30 Ngày</span>
          {completedCount > 0 && (
            <span className="hidden md:inline bg-green-500 text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold">
              {progressPercent}%
            </span>
          )}
        </button>
        <button
          onClick={() => setActiveTab("guide")}
          className={`py-4 px-2 text-center text-xs sm:text-base font-bold flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2 transition-all border-b-2 ${
            activeTab === "guide"
              ? "border-[#F48120] text-[#F48120] bg-white shadow-xs"
              : "border-transparent text-gray-500 hover:text-gray-800 hover:bg-gray-50/80"
          }`}
        >
          <BookOpen className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500" />
          <span>Cẩm Nang Viết AI</span>
        </button>
      </div>

      {/* Tab content area */}
      <div className="p-4 sm:p-6 flex-1 overflow-y-auto max-h-[620px] scrollbar-thin">
        <AnimatePresence mode="wait">
          {/* TAB 1: PROMPTS */}
          {activeTab === "prompts" && (
            <motion.div
              key="prompts-tab"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col h-full gap-5"
            >
              {/* Search & Category filter */}
              <div className="flex flex-col md:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Tìm kiếm mẫu prompt cần dùng..."
                    className="w-full h-11 pl-11 pr-4 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium focus:bg-white focus:outline-none focus:border-[#0499DB]"
                  />
                </div>
                
                <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
                  <div className="flex items-center text-xs font-bold text-gray-400 uppercase tracking-widest gap-1 mr-1 shrink-0">
                    <Filter className="w-3.5 h-3.5" /> Lọc
                  </div>
                  <button
                    onClick={() => setSelectedCategory("all")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                      selectedCategory === "all"
                        ? "bg-[#0499DB] text-white"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    Tất cả
                  </button>
                  {Object.values(CATEGORIES).map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                        selectedCategory === cat
                          ? "bg-[#0499DB] text-white"
                          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* List of prompts */}
              {filteredPrompts.length > 0 ? (
                <div className="flex flex-col gap-3">
                  {filteredPrompts.map((p, idx) => {
                    const isExpanded = expandedPromptId === p.id;
                    return (
                      <div
                        key={p.id}
                        className={`border rounded-2xl transition-all overflow-hidden ${
                          isExpanded
                            ? "border-[#F48120] shadow-md shadow-[#F48120]/5 bg-[#FEF9F6]/10"
                            : "border-gray-150 hover:border-[#0499DB]/40 hover:bg-gray-50/30"
                        }`}
                      >
                        {/* Prompt summary bar */}
                        <div
                          onClick={() => setExpandedPromptId(isExpanded ? null : p.id)}
                          className="p-4 flex justify-between items-start sm:items-center gap-3 cursor-pointer select-none"
                        >
                          <div className="flex-1">
                            <div className="flex flex-wrap items-center gap-2 mb-1.5">
                              <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-md uppercase tracking-wider bg-amber-50 text-amber-600 border border-amber-100">
                                #{idx + 1}
                              </span>
                              <span className="text-[10px] font-black px-2 py-0.5 rounded-md uppercase tracking-wider bg-[#0499DB]/10 text-[#0499DB]">
                                {p.category}
                              </span>
                            </div>
                            <h4 className="text-base font-extrabold text-gray-800 leading-tight">
                              {p.title}
                            </h4>
                            <p className="text-xs text-gray-500 font-medium mt-1 leading-snug">
                              {p.description}
                            </p>
                          </div>
                          <span className="text-gray-400 hover:text-gray-700 shrink-0 self-center">
                            <ChevronRight
                              className={`w-5 h-5 transition-transform duration-250 ${
                                isExpanded ? "rotate-90 text-[#F48120]" : ""
                              }`}
                            />
                          </span>
                        </div>

                        {/* Prompt details panel */}
                        <AnimatePresence initial={false}>
                          {isExpanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25 }}
                            >
                              <div className="px-4 pb-5 border-t border-gray-100 bg-gray-50/40 flex flex-col gap-4">
                                {/* Prompt Template block */}
                                <div className="mt-4">
                                  <div className="flex justify-between items-center mb-2">
                                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                                      Nội dung câu lệnh (Prompt Template):
                                    </span>
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        handleCopyPrompt(p.promptTemplate, p.id);
                                      }}
                                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F48120] hover:text-[#0499DB] bg-yellow-50 hover:bg-blue-50 border border-yellow-200 hover:border-blue-200 px-3 py-1 rounded-lg transition-all"
                                    >
                                      {copiedPromptId === p.id ? (
                                        <>
                                          <Check className="w-3.5 h-3.5 text-green-500" />
                                          <span className="text-green-600">Đã sao chép!</span>
                                        </>
                                      ) : (
                                        <>
                                          <Copy className="w-3.5 h-3.5" />
                                          <span>Copy Prompt</span>
                                        </>
                                      )}
                                    </button>
                                  </div>
                                  
                                  <div className="relative rounded-xl border border-gray-200 bg-white p-4 font-mono text-sm text-gray-700 whitespace-pre-wrap leading-relaxed select-text shadow-sm">
                                    {p.promptTemplate}
                                  </div>
                                </div>

                                {/* Guidance / Suggestions */}
                                {p.exampleInput && (
                                  <div className="border border-[#0499DB]/10 bg-[#0499DB]/5 rounded-xl p-3 text-xs text-gray-700 leading-relaxed">
                                    <strong className="text-[#0499DB] block mb-1">💡 Ví dụ thực tế để áp dụng thử:</strong>
                                    Thay thế cụm từ khóa trong ngoặc vuông bằng: <code className="bg-white/80 border border-[#0499DB]/15 px-1.5 py-0.5 rounded font-mono font-bold">"{p.exampleInput}"</code>, sau đó dán vào ChatGPT hoặc bất kỳ chatbot AI lớn khác để tận hưởng kết quả bất ngờ!
                                  </div>
                                )}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="py-12 text-center text-gray-400">
                  <p className="text-sm font-semibold">Không tìm thấy mẫu prompt nào phù hợp.</p>
                  <button
                    onClick={() => {
                        setSearchQuery("");
                        setSelectedCategory("all");
                    }}
                    className="text-xs text-[#0499DB] font-bold mt-2 underline"
                  >
                    Xóa bộ lọc tìm kiếm
                  </button>
                </div>
              )}
            </motion.div>
          )}

          {/* TAB 2: CHECKLIST 30 DAYS */}
          {activeTab === "checklist" && (
            <motion.div
              key="checklist-tab"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col gap-6"
            >
              {/* Progress Summary dashboard card */}
              <div className="bg-gradient-to-br from-green-50/40 via-[#FEF9F6] to-amber-50/40 border border-green-100 rounded-2xl p-5 flex flex-col md:flex-row justify-between items-center gap-5">
                <div className="flex-1 w-full">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-bold text-gray-600">Tiến độ thực hành 30 ngày:</span>
                    <span className="text-lg font-black text-green-600">
                      {completedCount} / {checklist.length} Ngày ({progressPercent}%)
                    </span>
                  </div>
                  
                  {/* Progress bar container */}
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden shadow-inner">
                    <motion.div
                      className="bg-gradient-to-r from-green-500 to-emerald-500 h-full rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${progressPercent}%` }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                    />
                  </div>
                  <p className="text-xs text-gray-500 font-medium mt-2 leading-relaxed">
                    Mỗi ngày hãy thực hiện 1 nhiệm vụ nhỏ để rèn luyện thói quen viết Prompt đỉnh cao.
                  </p>
                </div>

                <div className="flex flex-row md:flex-col gap-2 shrink-0 w-full md:w-auto justify-end">
                  <button
                    onClick={handleResetChecklist}
                    className="flex-1 md:flex-none inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-gray-500 hover:text-red-500 bg-white border border-gray-200 hover:border-red-100 transition-all shadow-sm"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Đặt lại lộ trình
                  </button>
                </div>
              </div>

              {/* List of 30 days tasks */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[440px] overflow-y-auto pr-1">
                {checklist.map((item) => (
                  <div
                    key={item.day}
                    onClick={() => handleToggleChecklist(item.day)}
                    className={`p-4 rounded-xl border-2 transition-all cursor-pointer flex gap-3 select-none ${
                      item.completed
                        ? "bg-green-50/30 border-green-500/30"
                        : "bg-white border-gray-100 hover:border-gray-200"
                    }`}
                  >
                    {/* Check indicator circle */}
                    <div className="shrink-0 pt-0.5">
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center transition-all border-2 ${
                          item.completed
                            ? "bg-green-500 border-green-500 text-white"
                            : "border-gray-300 bg-white group-hover:border-gray-400"
                        }`}
                      >
                        {item.completed && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded uppercase tracking-wider bg-emerald-50 text-emerald-700">
                          NGÀY {item.day}
                        </span>
                        {item.day === 1 && !item.completed && (
                          <span className="animate-pulse bg-red-400 text-white text-[9px] px-1 rounded font-bold uppercase">HOT</span>
                        )}
                      </div>
                      <h5 className={`text-sm font-extrabold ${item.completed ? "text-gray-500 line-through" : "text-gray-800"}`}>
                        {item.title}
                      </h5>
                      <p className={`text-xs mt-1 leading-snug ${item.completed ? "text-gray-400" : "text-gray-500"}`}>
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* TAB 3: GUIDE */}
          {activeTab === "guide" && (
            <motion.div
              key="guide-tab"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col gap-6 text-gray-700"
            >
              {/* Introducing concept with beautiful graphic wrapper */}
              <div className="bg-[#FEF9F6] border border-[#F48120]/10 rounded-2xl p-5">
                <div className="flex items-center gap-2 text-lg font-black text-[#F48120] mb-3">
                  <BookOpenCheck className="w-6 h-6 text-[#F48120]" />
                  <h4>CÔNG THỨC VIẾT PROMPT "VÀNG"</h4>
                </div>
                
                <p className="text-sm font-medium text-gray-600 leading-relaxed mb-4">
                  Để AI hiểu và tạo kết quả chất lượng cao nhất, tránh xa việc đưa câu lệnh một câu sơ sài. Hãy áp dựng <strong>Công Thức 4 Yếu Tố (RTFC Framework)</strong> dưới đây:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded-xl border border-gray-150 shadow-xs">
                    <span className="inline-block text-[11px] font-black tracking-widest text-[#0499DB] uppercase mb-1">
                      1. ROLE (BÀI BẢN VAI TRÒ)
                    </span>
                    <p className="text-xs text-gray-500 leading-normal">
                      Chỉ định cho AI một chuyên gia có kinh nghiệm cụ thể.
                      <br />
                      <span className="italic font-bold text-gray-400">Ví dụ: "Hãy đóng vai một chuyên gia chạy ads với ngân sách triệu đô..."</span>
                    </p>
                  </div>

                  <div className="bg-white p-4 rounded-xl border border-gray-150 shadow-xs">
                    <span className="inline-block text-[11px] font-black tracking-widest text-emerald-600 uppercase mb-1">
                      2. TASK (NHIỆM VỤ RÕ BẢN)
                    </span>
                    <p className="text-xs text-gray-500 leading-normal">
                      Mô tả chính xác công việc cụ thể bạn muốn AI hoàn thiện.
                      <br />
                      <span className="italic font-bold text-gray-400">Ví dụ: "Hãy viết 10 tiêu đề click-rate cao từ cuốn sách sau..."</span>
                    </p>
                  </div>

                  <div className="bg-white p-4 rounded-xl border border-gray-150 shadow-xs">
                    <span className="inline-block text-[11px] font-black tracking-widest text-amber-600 uppercase mb-1">
                      3. CONTEXT (BỐI CẢNH/NGUỒN)
                    </span>
                    <p className="text-xs text-gray-500 leading-normal">
                      Cung cấp tệp dữ liệu, insight khách hàng hoặc hạn chế xung quanh.
                      <br />
                      <span className="italic font-bold text-gray-400">Ví dụ: "Khách hàng mục tiêu là mẹ bỉm sữa, kinh phí đầu tư thấp..."</span>
                    </p>
                  </div>

                  <div className="bg-white p-4 rounded-xl border border-gray-150 shadow-xs">
                    <span className="inline-block text-[11px] font-black tracking-widest text-purple-600 uppercase mb-1">
                      4. FORMAT (ĐỊNH DẠNG ĐẦU RA)
                    </span>
                    <p className="text-xs text-gray-500 leading-normal">
                      Văn phong viết dài hay ngắn, trình bày dạng bảng hay danh sách emoji.
                      <br />
                      <span className="italic font-bold text-gray-400">Ví dụ: "Đầu ra dạng bảng Markdown có 3 cột: STT, Tiêu đề, Giải thích..."</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Tips for prompting like a pro */}
              <div className="flex flex-col gap-3">
                <h5 className="text-sm font-black text-gray-800 uppercase tracking-wider flex items-center gap-1.5">
                  <Flame className="w-4 h-4 text-orange-500" />
                  3 Nguyên tắc đắt giá khi gõ với ChatGPT:
                </h5>

                <ul className="space-y-3 pl-1 text-sm text-gray-600 font-medium">
                  <li className="flex gap-2 items-start">
                    <span className="text-[#F48120] font-bold">●</span>
                    <span>
                      <strong>Cung cấp ví dụ (Few-Shot Prompting)</strong>: Dán 1-2 bài văn phong mà bạn viết tốt và bảo AI: "Hãy học cách dùng từ của đoạn này để viết nội dung mới". Đây là cách nhanh nhất để biến AI thành bản sao viết hộ bạn.
                    </span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <span className="text-[#F48120] font-bold">●</span>
                    <span>
                      <strong>Đối thoại liên tục tinh chỉnh</strong>: Tránh bực tức tắt đoạn chat khi AI trả lời chưa đúng. Hãy bảo nó: "Hãy viết ngắn đi 50%", "Thay đổi giọng điệu vui vẻ hơn", hoặc "Chỉnh sửa phân đoạn 2". AI sẽ hoàn tất tuyệt vời sau 2-3 lượt giao tiếp.
                    </span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <span className="text-[#F48120] font-bold">●</span>
                    <span>
                      <strong>Sử dụng tiếng Việt đúng ngữ pháp</strong>: ChatGPT được huấn luyện rất tốt. Khi viết trôi chảy có hệ thống đấu câu rõ ràng, AI sẽ trích xuất kết quả có chất lượng cao và mạch lạc vượt bậc.
                    </span>
                  </li>
                </ul>
              </div>

              {/* Action Button */}
              <button
                onClick={() => setActiveTab("prompts")}
                className="inline-flex self-start items-center gap-1.5 text-xs font-black text-white bg-[#0499DB] hover:bg-[#F48120] px-4.5 py-3 rounded-full transition-all tracking-wider shadow-md"
              >
                MỞ TRÌNH CÂU LỆNH PROMPTS XEM NGAY <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
