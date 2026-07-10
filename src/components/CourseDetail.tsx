import React, { useState } from "react";
import { Course } from "../data";
import { ArrowLeft, Clock, GraduationCap, Award, BookOpen, User, Phone, Mail, FileText, CheckCircle2, Calendar, Sparkles } from "lucide-react";

interface CourseDetailProps {
  course: Course;
  onBack: () => void;
  onStartLearning: (courseId: string) => void;
}

export default function CourseDetail({ course, onBack, onStartLearning }: CourseDetailProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    shift: "Sáng",
    notes: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone) {
      alert("Vui lòng điền họ tên và số điện thoại liên hệ.");
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <div className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Back Link */}
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-gray-600 hover:text-[#003a5a] font-semibold text-sm mb-6 transition cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Quay lại danh sách khóa học</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Syllabus and course specification */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Main Course Header */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="bg-[#7a5900]/10 text-[#7a5900] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                {course.categoryLabel}
              </span>
              <span className="bg-rose-50 text-rose-600 border border-rose-100 px-3 py-1 rounded-full text-xs font-semibold">
                Chuẩn đào tạo VTOS
              </span>
            </div>

            <h1 className="font-sans font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#003a5a]">
              {course.title}
            </h1>

            <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
              {course.description}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-gray-100">
              <div>
                <p className="text-[11px] sm:text-xs text-gray-500 font-bold uppercase tracking-wider">Mã chương trình</p>
                <p className="text-sm sm:text-base font-extrabold text-gray-800">{course.code}</p>
              </div>
              <div>
                <p className="text-[11px] sm:text-xs text-gray-500 font-bold uppercase tracking-wider">Thời gian đào tạo</p>
                <p className="text-sm sm:text-base font-extrabold text-gray-800">{course.duration}</p>
              </div>
              <div>
                <p className="text-[11px] sm:text-xs text-gray-500 font-bold uppercase tracking-wider">Trình độ chứng chỉ</p>
                <p className="text-sm sm:text-base font-extrabold text-gray-800">{course.level}</p>
              </div>
            </div>
          </div>

          {/* Interactive Learning Video Demo */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-3">
              <div className="space-y-1">
                <span className="bg-rose-50 text-rose-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  Trải nghiệm trực quan
                </span>
                <h2 className="font-sans font-extrabold text-xl sm:text-2xl text-[#003a5a] flex items-center gap-2">
                  <span>Học Thử Tương Tác (Video Demo)</span>
                </h2>
              </div>
              <span className="text-xs font-semibold text-gray-400">Độ phân giải HD</span>
            </div>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              Dưới đây là bài học thực hành mẫu được số hóa trực quan từ giáo trình đào tạo chuẩn VTOS tại STHC. Hãy xem để trải nghiệm chất lượng học trực tuyến vượt trội của chúng tôi.
            </p>
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden shadow-md border border-gray-100 bg-black">
              {course.demoVideo ? (
                <iframe
                  className="absolute top-0 left-0 w-full h-full"
                  src={course.demoVideo}
                  title={`Video học thử: ${course.title}`}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                ></iframe>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-gray-400 text-xs font-semibold">
                  Video học thử đang được cập nhật...
                </div>
              )}
            </div>
          </div>

          {/* Curriculum / Syllabus Modules */}
          <div className="space-y-4">
            <h2 className="font-sans font-extrabold text-xl text-[#003a5a] flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-[#7a5900]" />
              <span>Khung Chương Trình Đào Tạo Chi Tiết</span>
            </h2>

            <div className="space-y-4">
              {course.modules.map((mod, index) => (
                <div key={mod.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:border-amber-300/60 transition duration-300">
                  <div className="bg-gradient-to-r from-[#003a5a]/5 to-transparent p-5 border-b border-gray-100 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-xs font-bold text-[#7a5900] uppercase tracking-wider font-mono">Module {index + 1}</span>
                      <h3 className="font-sans font-extrabold text-base text-[#003a5a]">{mod.title}</h3>
                    </div>
                    <span className="text-xs font-mono font-bold bg-white text-gray-600 px-3 py-1 rounded-lg border border-gray-200">
                      {mod.duration}
                    </span>
                  </div>

                  <div className="p-5 space-y-4">
                    <p className="text-gray-600 text-sm leading-relaxed">{mod.description}</p>
                    
                    {/* Lessons list */}
                    <div className="space-y-2">
                      <p className="text-sm font-bold text-gray-800 uppercase tracking-wider">Các bài thực hành trọng tâm:</p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {mod.lessons.map((lesson, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                            <span className="h-1.5 w-1.5 rounded-full bg-rose-500 mt-1.5 shrink-0"></span>
                            <span>{lesson}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills and Careers Gained */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
              <h3 className="font-sans font-extrabold text-sm uppercase tracking-wider text-[#003a5a] flex items-center gap-2">
                <Award className="h-5 w-5 text-[#7a5900]" />
                <span>Năng Lực Đạt Được</span>
              </h3>
              <ul className="space-y-2">
                {course.skillsGained.map((skill, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-gray-700 leading-relaxed">
                    <span className="text-emerald-500 font-bold shrink-0">✓</span>
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
              <h3 className="font-sans font-extrabold text-sm uppercase tracking-wider text-[#003a5a] flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-rose-500" />
                <span>Cơ Hội Nghề Nghiệp</span>
              </h3>
              <ul className="space-y-2">
                {course.careerOpportunities.map((career, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-gray-700 leading-relaxed">
                    <span className="text-[#7a5900] font-bold shrink-0">▸</span>
                    <span>{career}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>

        {/* Right Column: Registration and direct actions */}
        <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
          
          {/* Quick CTA to Learn Immediately */}
          <div className="bg-gradient-to-br from-[#003a5a] to-[#00253b] text-white p-6 rounded-3xl shadow-lg border border-[#7a5900]/20 space-y-4">
            <div className="flex items-center gap-2 bg-[#7a5900] text-[#fffbeb] px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider w-fit">
              <Sparkles className="h-3 w-3 animate-pulse" />
              <span>Dành cho học viên</span>
            </div>
            <h3 className="font-sans font-extrabold text-lg leading-snug">Học thử ngay trên cổng E-Learning</h3>
            <p className="text-gray-300 text-xs leading-relaxed">
              Trải nghiệm bài học thực hành tương tác, làm thử bộ câu hỏi trắc nghiệm và nhận trợ giúp từ **Trợ lý AI Coach** (Gemini) ngay lập tức.
            </p>
            <button
              id="cta-study-now"
              onClick={() => onStartLearning(course.id)}
              className="w-full bg-[#E11D48] hover:bg-rose-700 text-white font-bold text-xs py-3 rounded-xl transition shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Vào Học Thử Toàn Diện</span>
              <span>⚡</span>
            </button>
          </div>

          {/* Registration Form */}
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-md space-y-4">
            <h3 className="font-sans font-extrabold text-base text-[#003a5a] border-b border-gray-100 pb-3 flex items-center gap-2">
              <Calendar className="h-5 w-5 text-[#7a5900]" />
              <span>Đăng Ký Tư Vấn &amp; Xét Tuyển</span>
            </h3>

            {submitted ? (
              <div className="py-6 text-center space-y-3 animate-fadeIn">
                <div className="h-12 w-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h4 className="font-sans font-extrabold text-sm text-gray-800">Đăng Ký Thành Công!</h4>
                <p className="text-gray-500 text-xs leading-relaxed">
                  Cảm ơn bạn đã quan tâm. Ban tuyển sinh của <strong>Trường Trung cấp Saigontourist (STHC)</strong> sẽ sớm liên hệ với bạn trong vòng 24 giờ qua số điện thoại để tư vấn lộ trình và học phí cụ thể.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-xs font-bold text-[#003a5a] hover:underline pt-2 block mx-auto cursor-pointer"
                >
                  Gửi yêu cầu khác
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                
                {/* Full name */}
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Họ và tên *</label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      name="fullName"
                      required
                      placeholder="Nguyễn Văn A"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className="w-full text-xs bg-gray-50 border border-gray-200/80 rounded-xl py-2.5 pl-10 pr-4 outline-none focus:border-[#7a5900] focus:bg-white text-gray-800"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Số điện thoại *</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="0901234567"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full text-xs bg-gray-50 border border-gray-200/80 rounded-xl py-2.5 pl-10 pr-4 outline-none focus:border-[#7a5900] focus:bg-white text-gray-800"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Địa chỉ Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <input
                      type="email"
                      name="email"
                      placeholder="nguyenvana@gmail.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full text-xs bg-gray-50 border border-gray-200/80 rounded-xl py-2.5 pl-10 pr-4 outline-none focus:border-[#7a5900] focus:bg-white text-gray-800"
                    />
                  </div>
                </div>

                {/* Preferred shift */}
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Ca học mong muốn</label>
                  <select
                    name="shift"
                    value={formData.shift}
                    onChange={handleInputChange}
                    className="w-full text-xs bg-gray-50 border border-gray-200/80 rounded-xl py-2.5 px-3 outline-none focus:border-[#7a5900] focus:bg-white text-gray-800"
                  >
                    <option value="Sáng">Ca Sáng (07:30 - 11:30)</option>
                    <option value="Chiều">Ca Chiều (13:00 - 17:00)</option>
                    <option value="Tối">Ca Tối (18:00 - 21:00)</option>
                  </select>
                </div>

                {/* Message notes */}
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Ghi chú thêm</label>
                  <textarea
                    name="notes"
                    rows={2}
                    placeholder="Em muốn học thử khóa pha chế hoặc đăng ký nhập học sớm..."
                    value={formData.notes}
                    onChange={handleInputChange}
                    className="w-full text-xs bg-gray-50 border border-gray-200/80 rounded-xl py-2.5 px-3 outline-none focus:border-[#7a5900] focus:bg-white text-gray-800 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#003a5a] hover:bg-slate-800 text-white font-bold text-xs py-3 rounded-xl transition shadow-md flex items-center justify-center gap-2 cursor-pointer mt-2 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Đang xử lý...</span>
                  ) : (
                    <>
                      <span>Gửi thông tin đăng ký</span>
                      <span>✓</span>
                    </>
                  )}
                </button>

              </form>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
