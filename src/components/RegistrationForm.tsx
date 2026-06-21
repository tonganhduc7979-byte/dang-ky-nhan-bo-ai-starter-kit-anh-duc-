/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { UserRegistration } from "../types";
import { motion } from "motion/react";
import { User, Mail, Phone, AlertCircle, CheckCircle } from "lucide-react";

interface RegistrationFormProps {
  onSubmitSuccess: (data: UserRegistration) => void;
}

export default function RegistrationForm({ onSubmitSuccess }: RegistrationFormProps) {
  const [formData, setFormData] = useState<UserRegistration>({
    name: "",
    email: "",
    phone: "",
  });

  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    phone?: string;
  }>({});

  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = (): boolean => {
    const newErrors: typeof errors = {};
    
    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = "Vui lòng nhập họ và tên của bạn";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Họ và tên phải dài ít nhất 2 ký tự";
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "Vui lòng nhập địa chỉ email";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Địa chỉ email không đúng định dạng";
    }

    // Phone validation
    const phoneRegex = /^(0|84)[3|5|7|8|9][0-9]{8}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = "Vui lòng nhập số điện thoại";
    } else if (!phoneRegex.test(formData.phone.replace(/[\s.-]/g, ""))) {
      newErrors.phone = "Số điện thoại không hợp lệ (ví dụ: 0912345678)";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for this field
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    
    // Simulate a high-fidelity server-side registration delay
    setTimeout(() => {
      setIsSubmitting(false);
      onSubmitSuccess(formData);
    }, 1200);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="bg-[#FEF9F6] rounded-[36px] p-6 sm:p-10 border-2 border-[#F48120]/18 flex flex-col justify-center h-full relative overflow-hidden"
    >
      {/* Decorative Warm Slices */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-radial from-[#F48120]/5 to-transparent rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-radial from-[#0499DB]/5 to-transparent rounded-full pointer-events-none" />

      <div className="relative z-10">
        <h2 className="text-[#0499DB] text-3xl sm:text-[36px] font-black leading-tight tracking-tight mb-3">
          Tải miễn phí ngay
        </h2>
        
        <p className="text-gray-700 text-base sm:text-lg font-medium mb-8">
          Nhập thông tin bên dưới để nhận bộ tài liệu và kích hoạt công cụ prompt thực chiến.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* HỌ VÀ TÊN */}
          <div className="flex flex-col gap-1.5 relative">
            <label className="text-xs font-semibold text-gray-500 ml-2 uppercase tracking-wider">Họ và tên</label>
            <div className="relative">
              <input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                type="text"
                placeholder="Họ và tên của bạn"
                disabled={isSubmitting}
                className={`w-full h-14 sm:h-16 rounded-[18px] border-2 bg-white px-5 pl-12 text-gray-800 font-semibold text-[16px] sm:text-[17px] outline-none transition-all duration-200 ${
                  errors.name
                    ? "border-red-500 focus:border-red-600"
                    : "border-[#0499DB]/18 focus:border-[#0499DB] focus:shadow-md focus:shadow-[#0499DB]/5"
                }`}
              />
              <User className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${errors.name ? "text-red-400" : "text-[#0499DB]/50"}`} />
            </div>
            {errors.name && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-red-500 text-xs font-medium flex items-center gap-1 mt-0.5 ml-2"
              >
                <AlertCircle className="w-3.5 h-3.5" />
                {errors.name}
              </motion.span>
            )}
          </div>

          {/* EMAIL */}
          <div className="flex flex-col gap-1.5 relative">
            <label className="text-xs font-semibold text-gray-500 ml-2 uppercase tracking-wider">Email</label>
            <div className="relative">
              <input
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                type="email"
                placeholder="Email của bạn"
                disabled={isSubmitting}
                className={`w-full h-14 sm:h-16 rounded-[18px] border-2 bg-white px-5 pl-12 text-gray-800 font-semibold text-[16px] sm:text-[17px] outline-none transition-all duration-200 ${
                  errors.email
                    ? "border-red-500 focus:border-red-600"
                    : "border-[#0499DB]/18 focus:border-[#0499DB] focus:shadow-md focus:shadow-[#0499DB]/5"
                }`}
              />
              <Mail className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${errors.email ? "text-red-400" : "text-[#0499DB]/50"}`} />
            </div>
            {errors.email && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-red-500 text-xs font-medium flex items-center gap-1 mt-0.5 ml-2"
              >
                <AlertCircle className="w-3.5 h-3.5" />
                {errors.email}
              </motion.span>
            )}
          </div>

          {/* SỐ ĐIỆN THOẠI */}
          <div className="flex flex-col gap-1.5 relative">
            <label className="text-xs font-semibold text-gray-500 ml-2 uppercase tracking-wider">Số điện thoại</label>
            <div className="relative">
              <input
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                type="tel"
                placeholder="Số điện thoại di động"
                disabled={isSubmitting}
                className={`w-full h-14 sm:h-16 rounded-[18px] border-2 bg-white px-5 pl-12 text-gray-800 font-semibold text-[16px] sm:text-[17px] outline-none transition-all duration-200 ${
                  errors.phone
                    ? "border-red-500 focus:border-red-600"
                    : "border-[#0499DB]/18 focus:border-[#0499DB] focus:shadow-md focus:shadow-[#0499DB]/5"
                }`}
              />
              <Phone className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${errors.phone ? "text-red-400" : "text-[#0499DB]/50"}`} />
            </div>
            {errors.phone && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-red-500 text-xs font-medium flex items-center gap-1 mt-0.5 ml-2"
              >
                <AlertCircle className="w-3.5 h-3.5" />
                {errors.phone}
              </motion.span>
            )}
          </div>

          {/* SUBMIT BUTTON */}
          <button
            id="register-submit-btn"
            type="submit"
            disabled={isSubmitting}
            className="w-full h-16 mt-4 border-none rounded-full bg-[#F48120] text-[#FEF9F6] text-lg sm:text-[19px] font-black cursor-pointer shadow-lg shadow-[#F48120]/32 transition-all duration-200 select-none flex items-center justify-center gap-2 hover:bg-[#0499DB] hover:shadow-lg hover:shadow-[#0499DB]/32 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-85 disabled:cursor-wait disabled:hover:bg-[#F48120] disabled:hover:translate-y-0"
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                ĐANG KÝ NHẬN QUÀ...
              </span>
            ) : (
              "NHẬN BỘ QUÀ TẶNG"
            )}
          </button>
        </form>

        <span className="block mt-6 text-gray-500 text-xs sm:text-[14px] leading-relaxed font-medium">
          Thông tin của bạn được bảo mật tuyệt đối và chỉ dùng để gửi tài liệu và hướng dẫn đi kèm.
        </span>
      </div>
    </motion.div>
  );
}
