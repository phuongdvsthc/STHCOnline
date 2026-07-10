import React, { useState, useEffect, useRef } from "react";
import { Course, COURSES, GENERAL_QUIZZES } from "../data";
import { BookOpen, GraduationCap, Award, MessageSquare, Send, Sparkles, CheckCircle2, XCircle, RotateCcw, ShieldCheck, Download, UserCheck, Calendar } from "lucide-react";

interface StudentPortalProps {
  initialCourseId: string | null;
}

interface Message {
  role: 'user' | 'model';
  text: string;
  simulated?: boolean;
}

export default function StudentPortal({ initialCourseId }: StudentPortalProps) {
  // Course selection
  const [selectedCourse, setSelectedCourse] = useState<Course>(() => {
    if (initialCourseId) {
      const found = COURSES.find(c => c.id === initialCourseId);
      if (found) return found;
    }
    return COURSES[0];
  });

  // Keep track of active lesson content
  const [activeLessonIndex, setActiveLessonIndex] = useState(0);

  // AI Chat states
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState<Message[]>([
    {
      role: 'model',
      text: "Xin chào! Mình là **STHC AI Coach** 🎓. Mình có thể giải đáp mọi thắc mắc của bạn về nghiệp vụ lễ tân, dọn phòng, pha chế cocktail, vẽ Latte Art, kỹ thuật chế biến món ăn chuẩn Âu-Á hoặc kỹ năng du lịch lữ hành. Bạn cần trợ giúp gì hôm nay?"
    }
  ]);
  const [isSending, setIsSending] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Quiz states
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<Record<string, boolean>>({});
  const [score, setScore] = useState(0);

  // Certificate states
  const [studentName, setStudentName] = useState("");
  const [showCertificate, setShowCertificate] = useState(false);
  const [certificateUnlocked, setCertificateUnlocked] = useState(false);

  // Quick prompt helper
  const quickSuggestions = [
    "Công thức chuẩn Bartender của Mojito?",
    "Quy trình Lễ tân đón tiếp khách check-in?",
    "Nêu 5 loại Nước xốt mẹ (Mother Sauces) chuẩn Âu?",
    "Cách đánh sữa vẽ Latte Art bọt mịn?",
  ];

  // Auto-scroll chat to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  // Synchronize when parent triggers navigation with a different course ID
  useEffect(() => {
    if (initialCourseId) {
      const found = COURSES.find(c => c.id === initialCourseId);
      if (found) {
        setSelectedCourse(found);
        setActiveLessonIndex(0);
        setQuizAnswers({});
        setQuizSubmitted({});
        setScore(0);
        setCertificateUnlocked(false);
        setShowCertificate(false);
      }
    }
  }, [initialCourseId]);

  // Handle course swap
  const handleCourseChange = (courseId: string) => {
    const found = COURSES.find(c => c.id === courseId);
    if (found) {
      setSelectedCourse(found);
      setActiveLessonIndex(0);
      setQuizAnswers({});
      setQuizSubmitted({});
      setScore(0);
      setCertificateUnlocked(false);
      setShowCertificate(false);
    }
  };

  // Chat message action
  const handleSendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;

    // Add user message
    const userMsg: Message = { role: 'user', text: trimmed };
    setChatMessages(prev => [...prev, userMsg]);
    setChatInput("");
    setIsSending(true);

    try {
      // Build simple conversation history for server API
      const history = chatMessages.slice(-8).map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed, history })
      });

      if (!res.ok) {
        throw new Error("Không thể kết nối đến máy chủ.");
      }

      const data = await res.json();
      setChatMessages(prev => [...prev, { role: 'model', text: data.response, simulated: data.simulated }]);
    } catch (err) {
      console.error(err);
      setChatMessages(prev => [...prev, {
        role: 'model',
        text: "Hệ thống bận hoặc có lỗi kết nối mạng. Bạn có thể hỏi lại sau nhé! Sau đây là một gợi ý: hãy chắc chắn rằng máy chủ STHC đang chạy hoàn thiện."
      }]);
    } finally {
      setIsSending(false);
    }
  };

  // Submit single quiz question
  const handleSelectAnswer = (questionId: string, optionIndex: number) => {
    if (quizSubmitted[questionId]) return; // locked after submission
    setQuizAnswers(prev => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleQuizSubmit = (questionId: string) => {
    if (quizSubmitted[questionId] || quizAnswers[questionId] === undefined) return;
    
    // Check answer
    const currentQuizzes = [...selectedCourse.quizzes, ...GENERAL_QUIZZES];
    const targetQ = currentQuizzes.find(q => q.id === questionId);
    if (!targetQ) return;

    const isCorrect = quizAnswers[questionId] === targetQ.correctAnswerIndex;
    if (isCorrect) {
      setScore(prev => prev + 1);
    }

    setQuizSubmitted(prev => ({ ...prev, [questionId]: true }));

    // Auto unlock certificate if they answer all 3 course-specific questions
    const allCourseQuizzes = selectedCourse.quizzes;
    const answeredCount = allCourseQuizzes.filter(q => quizSubmitted[q.id] || q.id === questionId).length;
    if (answeredCount === allCourseQuizzes.length) {
      setCertificateUnlocked(true);
    }
  };

  const handleResetQuiz = () => {
    setQuizAnswers({});
    setQuizSubmitted({});
    setScore(0);
    setCertificateUnlocked(false);
  };

  // Print/Download certificate mock handler
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      
      {/* Top Interactive Panel: Course Selector and Progress */}
      <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-md flex flex-wrap items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-[#7a5900] text-white rounded-lg">
              <GraduationCap className="h-4 w-4" />
            </span>
            <span className="text-xs font-bold text-[#7a5900] uppercase tracking-wider">Chọn khóa học thực hành thử nghiệm</span>
          </div>
          <select
            value={selectedCourse.id}
            onChange={(e) => handleCourseChange(e.target.value)}
            className="font-sans font-extrabold text-lg sm:text-xl text-[#003a5a] bg-gray-50 border border-gray-200 py-2.5 px-4 rounded-2xl outline-none focus:border-[#7a5900] cursor-pointer"
          >
            {COURSES.map(c => (
              <option key={c.id} value={c.id}>{c.title}</option>
            ))}
          </select>
        </div>

        {/* Progress indicators */}
        <div className="flex items-center gap-6">
          <div className="text-center">
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Trắc nghiệm đạt</p>
            <p className="text-xl font-extrabold text-[#E11D48]">
              {score} / {selectedCourse.quizzes.length + GENERAL_QUIZZES.length}
            </p>
          </div>
          <div className="h-10 w-px bg-gray-200"></div>
          <div>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Chứng nhận tốt nghiệp</p>
            {certificateUnlocked ? (
              <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-100 py-1 px-3 rounded-full border border-emerald-200 animate-bounce">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Sẵn sàng nhận</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-gray-400 bg-gray-100 py-1 px-3 rounded-full">
                <span>Hoàn thành Trắc Nghiệm để mở</span>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Main split work layout: Lectures + Quiz on Left, AI Coach on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN (Lecures, slide, quiz): span 7 */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Lecture Console Screen / Slide */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-md overflow-hidden">
            
            {/* Header: Lesson Title */}
            <div className="bg-[#003a5a] text-white p-5 flex items-center justify-between">
              <div className="space-y-1">
                <span className="text-[10px] text-amber-300 font-bold uppercase tracking-wider font-mono">BÀI GIẢNG SỐ HÓA</span>
                <h3 className="font-sans font-extrabold text-base">
                  Module: {selectedCourse.modules[0]?.title || "Khái quát"}
                </h3>
              </div>
              <span className="text-xs bg-[#7a5900] text-amber-200 font-mono font-bold px-2.5 py-1 rounded-lg">
                Syllabus VTOS
              </span>
            </div>

            {/* Simulated slide slides list navigation */}
            <div className="border-b border-gray-100 bg-slate-50 p-3 flex gap-2 overflow-x-auto">
              {selectedCourse.modules.map((m, idx) => (
                <button
                  key={m.id}
                  onClick={() => setActiveLessonIndex(idx)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition ${
                    activeLessonIndex === idx
                      ? "bg-[#7a5900] text-white"
                      : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
                  }`}
                >
                  Phần {idx + 1}: {m.title.split('(')[0]}
                </button>
              ))}
            </div>

            {/* Slide Details Content */}
            <div className="p-6 sm:p-8 min-h-[250px] space-y-6">
              <h4 className="font-sans font-extrabold text-xl text-[#003a5a] flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#E11D48] animate-ping"></span>
                <span>{selectedCourse.modules[activeLessonIndex]?.title}</span>
              </h4>

              <p className="text-gray-700 text-base leading-relaxed">
                {selectedCourse.modules[activeLessonIndex]?.description}
              </p>

              {/* Step By Step Guidelines list */}
              <div className="space-y-4 bg-gray-50 p-6 rounded-2xl border border-gray-100">
                <p className="text-sm font-bold text-[#7a5900] uppercase tracking-wider">Lý thuyết trọng tâm &amp; Kỹ năng thực hành:</p>
                <div className="space-y-4">
                  {selectedCourse.modules[activeLessonIndex]?.lessons.map((lesson, idx) => (
                    <div key={idx} className="flex gap-3">
                      <span className="h-7 w-7 rounded-full bg-[#003a5a] text-white flex items-center justify-center text-xs font-mono font-extrabold shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <div>
                        <h5 className="text-sm font-bold text-gray-900">{lesson}</h5>
                        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mt-0.5">
                          Rèn luyện đúng kỹ thuật chuẩn ngành Hospitality, ghi nhớ từng bước trong quy trình vận hành và ứng xử niềm nở với khách hàng.
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Learning Video Demo */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-md space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-3">
              <div className="space-y-1">
                <span className="bg-amber-50 text-amber-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  Thực hành trực quan
                </span>
                <h3 className="font-sans font-extrabold text-lg sm:text-xl text-[#003a5a] flex items-center gap-2">
                  <span>Video Demo Học Thử &amp; Thực Hành</span>
                </h3>
              </div>
              <span className="text-sm font-semibold text-gray-400">Độ phân giải HD</span>
            </div>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              Hãy theo dõi video thực hành mẫu chuẩn VTOS dưới đây để nắm rõ các thao tác nghiệp vụ trực quan sinh động từ các giảng viên chuyên gia của STHC.
            </p>
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden shadow-md border border-gray-100 bg-black">
              {selectedCourse.demoVideo ? (
                <iframe
                  className="absolute top-0 left-0 w-full h-full"
                  src={selectedCourse.demoVideo}
                  title={`Video thực hành: ${selectedCourse.title}`}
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

          {/* Interactive Live Quiz challenge */}
          <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-md space-y-6" id="quizzes-section">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <h3 className="font-sans font-extrabold text-lg text-[#003a5a] flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-[#7a5900]" />
                <span>Thử Thách Trắc Nghiệm Chuyên Ngành</span>
              </h3>
              <button
                onClick={handleResetQuiz}
                className="text-xs font-semibold text-gray-400 hover:text-[#003a5a] flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Làm lại từ đầu</span>
              </button>
            </div>

            {/* Questions loop */}
            <div className="space-y-6">
              {[...selectedCourse.quizzes, ...GENERAL_QUIZZES].map((quiz, qIdx) => {
                const answerSelected = quizAnswers[quiz.id];
                const submitted = quizSubmitted[quiz.id];
                const isCorrect = answerSelected === quiz.correctAnswerIndex;

                return (
                  <div key={quiz.id} className="p-6 bg-gray-50/60 rounded-2xl border border-gray-100 space-y-4">
                    <div className="flex gap-2.5 items-start">
                      <span className="text-xs bg-slate-200 text-slate-800 font-bold px-2.5 py-1 rounded-full mt-0.5">
                        Câu {qIdx + 1}
                      </span>
                      <p className="text-sm sm:text-base font-extrabold text-gray-900 leading-relaxed">{quiz.question}</p>
                    </div>

                    {/* Radio Options Grid */}
                    <div className="grid grid-cols-1 gap-2.5">
                      {quiz.options.map((opt, optIdx) => {
                        const isSelected = answerSelected === optIdx;
                        const isCorrectOption = quiz.correctAnswerIndex === optIdx;

                        let optionStyle = "bg-white border-gray-200 text-gray-700 hover:bg-gray-100";
                        if (isSelected) optionStyle = "bg-amber-50 border-[#7a5900] text-[#7a5900] font-bold";
                        
                        if (submitted) {
                          if (isCorrectOption) {
                            optionStyle = "bg-emerald-50 border-emerald-500 text-emerald-800 font-bold";
                          } else if (isSelected && !isCorrectOption) {
                            optionStyle = "bg-red-50 border-red-500 text-red-800 line-through font-medium";
                          } else {
                            optionStyle = "bg-white border-gray-100 text-gray-400 opacity-60";
                          }
                        }

                        return (
                          <button
                            key={optIdx}
                            disabled={submitted}
                            onClick={() => handleSelectAnswer(quiz.id, optIdx)}
                            className={`w-full text-left p-4 rounded-xl text-xs sm:text-sm border transition duration-200 flex items-start gap-2.5 cursor-pointer disabled:cursor-not-allowed ${optionStyle}`}
                          >
                            <span className="h-6 w-6 rounded-full bg-gray-100 border border-gray-300 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                              {String.fromCharCode(65 + optIdx)}
                            </span>
                            <span className="leading-relaxed">{opt}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Submit current question button */}
                    {!submitted && (
                      <button
                        onClick={() => handleQuizSubmit(quiz.id)}
                        disabled={answerSelected === undefined}
                        className="bg-[#003a5a] text-white font-bold text-xs sm:text-sm py-2.5 px-6 rounded-xl hover:bg-slate-800 disabled:opacity-40 cursor-pointer transition flex items-center gap-1.5"
                      >
                        <span>Kiểm tra đáp án</span>
                      </button>
                    )}

                    {/* Feedback explanations */}
                    {submitted && (
                      <div className={`p-5 rounded-2xl border flex gap-3 text-sm leading-relaxed animate-fadeIn ${
                        isCorrect
                          ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                          : "bg-red-50 border-red-200 text-red-800"
                      }`}>
                        {isCorrect ? (
                          <CheckCircle2 className="h-5.5 w-5.5 text-emerald-600 shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="h-5.5 w-5.5 text-red-600 shrink-0 mt-0.5" />
                        )}
                        <div>
                          <p className="font-bold text-sm sm:text-base">{isCorrect ? "Đúng rồi! Tuyệt vời." : "Chưa chính xác!"}</p>
                          <p className="text-xs sm:text-sm text-gray-600 mt-1.5 leading-relaxed">{quiz.explanation}</p>
                        </div>
                      </div>
                    )}

                  </div>
                );
              })}
            </div>

            {/* Certificate Unlock Banner */}
            {certificateUnlocked && (
              <div className="bg-gradient-to-r from-amber-50 to-[#ffd700]/10 p-6 rounded-2xl border-2 border-dashed border-[#7a5900]/30 text-center space-y-4 animate-bounce" style={{ animationDuration: '3s' }}>
                <div className="h-12 w-12 bg-[#ffd700]/20 text-[#7a5900] rounded-full flex items-center justify-center mx-auto">
                  <Award className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-sans font-extrabold text-base text-[#003a5a]">Chúc Mừng Bạn Đã Đủ Điều Kiện Nhận Chứng Chỉ!</h4>
                  <p className="text-gray-500 text-xs mt-1">
                    Bạn đã hoàn thành xuất sắc các phần trắc nghiệm thực hành chuẩn hóa của khóa học <strong>{selectedCourse.title}</strong>. Nhập tên của bạn để tạo chứng chỉ tốt nghiệp điện tử ngay.
                  </p>
                </div>
                
                <div className="max-w-xs mx-auto flex gap-2">
                  <input
                    type="text"
                    placeholder="Nhập tên đầy đủ..."
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    className="flex-1 text-xs bg-white border border-gray-200 px-3.5 py-2 rounded-xl outline-none focus:border-[#7a5900] text-gray-800 text-center font-bold"
                  />
                  <button
                    onClick={() => setShowCertificate(true)}
                    disabled={!studentName.trim()}
                    className="bg-[#7a5900] hover:bg-[#8e6900] disabled:opacity-40 text-white font-bold text-xs px-4 rounded-xl transition cursor-pointer flex items-center gap-1 whitespace-nowrap"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Xem Chứng Chỉ</span>
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>

        {/* RIGHT COLUMN (STHC AI Coach): span 5 */}
        <div className="lg:col-span-5 lg:sticky lg:top-24">
          <div className="bg-white rounded-3xl border border-gray-100 shadow-md flex flex-col h-[650px] overflow-hidden">
            
            {/* Header Title bar */}
            <div className="bg-[#7a5900] text-white p-5 flex items-center gap-3 border-b border-amber-600/20">
              <div className="p-2 bg-white/10 rounded-xl">
                <MessageSquare className="h-5 w-5 text-amber-200" />
              </div>
              <div>
                <h3 className="font-sans font-extrabold text-sm flex items-center gap-1.5">
                  <span>Trợ Lý AI Coach</span>
                  <span className="text-[9px] bg-amber-500 text-white px-1.5 py-0.5 rounded font-mono font-bold animate-pulse">GEMINI 3.5</span>
                </h3>
                <p className="text-xs text-amber-200 font-sans font-medium">Hỗ trợ học tập, dọn phòng, pha chế, nấu ăn, du lịch...</p>
              </div>
            </div>

            {/* Chat message display logs */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
              {chatMessages.map((msg, index) => {
                const isModel = msg.role === 'model';
                return (
                  <div
                    key={index}
                    className={`flex ${isModel ? "justify-start" : "justify-end"} animate-fadeIn`}
                  >
                    <div className={`max-w-[85%] rounded-2xl p-4 text-sm leading-relaxed shadow-sm ${
                      isModel
                        ? "bg-white text-gray-800 border border-gray-100"
                        : "bg-[#003a5a] text-white font-sans"
                    }`}>
                      {/* Formatted Text renderer */}
                      <div className="whitespace-pre-line prose max-w-none">
                        {msg.text}
                      </div>
                      
                      {msg.simulated && (
                        <div className="mt-2 pt-1.5 border-t border-gray-100 flex items-center gap-1 text-[11px] text-[#7a5900] font-mono font-bold">
                          <span className="h-1.5 w-1.5 rounded-full bg-amber-400"></span>
                          <span>Hệ thống phản hồi mô phỏng của STHC</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
              
              {isSending && (
                <div className="flex justify-start animate-pulse">
                  <div className="bg-white rounded-2xl p-4 text-sm text-gray-400 border border-gray-100 flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-gray-300 animate-bounce" style={{ animationDelay: '0ms' }}></span>
                    <span className="h-2 w-2 rounded-full bg-gray-300 animate-bounce" style={{ animationDelay: '150ms' }}></span>
                    <span className="h-2 w-2 rounded-full bg-gray-300 animate-bounce" style={{ animationDelay: '300ms' }}></span>
                    <span>AI Coach đang phản hồi...</span>
                  </div>
                </div>
              )}

              <div ref={chatEndRef}></div>
            </div>

            {/* Quick action buttons suggestions */}
            <div className="p-3 bg-white border-t border-gray-100 flex flex-wrap gap-1.5 justify-center">
              {quickSuggestions.map((s, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(s)}
                  className="bg-gray-100 hover:bg-amber-50 hover:text-[#7a5900] hover:border-amber-200 border border-gray-200/50 text-gray-600 text-xs font-semibold px-2.5 py-1.5 rounded-xl transition cursor-pointer"
                >
                  {s}
                </button>
              ))}
            </div>

            {/* Input message form controls */}
            <div className="p-4 bg-white border-t border-gray-100 flex gap-2">
              <input
                type="text"
                placeholder="Hỏi AI Coach về công thức, SOP lễ tân, dọn phòng..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSendMessage(chatInput);
                }}
                className="flex-1 bg-gray-50 border border-gray-200/80 rounded-xl px-4 py-2.5 text-sm text-gray-800 outline-none focus:border-[#7a5900] focus:bg-white"
              />
              <button
                onClick={() => handleSendMessage(chatInput)}
                className="bg-[#7a5900] hover:bg-[#8e6900] text-white p-3 rounded-xl transition cursor-pointer flex items-center justify-center shrink-0"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>

          </div>
        </div>

      </div>

      {/* Diploma/Certificate Modal */}
      {showCertificate && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-3xl w-full p-8 relative shadow-2xl border border-gray-100 animate-fadeIn scale-100 max-h-[90vh] overflow-y-auto">
            
            {/* Close button */}
            <button
              onClick={() => setShowCertificate(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-2 rounded-full hover:bg-gray-100 cursor-pointer"
            >
              <span className="material-symbols-outlined text-xl">close</span>
            </button>

            {/* Elegant Golden Diploma Layout for Printing */}
            <div id="sthc-printable-diploma" className="border-8 border-double border-[#7a5900] p-6 sm:p-10 relative bg-amber-50/20 text-center space-y-6">
              
              {/* Corner Ornaments */}
              <div className="absolute top-2 left-2 border-t-2 border-l-2 border-[#7a5900] w-6 h-6"></div>
              <div className="absolute top-2 right-2 border-t-2 border-r-2 border-[#7a5900] w-6 h-6"></div>
              <div className="absolute bottom-2 left-2 border-b-2 border-l-2 border-[#7a5900] w-6 h-6"></div>
              <div className="absolute bottom-2 right-2 border-b-2 border-r-2 border-[#7a5900] w-6 h-6"></div>

              {/* School title */}
              <div className="space-y-1">
                <p className="text-[10px] tracking-widest font-extrabold uppercase text-[#003a5a]">SAIGONTOURIST GROUP</p>
                <h4 className="font-sans font-extrabold text-sm sm:text-base text-[#003a5a] uppercase">Trường Trung Cấp Du Lịch &amp; Khách Sạn Saigontourist</h4>
                <div className="w-16 h-0.5 bg-[#7a5900] mx-auto mt-2"></div>
              </div>

              {/* Award main text */}
              <div className="py-6 space-y-4">
                <p className="font-mono text-xs text-[#7a5900] font-bold tracking-widest uppercase">CHỨNG CHỈ HOÀN THÀNH BÀI HỌC</p>
                <p className="text-xs italic text-gray-500">Ban Giám Hiệu nhà trường chứng nhận:</p>
                
                <h3 className="font-sans font-extrabold text-xl sm:text-2xl text-[#003a5a] tracking-wide border-b border-dashed border-gray-300 w-fit mx-auto px-6 py-2 bg-white/50 rounded-lg">
                  {studentName}
                </h3>
                
                <p className="text-xs text-gray-600 leading-relaxed max-w-md mx-auto">
                  Đã hoàn thành xuất sắc khóa học thử nghiệm chất lượng cao <br />
                  <strong className="text-[#7a5900] font-bold">{selectedCourse.title}</strong> <br />
                  đạt tiêu chuẩn thực tiễn VTOS của Saigontourist.
                </p>
              </div>

              {/* Signature area */}
              <div className="grid grid-cols-2 gap-4 pt-4 text-left">
                <div className="pl-6 space-y-1">
                  <p className="text-[10px] text-gray-400 font-bold uppercase">Ngày cấp chứng chỉ</p>
                  <p className="text-xs font-bold text-gray-700">{new Date().toLocaleDateString('vi-VN')}</p>
                </div>
                <div className="text-center space-y-1">
                  <p className="text-[10px] text-gray-400 font-bold uppercase">Xác nhận trực tuyến</p>
                  <div className="flex justify-center">
                    <ShieldCheck className="h-6 w-6 text-emerald-600" />
                  </div>
                  <p className="text-[10px] font-bold text-emerald-700 font-mono">ID: QT-{Math.floor(Math.random() * 90000) + 10000}</p>
                </div>
              </div>

            </div>

            {/* Print and share buttons */}
            <div className="mt-6 flex justify-end gap-3 border-t border-gray-100 pt-5">
              <button
                onClick={() => setShowCertificate(false)}
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold text-xs px-4 py-2.5 rounded-xl cursor-pointer"
              >
                Đóng lại
              </button>
              <button
                onClick={handlePrint}
                className="bg-[#003a5a] hover:bg-slate-800 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="h-4 w-4" />
                <span>In hoặc Lưu File PDF</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
