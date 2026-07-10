import React from "react";
import { Search, Sparkles, BookOpen, Utensils, Hotel, Compass, Award } from "lucide-react";
import heroBanner from "../assets/images/regenerated_image_1783648520727.png";

interface HeroProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onSelectCategory: (category: 'all' | 'hotel' | 'culinary' | 'fb' | 'tour' | 'barista') => void;
  onStartLearning: () => void;
}

export default function Hero({ searchQuery, setSearchQuery, onSelectCategory, onStartLearning }: HeroProps) {
  const categories = [
    { id: 'hotel', label: 'Quản trị Khách sạn', icon: Hotel, color: 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border-indigo-200' },
    { id: 'culinary', label: 'Bếp / Nấu ăn', icon: Utensils, color: 'bg-amber-50 text-amber-700 hover:bg-amber-100 border-amber-200' },
    { id: 'fb', label: 'Dịch vụ F&B', icon: BookOpen, color: 'bg-rose-50 text-rose-700 hover:bg-rose-100 border-rose-200' },
    { id: 'barista', label: 'Pha chế / Barista', icon: Sparkles, color: 'bg-teal-50 text-teal-700 hover:bg-teal-100 border-teal-200' },
    { id: 'tour', label: 'Hướng dẫn Du lịch', icon: Compass, color: 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border-emerald-200' },
  ] as const;

  return (
    <div className="relative bg-gradient-to-b from-[#003a5a]/10 to-transparent pt-12 pb-16 overflow-hidden">
      
      {/* Decorative backdrop graphics */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#7a5900]/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#003a5a]/5 rounded-full blur-2xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero text information */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#7a5900]/10 text-[#7a5900] rounded-full text-xs font-semibold tracking-wide border border-[#7a5900]/20 animate-pulse">
              <Sparkles className="h-4 w-4" />
              <span>Tiêu Chuẩn Đào Tạo Saigontourist Group</span>
            </div>

            <h1 className="font-sans font-extrabold text-4xl sm:text-5xl lg:text-6xl text-[#003a5a] tracking-tight leading-tight">
              Khởi Đầu Sự Nghiệp <br />
              <span className="bg-gradient-to-r from-[#003a5a] via-[#7a5900] to-rose-600 bg-clip-text text-transparent">
                Hiếu Khách Đỉnh Cao
              </span>
            </h1>

            <p className="text-gray-600 text-base sm:text-lg leading-relaxed max-w-2xl">
              Chào mừng đến với hệ thống học trực tuyến của <strong>Trường Trung cấp Du lịch &amp; Khách sạn Saigontourist (STHC)</strong>. Nơi cung cấp các chương trình đào tạo chuẩn quốc tế VTOS, giúp bạn thạo nghề - vững nghiệp tại các tập đoàn nghỉ dưỡng hàng đầu.
            </p>

            {/* Quick Search */}
            <div className="relative max-w-lg bg-white p-2 rounded-2xl shadow-xl shadow-gray-200/80 border border-gray-100 flex items-center gap-2">
              <div className="flex-1 flex items-center gap-3 pl-3">
                <Search className="text-gray-400 h-5 w-5 shrink-0" />
                <input
                  type="text"
                  placeholder="Tìm khóa học (Lễ tân, Đầu bếp, Pha chế...)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full text-sm text-gray-800 placeholder-gray-400 outline-none border-none py-2 bg-transparent"
                />
              </div>
              <button
                onClick={() => onSelectCategory('all')}
                className="bg-[#003a5a] text-white hover:bg-[#002f4a] font-medium text-xs px-5 py-3 rounded-xl transition duration-300"
              >
                Khám Phá
              </button>
            </div>

            {/* Quick Filter Labels */}
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">Chọn Ngành Bạn Quan Tâm:</p>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => {
                  const Icon = cat.icon;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => {
                        onSelectCategory(cat.id);
                        const element = document.getElementById("courses-section");
                        if (element) {
                          element.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition duration-300 cursor-pointer ${cat.color}`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{cat.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Hero Banner Image */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] bg-gray-100">
              <img
                src={heroBanner}
                alt="STHC Classroom Experience"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent"></div>
              
              {/* Badge Overlay */}
              <div className="absolute bottom-6 left-6 right-6 text-white p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-[#7a5900] text-white rounded-lg">
                    <Award className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-sm">Trường Saigontourist</h4>
                    <p className="text-xs text-gray-200">Cam kết việc làm 100% sau tốt nghiệp</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Float Element: Quality Indicators */}
            <div className="absolute -top-6 -left-6 bg-white p-4 rounded-2xl shadow-lg border border-gray-100 hidden sm:flex items-center gap-3 animate-bounce" style={{ animationDuration: '4s' }}>
              <div className="h-10 w-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Chứng nhận</p>
                <p className="text-xs font-extrabold text-gray-800">Tiêu chuẩn quốc tế VTOS</p>
              </div>
            </div>
          </div>

        </div>

        {/* School trust factors stats block */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-white rounded-2xl border border-gray-100 shadow-md">
          <div className="text-center p-3 border-r border-gray-100 last:border-none">
            <p className="font-sans font-extrabold text-2xl sm:text-3xl text-[#003a5a]">35+</p>
            <p className="text-xs text-gray-500 font-medium">Năm Kinh Nghiệm Đào Tạo</p>
          </div>
          <div className="text-center p-3 border-r border-gray-100 last:border-none">
            <p className="font-sans font-extrabold text-2xl sm:text-3xl text-[#7a5900]">10,000+</p>
            <p className="text-xs text-gray-500 font-medium">Cựu Học Viên Thành Đạt</p>
          </div>
          <div className="text-center p-3 border-r border-gray-100 last:border-none col-span-1">
            <p className="font-sans font-extrabold text-2xl sm:text-3xl text-rose-600">98%</p>
            <p className="text-xs text-gray-500 font-medium">Tỷ Lệ Có Việc Làm Ngay</p>
          </div>
          <div className="text-center p-3 last:border-none col-span-1">
            <p className="font-sans font-extrabold text-2xl sm:text-3xl text-emerald-600">100%</p>
            <p className="text-xs text-gray-500 font-medium">Phòng Thực Hành Chuẩn 5★</p>
          </div>
        </div>

      </div>
    </div>
  );
}
