import React, { useState, useMemo } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import CourseCard from "./components/CourseCard";
import CourseDetail from "./components/CourseDetail";
import StudentPortal from "./components/StudentPortal";
import { COURSES, Course } from "./data";
import { Award, BookOpen, GraduationCap, MapPin, Mail, Phone, Shield, Sparkles, Star, Users } from "lucide-react";
import SthcLogo from "./components/SthcLogo";

export default function App() {
  const [activeTab, setActiveTab] = useState<'landing' | 'courses' | 'portal'>('landing');
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'hotel' | 'culinary' | 'fb' | 'tour' | 'barista'>('all');
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [learningCourseId, setLearningCourseId] = useState<string | null>(null);

  // States for career consultation form
  const [consultName, setConsultName] = useState("");
  const [consultPhone, setConsultPhone] = useState("");
  const [consultEmail, setConsultEmail] = useState("");
  const [consultMajor, setConsultMajor] = useState(COURSES[0]?.id || "thuyet-minh-vien-tai-diem");
  const [consultProgram, setConsultProgram] = useState("vocational");
  const [consultNotes, setConsultNotes] = useState("");
  const [isConsultSubmitted, setIsConsultSubmitted] = useState(false);

  // Smooth scroll helper for the 'Đăng ký ngay' button
  const handleRegisterRedirect = () => {
    setActiveTab('landing');
    setSelectedCourseId(null);
    setTimeout(() => {
      const element = document.getElementById("career-consultation-section");
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 100);
  };

  // Filter courses reactively based on search bar & category filters
  const filteredCourses = useMemo(() => {
    return COURSES.filter((course) => {
      const matchesSearch =
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.code.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory = categoryFilter === 'all' || course.category === categoryFilter;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, categoryFilter]);

  // Navigate to course detail page
  const handleViewDetails = (courseId: string) => {
    setSelectedCourseId(courseId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Launch direct learning console
  const handleStartLearning = (courseId: string) => {
    setLearningCourseId(courseId);
    setActiveTab('portal');
    setSelectedCourseId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Quick navigation helpers
  const handleSelectCategoryFromHero = (category: 'all' | 'hotel' | 'culinary' | 'fb' | 'tour' | 'barista') => {
    setCategoryFilter(category);
    setActiveTab('courses');
    setSelectedCourseId(null);
  };

  // Find currently active course detail object
  const activeDetailCourse = useMemo(() => {
    if (!selectedCourseId) return null;
    return COURSES.find(c => c.id === selectedCourseId) || null;
  }, [selectedCourseId]);

  return (
    <div className="min-h-screen bg-[#f9f9f9] text-gray-800 flex flex-col font-sans selection:bg-[#7a5900]/30 selection:text-[#003a5a]">
      
      {/* Premium Header */}
      <Header 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onNavigateToCourse={setSelectedCourseId}
        onRegisterClick={handleRegisterRedirect}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        
        {/* LANDING TAB */}
        {activeTab === 'landing' && !activeDetailCourse && (
          <div className="space-y-16 pb-20 animate-fadeIn">
            
            {/* Interactive Hero banner */}
            <Hero 
              searchQuery={searchQuery} 
              setSearchQuery={setSearchQuery} 
              onSelectCategory={handleSelectCategoryFromHero}
              onStartLearning={() => handleStartLearning(COURSES[0].id)}
            />

            {/* Featured Course Sections */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8" id="courses-section">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="space-y-2">
                  <h2 className="font-sans font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#003a5a]">
                    Chương Trình Đào Tạo Tiêu Biểu
                  </h2>
                  <p className="text-gray-600 text-sm sm:text-base max-w-2xl leading-relaxed">
                    Xét tuyển trực tiếp - Cam kết việc làm 100% tại hệ thống nhà sạn, khu nghỉ dưỡng, du thuyền của tập đoàn Saigontourist Group.
                  </p>
                </div>
                <button
                  id="view-all-courses-btn"
                  onClick={() => {
                    setCategoryFilter('all');
                    setActiveTab('courses');
                  }}
                  className="text-sm sm:text-base font-extrabold text-[#7a5900] hover:text-[#5e4400] flex items-center gap-1.5 transition cursor-pointer"
                >
                  <span>Xem tất cả khóa học</span>
                  <span>➜</span>
                </button>
              </div>

              {/* Grid course list cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {COURSES.slice(0, 6).map((course) => (
                  <CourseCard
                    key={course.id}
                    course={course}
                    onViewDetails={handleViewDetails}
                    onStartLearning={handleStartLearning}
                  />
                ))}
              </div>
            </section>

            {/* Career Consultation Section */}
            <section id="career-consultation-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
              <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-10 shadow-sm">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                  
                  {/* Left Column: Career Pathways roadmap */}
                  <div className="lg:col-span-6 space-y-6">
                    <div className="space-y-2">
                      <span className="text-[#7a5900] text-xs font-bold uppercase tracking-wider font-mono bg-amber-50 px-3 py-1.5 rounded-full border border-amber-200">
                        Định hướng tương lai
                      </span>
                      <h2 className="font-sans font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#003a5a]">
                        Tư Vấn Lộ Trình Nghề Nghiệp
                      </h2>
                      <p className="text-gray-600 text-base leading-relaxed">
                        Đừng chỉ đi tìm một công việc đơn thuần, hãy cùng STHC định vị một sự nghiệp vững vàng. Với sự đồng hành tư vấn của các chuyên gia hàng đầu trong ngành Hospitality, bạn sẽ nhận được lộ trình thăng tiến rõ ràng, phù hợp nhất với năng lực và đam mê của bản thân.
                      </p>
                    </div>

                    {/* Interactive career progression vertical list */}
                    <div className="space-y-6 border-l-2 border-amber-400/40 pl-5 ml-2 relative">
                      
                      {/* Milestone 1 */}
                      <div className="relative space-y-1.5">
                        <div className="absolute -left-[29px] top-1 bg-amber-500 h-4 w-4 rounded-full border-4 border-white shadow-sm"></div>
                        <h4 className="font-extrabold text-base text-gray-900 flex flex-wrap items-center gap-2">
                          <span>Khởi đầu (0 - 1 năm): Thực tập sinh / Nghiệp vụ viên</span>
                          <span className="text-xs bg-amber-100 text-[#7a5900] font-mono font-bold px-2 py-0.5 rounded uppercase">Học nghề</span>
                        </h4>
                        <p className="text-sm text-gray-600 leading-relaxed">
                          Thực hành chiếm 90% thời lượng học tập tại giảng đường mô phỏng tiêu chuẩn khách sạn 5 sao của STHC và bắt đầu cọ xát thực tế tại các đối tác thuộc hệ thống Saigontourist Group.
                        </p>
                      </div>

                      {/* Milestone 2 */}
                      <div className="relative space-y-1.5">
                        <div className="absolute -left-[29px] top-1 bg-indigo-600 h-4 w-4 rounded-full border-4 border-white shadow-sm"></div>
                        <h4 className="font-extrabold text-base text-gray-900 flex flex-wrap items-center gap-2">
                          <span>Bứt phá (2 - 3 năm): Tổ trưởng / Giám sát bộ phận</span>
                          <span className="text-xs bg-indigo-100 text-indigo-700 font-mono font-bold px-2 py-0.5 rounded uppercase">Giám sát</span>
                        </h4>
                        <p className="text-sm text-gray-600 leading-relaxed">
                          Sở hữu chứng chỉ tiêu chuẩn quốc gia & VTOS quốc tế. Bạn đảm nhiệm các vị trí giám sát lễ tân, giám sát buồng phòng, giám sát bar hoặc tổ trưởng bếp phụ trách nhóm.
                        </p>
                      </div>

                      {/* Milestone 3 */}
                      <div className="relative space-y-1.5">
                        <div className="absolute -left-[29px] top-1 bg-emerald-500 h-4 w-4 rounded-full border-4 border-white shadow-sm"></div>
                        <h4 className="font-extrabold text-base text-gray-900 flex flex-wrap items-center gap-2">
                          <span>Thành tựu (4 - 5 năm): Trưởng bộ phận điều hành</span>
                          <span className="text-xs bg-emerald-100 text-emerald-800 font-mono font-bold px-2 py-0.5 rounded uppercase">Quản lý trung cấp</span>
                        </h4>
                        <p className="text-sm text-gray-600 leading-relaxed">
                          Điều phối toàn diện ca làm việc, kiểm soát ngân sách vận hành, quản trị chất lượng dịch vụ và đào tạo nhân lực tại các chuỗi thương hiệu lớn.
                        </p>
                      </div>

                      {/* Milestone 4 */}
                      <div className="relative space-y-1.5">
                        <div className="absolute -left-[29px] top-1 bg-rose-500 h-4 w-4 rounded-full border-4 border-white shadow-sm"></div>
                        <h4 className="font-extrabold text-base text-gray-900 flex flex-wrap items-center gap-2">
                          <span>Đỉnh cao (5+ năm): Giám đốc / Tổng Quản Lý (GM)</span>
                          <span className="text-xs bg-rose-100 text-rose-700 font-mono font-bold px-2 py-0.5 rounded uppercase">Quản trị cấp cao</span>
                        </h4>
                        <p className="text-sm text-gray-600 leading-relaxed">
                          Chịu trách nhiệm về doanh thu, định hướng kinh doanh chiến lược và đại diện pháp lý cho các tập đoàn nghỉ dưỡng hoặc khách sạn cao cấp quốc tế.
                        </p>
                      </div>

                    </div>

                    <div className="bg-[#f0f9ff] border border-blue-100 rounded-2xl p-5 flex gap-3 items-start">
                      <Users className="h-5.5 w-5.5 text-blue-600 shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <h5 className="text-sm font-bold text-blue-950">Bảo chứng đầu ra từ Saigontourist Group</h5>
                        <p className="text-xs sm:text-sm text-blue-800 leading-relaxed">
                          Toàn bộ học viên vượt qua kỳ thi tốt nghiệp được giới thiệu việc làm 100% tại hệ thống nhà hàng, khu du lịch nghỉ dưỡng cao cấp trực thuộc tập đoàn Saigontourist Group.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Premium Consultation Booking Form */}
                  <div className="lg:col-span-6 bg-gradient-to-br from-[#003a5a] to-[#001c2d] text-white p-6 sm:p-8 rounded-3xl shadow-xl relative overflow-hidden border border-[#7a5900]/20">
                    
                    {/* Floating ambient decor circles */}
                    <div className="absolute top-0 right-0 h-40 w-40 bg-amber-500/5 rounded-full blur-2xl pointer-events-none"></div>
                    <div className="absolute bottom-0 left-0 h-40 w-40 bg-rose-500/5 rounded-full blur-2xl pointer-events-none"></div>

                    {!isConsultSubmitted ? (
                      <form 
                        onSubmit={(e) => {
                          e.preventDefault();
                          if (!consultName.trim() || !consultPhone.trim()) {
                            return;
                          }
                          setIsConsultSubmitted(true);
                        }}
                        className="space-y-4 relative z-10"
                      >
                        <div className="space-y-1">
                          <h3 className="font-sans font-extrabold text-lg sm:text-xl text-amber-200">Đăng Ký Tư Vấn Tuyển Sinh</h3>
                          <p className="text-gray-300 text-sm">Vui lòng nhập thông tin của bạn bên dưới. Cố vấn học thuật sẽ gọi lại định hướng lộ trình học tập miễn phí cho bạn.</p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          
                          {/* Full Name */}
                          <div className="space-y-1">
                            <label htmlFor="consult-name" className="text-xs font-bold tracking-wider text-gray-300 uppercase">Họ và tên *</label>
                            <input
                              id="consult-name"
                              type="text"
                              required
                              value={consultName}
                              onChange={(e) => setConsultName(e.target.value)}
                              placeholder="VD: Nguyễn Văn A"
                              className="w-full bg-white/10 border border-white/10 focus:border-amber-400 focus:bg-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-400 focus:outline-none transition"
                            />
                          </div>

                          {/* Phone Number */}
                          <div className="space-y-1">
                            <label htmlFor="consult-phone" className="text-xs font-bold tracking-wider text-gray-300 uppercase">Số điện thoại *</label>
                            <input
                              id="consult-phone"
                              type="tel"
                              required
                              value={consultPhone}
                              onChange={(e) => setConsultPhone(e.target.value)}
                              placeholder="VD: 090xxxxxxx"
                              className="w-full bg-white/10 border border-white/10 focus:border-amber-400 focus:bg-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-400 focus:outline-none transition"
                            />
                          </div>

                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          
                          {/* Email address */}
                          <div className="space-y-1">
                            <label htmlFor="consult-email" className="text-xs font-bold tracking-wider text-gray-300 uppercase">Địa chỉ Email</label>
                            <input
                              id="consult-email"
                              type="email"
                              value={consultEmail}
                              onChange={(e) => setConsultEmail(e.target.value)}
                              placeholder="VD: email@gmail.com"
                              className="w-full bg-white/10 border border-white/10 focus:border-amber-400 focus:bg-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-400 focus:outline-none transition"
                            />
                          </div>

                          {/* Desired major dropdown */}
                          <div className="space-y-1">
                            <label htmlFor="consult-major" className="text-xs font-bold tracking-wider text-gray-300 uppercase">Khóa học quan tâm *</label>
                            <select
                              id="consult-major"
                              value={consultMajor}
                              onChange={(e) => setConsultMajor(e.target.value)}
                              className="w-full bg-[#001c2d] border border-white/10 focus:border-amber-400 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none cursor-pointer"
                            >
                              {COURSES.map((course) => (
                                <option key={course.id} value={course.id}>
                                  {course.code} - {course.title}
                                </option>
                              ))}
                            </select>
                          </div>

                        </div>

                        {/* Extra notes / questions */}
                        <div className="space-y-1">
                          <label htmlFor="consult-notes" className="text-xs font-bold tracking-wider text-gray-300 uppercase">Câu hỏi hoặc yêu cầu hỗ trợ thêm</label>
                          <textarea
                            id="consult-notes"
                            rows={2}
                            value={consultNotes}
                            onChange={(e) => setConsultNotes(e.target.value)}
                            placeholder="Nhập nội dung bạn muốn thắc mắc tại đây..."
                            className="w-full bg-white/10 border border-white/10 focus:border-amber-400 focus:bg-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-400 focus:outline-none transition resize-none"
                          ></textarea>
                        </div>

                        {/* Submit button */}
                        <button
                          type="submit"
                          className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-sans font-extrabold text-sm py-3 px-6 rounded-xl transition duration-300 shadow-md hover:shadow-amber-500/20 transform active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2"
                        >
                          <Sparkles className="h-4 w-4 text-amber-950" />
                          <span>GỬI ĐĂNG KÝ TƯ VẤN MIỄN PHÍ</span>
                        </button>

                        <p className="text-[11px] text-gray-300 text-center leading-relaxed italic">
                          * STHC cam kết bảo mật tuyệt đối 100% dữ liệu đăng ký theo tiêu chuẩn bảo vệ bí mật thông tin học viên của trường.
                        </p>
                      </form>
                    ) : (
                      <div className="py-12 px-4 text-center space-y-6 animate-fadeIn relative z-10">
                        <div className="inline-flex h-16 w-16 bg-emerald-500/20 text-emerald-400 rounded-full items-center justify-center border border-emerald-500/30">
                          <Award className="h-8 w-8 text-emerald-400" />
                        </div>
                        <div className="space-y-2">
                          <h3 className="font-sans font-extrabold text-2xl text-amber-200">Đăng Ký Tư Vấn Thành Công!</h3>
                          <p className="text-gray-200 text-sm max-w-md mx-auto leading-relaxed">
                            Cảm ơn bạn <strong className="text-white">{consultName}</strong> đã gửi thông tin đăng ký tư vấn khóa học <strong className="text-amber-200">{COURSES.find(c => c.id === consultMajor)?.title || consultMajor}</strong> tại STHC. 
                            Hội đồng cố vấn tuyển sinh sẽ liên lạc trực tiếp với bạn qua số điện thoại 
                            <strong className="text-amber-300 mx-1">{consultPhone}</strong> trong vòng 24 giờ tới.
                          </p>
                        </div>
                        <div className="border-t border-white/10 pt-6 max-w-sm mx-auto">
                          <button
                            onClick={() => {
                              setConsultName("");
                              setConsultPhone("");
                              setConsultEmail("");
                              setConsultNotes("");
                              setIsConsultSubmitted(false);
                            }}
                            className="text-xs font-bold text-amber-200 hover:text-white transition cursor-pointer underline underline-offset-4"
                          >
                            Quay lại đăng ký tư vấn khác
                          </button>
                        </div>
                      </div>
                    )}

                  </div>

                </div>
              </div>
            </section>

            {/* VTOS Standard Credentials Section */}
            <section className="bg-gradient-to-r from-[#003a5a] to-[#00283f] text-white py-16">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  
                  <div className="lg:col-span-6 space-y-6">
                    <span className="bg-[#7a5900] text-amber-200 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider font-mono">
                      CHẤT LƯỢNG KHẲNG ĐỊNH
                    </span>
                    <h3 className="font-sans font-extrabold text-3xl sm:text-4xl tracking-tight leading-tight">
                      Giáo Trình Tiêu Chuẩn Nghề Du Lịch Việt Nam (VTOS)
                    </h3>
                    <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                      Toàn bộ nội dung giảng dạy tại STHC Academy đều bám sát và phát triển từ bộ Tiêu chuẩn Kỹ năng nghề Du lịch Việt Nam (VTOS) do các chuyên gia hàng đầu châu Âu và Việt Nam biên soạn. Học viên được trang bị kiến thức chuẩn mực, rèn luyện thái độ phục vụ lịch thiệp và nâng cao phản xạ xử lý tính huống nghiệp vụ thực tế.
                    </p>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex gap-3">
                        <div className="h-10 w-10 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                          <Shield className="h-5 w-5 text-amber-400" />
                        </div>
                        <div>
                          <h4 className="font-bold text-sm">Vững Lý Thuyết</h4>
                          <p className="text-xs text-gray-400">Kiến thức chuyên sâu, chuẩn quy chuẩn quốc tế</p>
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <div className="h-10 w-10 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                          <Sparkles className="h-5 w-5 text-amber-400" />
                        </div>
                        <div>
                          <h4 className="font-bold text-sm font-sans">Thạo Thực Hành</h4>
                          <p className="text-xs text-gray-400">90% thời lượng thực hành bếp, quầy bar, buồng phòng</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-6">
                    <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10 aspect-[16/10] bg-gray-800">
                      <img
                        src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=800"
                        alt="Restaurant training"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                    </div>
                  </div>

                </div>
              </div>
            </section>

            {/* Testimonials block */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="text-center space-y-2">
                <h3 className="font-sans font-extrabold text-2xl sm:text-3xl text-[#003a5a]">Học Viên Nói Gì Về STHC?</h3>
                <p className="text-gray-500 text-sm max-w-xl mx-auto">Những câu chuyện thành công đầy cảm hứng của cựu học sinh Trường Saigontourist.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                
                {/* Testimonial 1 */}
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
                  <div className="flex gap-1 text-amber-400">
                    <Star className="h-4 w-4 fill-amber-400" />
                    <Star className="h-4 w-4 fill-amber-400" />
                    <Star className="h-4 w-4 fill-amber-400" />
                    <Star className="h-4 w-4 fill-amber-400" />
                    <Star className="h-4 w-4 fill-amber-400" />
                  </div>
                  <p className="text-gray-600 text-xs leading-relaxed italic">
                    "Nhờ những tiết học thực hành pha chế vô cùng sinh động tại STHC và sự dìu dắt tận tình của thầy cô, mình đã có thể tự tin làm việc tại quầy Bar của khách sạn Caravelle ngay khi ra trường. Môi trường học ở đây quá đẳng cấp!"
                  </p>
                  <div className="flex items-center gap-3 border-t border-gray-100 pt-4">
                    <span className="h-10 w-10 rounded-full bg-amber-100 text-[#7a5900] font-bold flex items-center justify-center text-sm">TV</span>
                    <div>
                      <h4 className="font-bold text-xs text-gray-800">Trần Quốc Việt</h4>
                      <p className="text-[10px] text-gray-400">Cựu học sinh K32 - Hiện là Trưởng nhóm Pha chế</p>
                    </div>
                  </div>
                </div>

                {/* Testimonial 2 */}
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
                  <div className="flex gap-1 text-amber-400">
                    <Star className="h-4 w-4 fill-amber-400" />
                    <Star className="h-4 w-4 fill-amber-400" />
                    <Star className="h-4 w-4 fill-amber-400" />
                    <Star className="h-4 w-4 fill-amber-400" />
                    <Star className="h-4 w-4 fill-amber-400" />
                  </div>
                  <p className="text-gray-600 text-xs leading-relaxed italic">
                    "Học ngành Lễ tân khách sạn ở STHC mình được rèn luyện tác phong chuẩn chỉnh chuẩn 5 sao từ nụ cười, cách đứng cho tới nghiệp vụ phần mềm Opera quản trị buồng phòng cực kỳ thực tế. Nhà tuyển dụng rất đánh giá cao chứng chỉ của STHC."
                  </p>
                  <div className="flex items-center gap-3 border-t border-gray-100 pt-4">
                    <span className="h-10 w-10 rounded-full bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center text-sm">KL</span>
                    <div>
                      <h4 className="font-bold text-xs text-gray-800">Khánh Linh</h4>
                      <p className="text-[10px] text-gray-400">Cựu học sinh K33 - Giám sát Tiền sảnh Resort 5★</p>
                    </div>
                  </div>
                </div>

                {/* Testimonial 3 */}
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
                  <div className="flex gap-1 text-amber-400">
                    <Star className="h-4 w-4 fill-amber-400" />
                    <Star className="h-4 w-4 fill-amber-400" />
                    <Star className="h-4 w-4 fill-amber-400" />
                    <Star className="h-4 w-4 fill-amber-400" />
                    <Star className="h-4 w-4 fill-amber-400" />
                  </div>
                  <p className="text-gray-600 text-xs leading-relaxed italic">
                    "Thời lượng thực hành chế biến món ăn lên tới 90% giúp mình cải thiện tay nghề dùng dao và nêm nếm gia vị cực nhanh. Mình đã tìm được cơ hội thử thách tại các khách sạn thuộc hệ thống Saigontourist ngay sau kỳ thực tập tốt nghiệp."
                  </p>
                  <div className="flex items-center gap-3 border-t border-gray-100 pt-4">
                    <span className="h-10 w-10 rounded-full bg-rose-100 text-rose-700 font-bold flex items-center justify-center text-sm">MT</span>
                    <div>
                      <h4 className="font-bold text-xs text-gray-800">Minh Tuấn</h4>
                      <p className="text-[10px] text-gray-400">Cựu học sinh K31 - Tổ trưởng bếp nóng Khách sạn Rex</p>
                    </div>
                  </div>
                </div>

              </div>
            </section>

          </div>
        )}

        {/* COURSES EXPLORER TAB */}
        {activeTab === 'courses' && !activeDetailCourse && (
          <div className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 animate-fadeIn">
            
            {/* Filter control Header */}
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
              <div>
                <h1 className="font-sans font-extrabold text-2xl text-[#003a5a]">Khám Phá Các Chương Trình Đào Tạo</h1>
                <p className="text-gray-400 text-xs font-semibold mt-0.5">Lọc khóa học theo nhu cầu học tập và định hướng nghề nghiệp</p>
              </div>

              {/* Category tabs */}
              <div className="flex flex-wrap gap-2 justify-center">
                <button
                  onClick={() => setCategoryFilter('all')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer border ${
                    categoryFilter === 'all'
                      ? "bg-[#003a5a] text-white border-[#003a5a]"
                      : "bg-white text-gray-600 border-gray-200 hover:bg-gray-100"
                  }`}
                >
                  Tất cả ({COURSES.length})
                </button>
                <button
                  onClick={() => setCategoryFilter('hotel')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer border ${
                    categoryFilter === 'hotel'
                      ? "bg-indigo-600 text-white border-indigo-600"
                      : "bg-white text-gray-600 border-gray-200 hover:bg-gray-100"
                  }`}
                >
                  Khách sạn
                </button>
                <button
                  onClick={() => setCategoryFilter('culinary')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer border ${
                    categoryFilter === 'culinary'
                      ? "bg-amber-600 text-white border-amber-600"
                      : "bg-white text-gray-600 border-gray-200 hover:bg-gray-100"
                  }`}
                >
                  Bếp / Nấu ăn
                </button>
                <button
                  onClick={() => setCategoryFilter('fb')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer border ${
                    categoryFilter === 'fb'
                      ? "bg-rose-600 text-white border-rose-600"
                      : "bg-white text-gray-600 border-gray-200 hover:bg-gray-100"
                  }`}
                >
                  Nhà hàng &amp; F&amp;B
                </button>
                <button
                  onClick={() => setCategoryFilter('barista')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer border ${
                    categoryFilter === 'barista'
                      ? "bg-teal-600 text-white border-teal-600"
                      : "bg-white text-gray-600 border-gray-200 hover:bg-gray-100"
                  }`}
                >
                  Pha chế
                </button>
              </div>
            </div>

            {/* Rendered courses list */}
            {filteredCourses.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-gray-100 max-w-md mx-auto space-y-3">
                <span className="material-symbols-outlined text-4xl text-gray-300">search_off</span>
                <p className="font-sans font-bold text-gray-700">Không Tìm Thấy Khóa Học Phù Hợp</p>
                <p className="text-gray-400 text-xs">Vui lòng điều chỉnh lại bộ lọc danh mục hoặc từ khóa tìm kiếm của bạn.</p>
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setCategoryFilter('all');
                  }}
                  className="bg-[#003a5a] hover:bg-slate-800 text-white font-bold text-xs py-2 px-5 rounded-xl cursor-pointer"
                >
                  Thiết lập lại bộ lọc
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredCourses.map((course) => (
                  <CourseCard
                    key={course.id}
                    course={course}
                    onViewDetails={handleViewDetails}
                    onStartLearning={handleStartLearning}
                  />
                ))}
              </div>
            )}

          </div>
        )}

        {/* DETAILED VIEW */}
        {activeDetailCourse && (
          <div className="animate-fadeIn">
            <CourseDetail 
              course={activeDetailCourse}
              onBack={() => setSelectedCourseId(null)}
              onStartLearning={handleStartLearning}
            />
          </div>
        )}

        {/* PORTAL TAB (Learning workspace) */}
        {activeTab === 'portal' && (
          <div className="animate-fadeIn bg-[#f8fafc] min-h-[calc(100vh-80px)] border-t border-gray-100">
            <StudentPortal initialCourseId={learningCourseId} />
          </div>
        )}

      </main>

      {/* Official Footers section */}
      <footer className="bg-[#002133] text-gray-400 border-t-4 border-[#7a5900] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            
            {/* Column 1: School profile */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-1.5 bg-[#001c2d] rounded-xl border border-amber-500/20 shadow-inner">
                  <SthcLogo className="h-10 w-10" showText={false} variant="footer" />
                </div>
                <div>
                  <span className="font-sans font-extrabold text-white text-lg tracking-wider">STHC ONLINE</span>
                  <p className="text-[9px] uppercase tracking-widest text-[#7a5900] font-bold">Saigontourist Hospitality College</p>
                </div>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
                Trường Trung cấp Du lịch &amp; Khách sạn Saigontourist (STHC) là đơn vị đào tạo nghề Hospitality chất lượng hàng đầu Việt Nam trực thuộc Tổng Công ty Du lịch Sài Gòn (Saigontourist Group).
              </p>
              <p className="text-xs text-gray-500 font-mono">
                © {new Date().getFullYear()} STHC Online. Bảo lưu mọi quyền thương hiệu.
              </p>
            </div>

            {/* Column 2: Legal and standards links */}
            <div className="md:col-span-3 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white border-b border-gray-800 pb-2 w-fit">Tiêu Chuẩn Học Tập</h4>
              <ul className="space-y-2 text-xs">
                <li><a href="#" onClick={(e) => e.preventDefault()} className="hover:text-amber-400 transition">Tiêu chuẩn kỹ năng nghề VTOS</a></li>
                <li><a href="#" onClick={(e) => e.preventDefault()} className="hover:text-amber-400 transition">Hệ đào tạo Trung cấp chính quy</a></li>
                <li><a href="#" onClick={(e) => e.preventDefault()} className="hover:text-amber-400 transition">Sơ cấp nghề &amp; Nghiệp vụ nâng cao</a></li>
                <li><a href="#" onClick={(e) => e.preventDefault()} className="hover:text-amber-400 transition">Hợp tác doanh nghiệp &amp; Cung ứng nhân sự</a></li>
              </ul>
            </div>

            {/* Column 3: Contact coordinates */}
            <div className="md:col-span-4 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white border-b border-gray-800 pb-2 w-fit">Liên Hệ Đào Tạo &amp; Xét Tuyển</h4>
              <ul className="space-y-2 text-xs leading-relaxed text-gray-400 font-sans">
                <li className="flex gap-2.5">
                  <MapPin className="h-4 w-4 text-[#7a5900] shrink-0" />
                  <span>Trụ sở: 23/8 Hoàng Việt, Phường 4, Quận Tân Bình, TP. Hồ Chí Minh</span>
                </li>
                <li className="flex gap-2.5">
                  <Mail className="h-4 w-4 text-[#7a5900] shrink-0" />
                  <span>tuyensinh@sthc.edu.vn</span>
                </li>
                <li className="flex gap-2.5">
                  <Phone className="h-4 w-4 text-[#7a5900] shrink-0" />
                  <span>Tổng đài tuyển sinh: (028) 3844 2238</span>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </footer>

    </div>
  );
}
