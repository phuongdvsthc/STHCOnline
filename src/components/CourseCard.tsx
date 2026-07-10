import React from "react";
import { Course } from "../data";
import { Clock, BookOpen, GraduationCap, ChevronRight, Sparkles } from "lucide-react";

interface CourseCardProps {
  course: Course;
  onViewDetails: (courseId: string) => void;
  onStartLearning: (courseId: string) => void;
  key?: string | number;
}

export default function CourseCard({ course, onViewDetails, onStartLearning }: CourseCardProps) {
  // Select color themes based on the category
  const getTheme = () => {
    switch (course.category) {
      case 'hotel':
        return {
          bg: 'bg-indigo-50 border-indigo-100',
          badge: 'bg-indigo-100 text-indigo-800',
          accent: 'text-indigo-600',
          btn: 'bg-[#003a5a] hover:bg-slate-800'
        };
      case 'culinary':
        return {
          bg: 'bg-amber-50 border-amber-100',
          badge: 'bg-amber-100 text-amber-800',
          accent: 'text-amber-600',
          btn: 'bg-[#7a5900] hover:bg-[#8e6900]'
        };
      case 'fb':
        return {
          bg: 'bg-rose-50 border-rose-100',
          badge: 'bg-rose-100 text-rose-800',
          accent: 'text-rose-600',
          btn: 'bg-rose-600 hover:bg-rose-700'
        };
      case 'barista':
        return {
          bg: 'bg-teal-50 border-teal-100',
          badge: 'bg-teal-100 text-teal-800',
          accent: 'text-teal-600',
          btn: 'bg-teal-600 hover:bg-teal-700'
        };
      case 'tour':
        return {
          bg: 'bg-emerald-50 border-emerald-100',
          badge: 'bg-emerald-100 text-emerald-800',
          accent: 'text-emerald-600',
          btn: 'bg-[#003a5a] hover:bg-slate-800'
        };
      default:
        return {
          bg: 'bg-gray-50 border-gray-100',
          badge: 'bg-gray-100 text-gray-800',
          accent: 'text-gray-600',
          btn: 'bg-gray-700 hover:bg-gray-800'
        };
    }
  };

  const theme = getTheme();

  return (
    <div 
      id={`course-card-${course.id}`}
      className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col h-full group"
    >
      
      {/* Course Banner Image */}
      <div className="relative h-48 overflow-hidden bg-gray-100">
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
        
        {/* Category Label Overlay */}
        <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold tracking-wide shadow-sm ${theme.badge}`}>
          {course.categoryLabel}
        </span>

        {/* Level Tag Overlay */}
        <span className="absolute top-4 right-4 bg-black/50 text-white backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold">
          {course.level}
        </span>
      </div>

      {/* Card Content details */}
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-center gap-3 text-xs sm:text-sm text-gray-500 mb-2.5 font-semibold">
          <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded font-mono">{course.code}</span>
          <div className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            <span>{course.duration}</span>
          </div>
        </div>

        <h3 className="font-sans font-extrabold text-lg sm:text-xl text-[#003a5a] group-hover:text-[#7a5900] transition-colors duration-300 line-clamp-1 mb-2">
          {course.title}
        </h3>

        <p className="text-gray-600 text-sm leading-relaxed line-clamp-3 mb-4 flex-1">
          {course.shortDesc}
        </p>

        {/* Skills Tag Highlights */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {course.skillsGained.slice(0, 2).map((skill, index) => (
            <span key={index} className="bg-gray-50 text-xs text-gray-600 px-2.5 py-1 rounded-lg font-medium border border-gray-100 line-clamp-1 max-w-full">
              ✓ {skill}
            </span>
          ))}
        </div>

        {/* Price & tuition info */}
        <div className="border-t border-gray-100 pt-4 mt-auto flex items-center justify-between">
          <div>
            <p className="text-[11px] sm:text-xs text-gray-400 font-bold uppercase tracking-wider">Học phí lý thuyết &amp; thực hành</p>
            <p className="text-base font-extrabold text-[#E11D48]">{course.tuition}</p>
          </div>
          <div className="flex items-center gap-1 text-xs font-bold text-[#7a5900] bg-[#ffd700]/10 px-2.5 py-1 rounded-lg border border-[#ffd700]/20">
            <Sparkles className="h-3 w-3 animate-pulse" />
            <span>VTOS Standards</span>
          </div>
        </div>

      </div>

      {/* Action CTA Buttons */}
      <div className="px-6 pb-6 pt-0 grid grid-cols-2 gap-2 border-t border-gray-50 mt-auto">
        <button
          onClick={() => onViewDetails(course.id)}
          className="flex items-center justify-center gap-1 bg-gray-50 hover:bg-gray-100 text-[#003a5a] border border-gray-200/60 font-bold text-xs sm:text-sm py-2.5 rounded-xl transition cursor-pointer"
        >
          <span>Xem chi tiết</span>
        </button>
        <button
          onClick={() => onStartLearning(course.id)}
          className={`flex items-center justify-center gap-1 text-white font-bold text-xs sm:text-sm py-2.5 rounded-xl transition transform active:scale-95 shadow-sm cursor-pointer ${theme.btn}`}
        >
          <span>Học thử ngay</span>
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>

    </div>
  );
}
