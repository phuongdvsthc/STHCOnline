import React, { useState } from "react";
import { Course } from "../data";
import { ArrowLeft, Clock, GraduationCap, Award, BookOpen, User, Phone, Mail, FileText, CheckCircle2, Calendar, Sparkles, Video, Image as ImageIcon } from "lucide-react";

const COURSE_GALLERY: Record<string, Array<{ url: string; caption: string; type: "online" | "product" }>> = {
  "thuyet-minh-vien-tai-diem": [
    {
      url: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800",
      caption: "Buổi thảo luận nhóm trực tuyến qua Zoom về kịch bản giới thiệu danh lam thắng cảnh",
      type: "online"
    },
    {
      url: "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&q=80&w=800",
      caption: "Học viên thực hành thuyết trình trực tiếp và nhận đánh giá từ giảng viên chuyên gia",
      type: "online"
    },
    {
      url: "https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&q=80&w=800",
      caption: "Sản phẩm hướng dẫn thực tế tại địa điểm di tích lịch sử do học viên thực hiện",
      type: "product"
    },
    {
      url: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=800",
      caption: "Ứng dụng thiết bị thuyết minh không dây hiện đại trong các buổi dẫn tour ảo",
      type: "product"
    }
  ],
  "nghiep-vu-nha-hang": [
    {
      url: "https://images.unsplash.com/photo-1515182549455-02b41a86975a?auto=format&fit=crop&q=80&w=800",
      caption: "Lớp học lý thuyết phục vụ nhà hàng qua Zoom - Thầy cô giảng giải quy trình set up bàn tiệc",
      type: "online"
    },
    {
      url: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800",
      caption: "Kỹ thuật rót rượu vang trắng chuẩn xác được mô phỏng chi tiết trong video bài học",
      type: "product"
    },
    {
      url: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=800",
      caption: "Sản phẩm thực tế: Bàn tiệc Âu sang trọng được học viên tự tay setup chuẩn VTOS",
      type: "product"
    },
    {
      url: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800",
      caption: "Mẫu gấp khăn ăn Napkin nghệ thuật hình hoa sen đạt điểm tối đa của học viên",
      type: "product"
    }
  ],
  "nghiep-vu-tiep-tan": [
    {
      url: "https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?auto=format&fit=crop&q=80&w=800",
      caption: "Giao diện phần mềm PMS ảo và lớp Zoom hướng dẫn quy trình check-in từ giảng viên",
      type: "online"
    },
    {
      url: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800",
      caption: "Tác phong chuẩn mực của học viên trong buổi thi vấn đáp tình huống tiền sảnh",
      type: "online"
    },
    {
      url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800",
      caption: "Quầy lễ tân mô phỏng 5 sao tại STHC - Nơi học viên thực hành nghiệp vụ đón khách",
      type: "product"
    },
    {
      url: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800",
      caption: "Chào đón khách với tác phong chuyên nghiệp chuẩn ngành hospitality",
      type: "product"
    }
  ],
  "nghiep-vu-buong-phong": [
    {
      url: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=800",
      caption: "Video call Zoom hướng dẫn học viên cách dọn và sắp xếp phòng ngủ tiêu chuẩn",
      type: "online"
    },
    {
      url: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&q=80&w=800",
      caption: "Sản phẩm thực tế: Giường ngủ phòng Deluxe được trải ga giường góc 45 độ phẳng tuyệt đối",
      type: "product"
    },
    {
      url: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=800",
      caption: "Setup khay amenities và xếp khăn thiên nga sáng tạo do học viên dọn dẹp thực tế",
      type: "product"
    },
    {
      url: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&q=80&w=800",
      caption: "Kiểm tra và bày biện tủ lạnh Minibar sang trọng đúng sơ đồ lưu kho",
      type: "product"
    }
  ],
  "bep-chay": [
    {
      url: "https://images.unsplash.com/photo-1543269664-76bc3997d9ea?auto=format&fit=crop&q=80&w=800",
      caption: "Buổi livestream qua Zoom: Bếp trưởng hướng dẫn chi tiết cách cân bằng dinh dưỡng thực vật",
      type: "online"
    },
    {
      url: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800",
      caption: "Sản phẩm: Đĩa salad nấm đùi gà áp chảo xốt mè rang bài trí tinh tế phong cách Fine Dining",
      type: "product"
    },
    {
      url: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=800",
      caption: "Bát súp rau củ thanh mát ninh chậm giữ trọn vitamin tự nhiên do học viên tự nấu",
      type: "product"
    },
    {
      url: "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&q=80&w=800",
      caption: "Nguyên liệu rau củ quả hữu cơ cao cấp được chuẩn bị tỉ mỉ trước giờ học",
      type: "product"
    }
  ],
  "dim-sum": [
    {
      url: "https://images.unsplash.com/photo-1525610553991-2bede1a236e2?auto=format&fit=crop&q=80&w=800",
      caption: "Livestream lớp học qua Zoom: Cận cảnh đôi bàn tay thợ cả hướng dẫn xếp nếp há cảo",
      type: "online"
    },
    {
      url: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&q=80&w=800",
      caption: "Sản phẩm thực tế: Xửng hấp há cảo tôm pha lê với lớp vỏ trong suốt, mọng nước của học viên",
      type: "product"
    },
    {
      url: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&q=80&w=800",
      caption: "Bánh bao kim sa và bánh xếp Quảng Đông được tạo hình thủ công khéo léo",
      type: "product"
    },
    {
      url: "https://images.unsplash.com/photo-1581184953963-d159529b5135?auto=format&fit=crop&q=80&w=800",
      caption: "Học viên khoe thành phẩm xuất sắc sau bài kiểm tra tạo hình Dimsum",
      type: "product"
    }
  ],
  "mon-viet": [
    {
      url: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=800",
      caption: "Buổi sửa bài trực tuyến qua Zoom: Bếp trưởng nhận xét cách lọc nước dùng và trình bày của từng học viên",
      type: "online"
    },
    {
      url: "https://images.unsplash.com/photo-1583096114844-06ce5a5f2171?auto=format&fit=crop&q=80&w=800",
      caption: "Sản phẩm thực tế: Bát phở bò gia truyền nước dùng trong veo, dậy mùi thảo mộc thơm nức",
      type: "product"
    },
    {
      url: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&q=80&w=800",
      caption: "Mẹt bún chả Hà Nội nướng xém cạnh vàng óng ả rực rỡ của học viên chuẩn bị dự thi",
      type: "product"
    },
    {
      url: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800",
      caption: "Đĩa gỏi cuốn tôm thịt được bày biện đẹp mắt kèm nước chấm xốt tương đậu phộng",
      type: "product"
    }
  ],
  "mon-as": [
    {
      url: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800",
      caption: "Thầy hướng dẫn kỹ thuật múa chảo lửa Wok Hei sống động qua livestream camera kép góc rộng",
      type: "online"
    },
    {
      url: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80&w=800",
      caption: "Sản phẩm thực tế: Đĩa Sushi và Sashimi cá hồi tươi ngon được trình bày chuẩn phong cách Nhật",
      type: "product"
    },
    {
      url: "https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&q=80&w=800",
      caption: "Bát súp Tom Yum hải sản chua cay chuẩn Thái do học viên tự tay pha chế xốt nền",
      type: "product"
    },
    {
      url: "https://images.unsplash.com/photo-1582450871972-ab5ca641643d?auto=format&fit=crop&q=80&w=800",
      caption: "Mẻ kim chi cải thảo muối giòn tươi đỏ màu ớt Hàn Quốc lên men hoàn hảo",
      type: "product"
    }
  ],
  "mon-au": [
    {
      url: "https://images.unsplash.com/photo-1507048680654-3682de057002?auto=format&fit=crop&q=80&w=800",
      caption: "Giảng viên hướng dẫn kỹ thuật kiểm soát nhiệt độ lò và độ chín của bít tết qua Zoom",
      type: "online"
    },
    {
      url: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800",
      caption: "Sản phẩm thực tế: Ribeye Steak mọng nước chín Medium Rare rưới xốt vang đỏ đậm đà",
      type: "product"
    },
    {
      url: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&q=80&w=800",
      caption: "Đĩa Pasta Bolognese thủ công từ khâu cán bột đến xốt bò bằm chuẩn Ý",
      type: "product"
    },
    {
      url: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&q=80&w=800",
      caption: "Nghệ thuật Plating - Đĩa tráng miệng hiện đại được học viên trang trí tinh xảo",
      type: "product"
    }
  ],
  "tra-sua-sinh-to": [
    {
      url: "https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&q=80&w=800",
      caption: "Lớp học Zoom hướng dẫn kỹ thuật ủ trà nền đúng nhiệt độ tránh bị đắng chát",
      type: "online"
    },
    {
      url: "https://images.unsplash.com/photo-1517335476893-d1b4149654fc?auto=format&fit=crop&q=80&w=800",
      caption: "Sản phẩm thực tế: Ly trà sữa trân châu hoàng kim béo ngậy phủ kem cheese muối biển",
      type: "product"
    },
    {
      url: "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&q=80&w=800",
      caption: "Ly trà nhài đác thơm dâu tây phân tầng rực rỡ nhiệt đới tươi mát của học viên",
      type: "product"
    },
    {
      url: "https://images.unsplash.com/photo-1553530979-7ee52a2670c4?auto=format&fit=crop&q=80&w=800",
      caption: "Sinh tố xoài bơ layer phân tầng sắc nét tuyệt đẹp của lớp học xu hướng mới",
      type: "product"
    }
  ],
  "cafe-nghe-thuat": [
    {
      url: "https://images.unsplash.com/photo-1534433290974-9f35d13ee53f?auto=format&fit=crop&q=80&w=800",
      caption: "Camera góc đứng truyền hình trực tiếp kỹ thuật đánh sữa Microfoam qua Zoom",
      type: "online"
    },
    {
      url: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=800",
      caption: "Sản phẩm thực tế: Tách Cappuccino tạo hình Rosetta điêu luyện đạt chuẩn barista quốc tế",
      type: "product"
    },
    {
      url: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800",
      caption: "Ly Espresso chiết xuất chuẩn tỷ lệ 1:2 với lớp bọt Crema dầy dặn vàng óng",
      type: "product"
    },
    {
      url: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&q=80&w=800",
      caption: "Tách Latte hình Tulip đối xứng hoàn hảo trong buổi thi tốt nghiệp của học viên",
      type: "product"
    }
  ],
  "ky-nang-giao-tiep": [
    {
      url: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800",
      caption: "Buổi thực hành đóng vai (Role-play) xử lý tình huống khẩn cấp qua Zoom với giảng viên nước ngoài",
      type: "online"
    },
    {
      url: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=800",
      caption: "Nhóm học viên tự tin thảo luận bài tập nhóm và luyện phản xạ giao tiếp tiếng Anh",
      type: "online"
    },
    {
      url: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=800",
      caption: "Tác phong chuyên nghiệp, nụ cười thân thiện và giao tiếp tự tin chuẩn hospitality",
      type: "product"
    },
    {
      url: "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&q=80&w=800",
      caption: "Học viên thuyết trình tự tin trước đám đông bằng tiếng Anh chuyên ngành du lịch",
      type: "product"
    }
  ]
};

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
  
  const [activeGalleryTab, setActiveGalleryTab] = useState<'all' | 'online' | 'product'>('all');
  const [selectedGalleryImg, setSelectedGalleryImg] = useState<{ url: string; caption: string } | null>(null);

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

          {/* Gallery: Course Images & Live Zoom Outcomes */}
          {(() => {
            const galleryItems = COURSE_GALLERY[course.id] || [];
            const filteredGalleryItems = galleryItems.filter(item => {
              if (activeGalleryTab === 'all') return true;
              return item.type === activeGalleryTab;
            });

            if (galleryItems.length === 0) return null;

            return (
              <div id="course-gallery-section" className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-100 pb-4">
                  <div className="space-y-1">
                    <span className="bg-amber-50 text-[#7a5900] border border-amber-200 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider font-mono">
                      Hình ảnh trực quan
                    </span>
                    <h2 className="font-sans font-extrabold text-xl sm:text-2xl text-[#003a5a] flex items-center gap-2 mt-2">
                      <ImageIcon className="h-5.5 w-5.5 text-[#7a5900]" />
                      <span>Hình Ảnh Khóa Học &amp; Thành Phẩm Thực Tế</span>
                    </h2>
                    <p className="text-gray-600 text-sm leading-relaxed max-w-xl">
                      Mô tả trực quan lớp học trực tuyến qua Zoom kết hợp với các sản phẩm, thành phẩm thực tế xuất sắc do chính tay học viên hoàn thành chuẩn VTOS.
                    </p>
                  </div>

                  {/* Filter Tabs */}
                  <div className="flex bg-gray-100 p-1 rounded-xl w-fit shrink-0 border border-gray-200/50">
                    <button
                      type="button"
                      onClick={() => setActiveGalleryTab('all')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                        activeGalleryTab === 'all'
                          ? 'bg-white text-[#003a5a] shadow-sm'
                          : 'text-gray-500 hover:text-gray-900'
                      }`}
                    >
                      Tất cả
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveGalleryTab('online')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer flex items-center gap-1.5 ${
                        activeGalleryTab === 'online'
                          ? 'bg-white text-[#003a5a] shadow-sm'
                          : 'text-gray-500 hover:text-gray-900'
                      }`}
                    >
                      <Video className="h-3.5 w-3.5" />
                      <span>Lớp học Zoom</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveGalleryTab('product')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer flex items-center gap-1.5 ${
                        activeGalleryTab === 'product'
                          ? 'bg-white text-[#003a5a] shadow-sm'
                          : 'text-gray-500 hover:text-gray-900'
                      }`}
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Thành phẩm</span>
                    </button>
                  </div>
                </div>

                {/* Grid Layout of filtered images */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {filteredGalleryItems.map((item, index) => (
                    <div
                      key={index}
                      onClick={() => setSelectedGalleryImg(item)}
                      className="group relative bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 shadow-sm cursor-pointer hover:shadow-md hover:border-amber-400/40 transition duration-300 flex flex-col"
                    >
                      {/* Image frame */}
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
                        <img
                          src={item.url}
                          alt={item.caption}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                        />
                        {/* Dark gradient mask on bottom */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        
                        {/* Badge in top left */}
                        <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider shadow-sm ${
                          item.type === 'online'
                            ? 'bg-[#003a5a] text-white'
                            : 'bg-amber-400 text-slate-950'
                        }`}>
                          {item.type === 'online' ? 'Lớp học Zoom' : 'Thành phẩm'}
                        </span>
                      </div>

                      {/* Caption bar */}
                      <div className="p-4 bg-white border-t border-gray-50 flex-1 flex items-start gap-2.5">
                        <div className="h-1.5 w-1.5 rounded-full bg-amber-500 mt-2 shrink-0"></div>
                        <p className="text-gray-700 text-xs sm:text-sm font-semibold leading-relaxed">
                          {item.caption}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })()}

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

      {/* Lightbox Modal for Gallery Images */}
      {selectedGalleryImg && (
        <div
          className="fixed inset-0 bg-black/85 flex items-center justify-center z-50 p-4 cursor-zoom-out"
          onClick={() => setSelectedGalleryImg(null)}
        >
          <div
            className="relative bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-gray-100 cursor-default animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={() => setSelectedGalleryImg(null)}
              className="absolute top-4 right-4 bg-black/60 hover:bg-black text-white rounded-full p-2.5 transition cursor-pointer z-10"
              aria-label="Đóng"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="relative aspect-[4/3] bg-black">
              <img
                src={selectedGalleryImg.url}
                alt={selectedGalleryImg.caption}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="p-5 bg-white border-t border-gray-100 flex items-start gap-3">
              <span className={`px-2.5 py-1 rounded-lg text-xs font-bold shrink-0 ${
                selectedGalleryImg.type === 'online'
                  ? 'bg-[#003a5a]/10 text-[#003a5a]'
                  : 'bg-amber-100 text-[#7a5900]'
              }`}>
                {selectedGalleryImg.type === 'online' ? 'Lớp học Zoom' : 'Thành phẩm'}
              </span>
              <p className="text-gray-800 text-sm sm:text-base font-extrabold leading-relaxed">
                {selectedGalleryImg.caption}
              </p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
