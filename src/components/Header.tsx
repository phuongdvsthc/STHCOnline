import React from "react";
import { GraduationCap, Award, BookOpen, Compass, Sparkles, User, Menu, X } from "lucide-react";
import SthcLogo from "./SthcLogo";

interface HeaderProps {
  activeTab: 'landing' | 'courses' | 'portal';
  setActiveTab: (tab: 'landing' | 'courses' | 'portal') => void;
  onNavigateToCourse: (courseId: string | null) => void;
  onRegisterClick?: () => void;
}

export default function Header({ activeTab, setActiveTab, onNavigateToCourse, onRegisterClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navItems = [
    { id: 'landing', label: 'Trang chủ', icon: Compass },
    { id: 'courses', label: 'Khóa học', icon: BookOpen },
    { id: 'portal', label: 'Học viên (E-Learning)', icon: GraduationCap },
  ] as const;

  const handleNavClick = (tabId: 'landing' | 'courses' | 'portal') => {
    setActiveTab(tabId);
    onNavigateToCourse(null);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#003a5a] text-white shadow-md border-b border-[#7a5900]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand */}
          <div 
            onClick={() => handleNavClick('landing')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="p-1 bg-[#002133]/60 rounded-xl group-hover:bg-[#002133] transition-colors duration-300 shadow-inner">
              <SthcLogo className="h-11 w-11" showText={false} />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-sans font-extrabold tracking-wider text-xl bg-gradient-to-r from-white via-amber-200 to-amber-400 bg-clip-text text-transparent">STHC</span>
                <span className="text-xs bg-[#7a5900]/80 text-[#ffd700] px-1.5 py-0.5 rounded font-mono font-bold tracking-widest">ONLINE</span>
              </div>
              <p className="text-[9px] uppercase tracking-wider text-gray-300 font-sans hidden sm:block font-semibold">Du lịch & Khách sạn Saigontourist</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-btn-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? "bg-[#7a5900] text-[#fffbeb] shadow-sm font-semibold border-b-2 border-amber-400"
                      : "text-gray-200 hover:bg-[#002f4a] hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Call to action & status */}
          <div className="hidden md:flex items-center gap-4">
            <button
              id="cta-register-header"
              onClick={onRegisterClick}
              className="flex items-center gap-2 text-xs bg-[#7a5900] hover:bg-[#8e6900] text-amber-100 font-bold px-4 py-2.5 rounded-xl border border-amber-400/30 transition-all duration-300 cursor-pointer shadow-sm hover:shadow-amber-950/20 transform hover:-translate-y-0.5"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Đăng ký ngay</span>
            </button>
            <button
              id="cta-enroll-header"
              onClick={() => handleNavClick('portal')}
              className="flex items-center gap-2 bg-[#E11D48] text-white hover:bg-rose-700 font-semibold text-sm px-5 py-2.5 rounded-xl transition-all duration-300 shadow-md hover:shadow-rose-950/45 transform hover:-translate-y-0.5 cursor-pointer"
            >
              <Sparkles className="h-4 w-4 text-amber-200 animate-bounce" />
              <span>Cổng Học Tập</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-gray-200 hover:text-white hover:bg-[#002f4a]"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#002f4a] border-t border-[#7a5900]/20 py-4 px-4 space-y-2 animate-fadeIn">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-left text-sm font-medium transition-all ${
                  isActive
                    ? "bg-[#7a5900] text-white font-semibold"
                    : "text-gray-200 hover:bg-[#003a5a]"
                }`}
              >
                <Icon className="h-5 w-5 text-amber-400" />
                <span>{item.label}</span>
              </button>
            );
          })}
          <div className="pt-4 border-t border-gray-700/50 space-y-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                if (onRegisterClick) onRegisterClick();
              }}
              className="flex items-center justify-center gap-2 w-full text-xs text-amber-100 bg-[#7a5900] hover:bg-[#8e6900] py-2.5 px-3 rounded-xl font-bold transition-all border border-amber-400/30 cursor-pointer shadow-sm"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Đăng ký ngay</span>
            </button>
            <button
              onClick={() => handleNavClick('portal')}
              className="flex items-center justify-center gap-2 w-full bg-[#E11D48] text-white hover:bg-rose-700 font-semibold text-sm py-3 rounded-xl transition-all shadow-md"
            >
              <Sparkles className="h-4 w-4" />
              <span>Vào Cổng Học Tập</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
