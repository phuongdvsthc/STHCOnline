export interface Module {
  id: string;
  title: string;
  description: string;
  duration: string;
  lessons: string[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface Course {
  id: string;
  code: string;
  title: string;
  category: 'hotel' | 'fb' | 'culinary' | 'tour' | 'barista';
  categoryLabel: string;
  shortDesc: string;
  description: string;
  duration: string; // e.g. "2 tháng", "3 tháng"
  level: 'Trung cấp' | 'Sơ cấp' | 'Chuyên đề';
  tuition: string;
  image: string;
  careerOpportunities: string[];
  skillsGained: string[];
  modules: Module[];
  quizzes: QuizQuestion[];
  demoVideo: string; // Embed YouTube URL
}

export const COURSES: Course[] = [
  {
    id: "thuyet-minh-vien-tai-diem",
    code: "E-GUIDE",
    title: "E-TourGuide: Nghiệp Vụ Thuyết Minh Viên Tại Điểm (Elearning + Online)",
    category: "tour",
    categoryLabel: "Hướng dẫn Du lịch",
    shortDesc: "Đào tạo kỹ năng thuyết minh danh thắng, giao tiếp khách hàng và ứng dụng công nghệ số trong dẫn tour tại chỗ.",
    description: "Khóa học 2 tháng kết hợp giữa Elearning tự chủ và các buổi thực hành trực tuyến (Online) tương tác. Học viên được học cách xây dựng kịch bản thuyết minh lôi cuốn, làm chủ ngôn ngữ cơ thể và ứng dụng các thiết bị thuyết minh không dây hiện đại.",
    duration: "2 tháng (Học Elearning + Gặp giảng viên Online)",
    level: "Sơ cấp",
    tuition: "3,200,000 VND / Toàn khóa",
    image: "https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&q=80&w=800",
    careerOpportunities: [
      "Thuyết minh viên tại các di tích lịch sử, danh lam thắng cảnh",
      "Hướng dẫn viên du lịch tại điểm (Local Guide) cho các khu du lịch nghỉ dưỡng lớn",
      "Cộng tác viên hướng dẫn tự do tại các bảo tàng, điểm tham quan",
      "Biên tập viên viết kịch bản audio guide du lịch công nghệ"
    ],
    skillsGained: [
      "Kỹ năng nói trước đám đông và truyền cảm hứng lịch sử - văn hóa",
      "Xây dựng bố cục kịch bản thuyết minh tour độc đáo và cá nhân hóa",
      "Sử dụng công nghệ thuyết minh số, audio-guide và định vị số",
      "Kỹ năng sơ cấp cứu cơ bản và điều phối đám đông"
    ],
    modules: [
      {
        id: "guide-m1",
        title: "Kịch Bản & Kỹ Thuật Thuyết Minh Số",
        description: "Phương pháp nghiên cứu tư liệu lịch sử, văn hóa và cấu trúc bài thuyết trình du lịch chuẩn.",
        duration: "30 giờ học số",
        lessons: [
          "Cấu trúc bài thuyết minh tại điểm 3 phần tiêu chuẩn",
          "Kỹ năng kiểm soát giọng nói, nhịp điệu và ngôn ngữ cơ thể",
          "Tích hợp công nghệ Audio Guide và QR Code thông tin"
        ]
      },
      {
        id: "guide-m2",
        title: "Xử Lý Tình Huống Tại Điểm & Giao Tiếp",
        description: "Cách làm chủ tâm lý đám đông, chăm sóc khách hàng và giải quyết sự cố phát sinh.",
        duration: "20 giờ thực hành online",
        lessons: [
          "Xử lý khi khách hàng đặt câu hỏi nhạy cảm hoặc tranh cãi",
          "Sơ cấp cứu cơ bản khi xảy ra chấn thương nhẹ tại điểm",
          "Giao tiếp đa văn hóa với khách du lịch quốc tế"
        ]
      }
    ],
    quizzes: [
      {
        id: "guide-q1",
        question: "Đâu là yếu tố quan trọng nhất để tạo nên sự thu hút trong 30 giây đầu tiên của bài thuyết minh?",
        options: [
          "Đọc chính xác toàn bộ danh sách các mốc lịch sử",
          "Lời chào ấn tượng, nụ cười thân thiện và một câu hỏi/câu chuyện mở đầu khơi gợi tò mò",
          "Yêu cầu khách đứng nghiêm túc lắng nghe",
          "Giới thiệu chi tiết lý lịch cá nhân của bản thân thuyết minh viên"
        ],
        correctAnswerIndex: 1,
        explanation: "Lời chào nồng ấm, nụ cười rạng rỡ và cách dẫn dắt bằng câu hỏi hay câu chuyện thú vị luôn là chìa khóa vàng để kết nối tâm hồn du khách ngay lập tức."
      }
    ],
    demoVideo: "https://www.youtube.com/embed/SOf-hZ9B_F8"
  },
  {
    id: "nghiep-vu-nha-hang",
    code: "E-RESTAURANT",
    title: "E-Restaurant: Nghiệp Vụ Phục Vụ Nhà Hàng Chuẩn VTOS (Elearning)",
    category: "fb",
    categoryLabel: "Dịch vụ Ăn uống & F&B",
    shortDesc: "Khóa học 3 tháng tự học trực tuyến chuẩn kỹ năng phục vụ bàn, set up bàn tiệc Âu - Á chuyên nghiệp.",
    description: "Chương trình thuần túy Elearning với hệ thống video HD cận cảnh từng thao tác chuẩn VTOS (Tiêu chuẩn kỹ năng nghề du lịch Việt Nam). Phù hợp cho nhân viên muốn nâng cao nghiệp vụ hoặc thi chứng chỉ nghề nhanh chóng.",
    duration: "3 tháng (Tự học Elearning qua Video HD)",
    level: "Sơ cấp",
    tuition: "2,800,000 VND / Toàn khóa",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=800",
    careerOpportunities: [
      "Nhân viên phục vụ bàn tại nhà hàng, khách sạn 3 - 5 sao",
      "Trưởng ca phục vụ (Shift Leader) tại các chuỗi F&B lớn",
      "Nhân viên dịch vụ yến tiệc, tiệc cưới, hội nghị chuyên nghiệp",
      "Tự kinh doanh và huấn luyện nhân viên cho nhà hàng gia đình"
    ],
    skillsGained: [
      "Quy trình set up bàn ăn sáng, trưa, tối theo phong cách Âu và Á",
      "Kỹ thuật bưng khay, rót rượu vang, phục vụ món ăn đúng chuẩn",
      "Kỹ năng đón tiếp khách, lấy order và giải quyết khiếu nại bàn",
      "Vệ sinh an toàn thực phẩm và quy tắc an toàn trong nhà hàng"
    ],
    modules: [
      {
        id: "nh-m1",
        title: "Setup Bàn Ăn & Phân Biệt Công Cụ",
        description: "Học cách phân loại các dụng cụ thủy tinh, dao muỗng nĩa bạc và sắp xếp bàn ăn tiêu chuẩn.",
        duration: "35 giờ học số",
        lessons: [
          "Phân loại các dòng ly vang, ly nước, muỗng nĩa",
          "Setup bàn Ala Carte Âu và Buffet Á",
          "Nghệ thuật xếp khăn ăn (Napkin folding) tinh tế"
        ]
      },
      {
        id: "nh-m2",
        title: "Quy Trình Phục Vụ Tại Bàn Chuẩn",
        description: "Chi tiết các bước từ đón khách, phục vụ thức uống, lên món ăn đến thanh toán tiễn khách.",
        duration: "30 giờ video HD",
        lessons: [
          "Kỹ thuật bưng khay phục vụ (Tray carrying) không lắc",
          "Quy trình mở và rót rượu vang tại bàn",
          "Thao tác dọn bàn ăn (Clearing) và thanh toán hóa đơn"
        ]
      }
    ],
    quizzes: [
      {
        id: "nh-q1",
        question: "Khi phục vụ rượu vang trắng tại bàn, thứ tự ưu tiên rót cho khách như thế nào?",
        options: [
          "Rót cho chủ tiệc trước tiên",
          "Rót cho phụ nữ lớn tuổi nhất, các phụ nữ khác, nam giới, chủ tiệc rót cuối cùng",
          "Rót ngẫu nhiên ai gần thì rót trước",
          "Rót từ trái qua phải không phân biệt nam nữ"
        ],
        correctAnswerIndex: 1,
        explanation: "Trong quy chuẩn giao tế nhà hàng quốc tế (VTOS/SOP), luôn ưu tiên phục vụ phụ nữ (từ lớn tuổi đến trẻ tuổi), sau đó đến nam giới, và người đặt tiệc/chủ tiệc luôn được rót cuối cùng."
      }
    ],
    demoVideo: "https://www.youtube.com/embed/t83rMvIPh-g"
  },
  {
    id: "nghiep-vu-tiep-tan",
    code: "E-RECEPTIONIST",
    title: "E-Receptionist: Nghiệp Vụ Tiếp Tân Khách Sạn Thời Đại Số (Elearning)",
    category: "hotel",
    categoryLabel: "Quản trị Khách sạn",
    shortDesc: "Làm chủ quy trình check-in/check-out, vận hành hệ thống PMS trực tuyến và kỹ năng giao tiếp tiền sảnh.",
    description: "Khóa học 3 tháng trực tuyến trang bị cho học viên toàn bộ lý thuyết nghiệp vụ tiền sảnh (Front Office). Học viên được cấp tài khoản thực hành ảo trên hệ thống PMS quản lý khách sạn hiện đại.",
    duration: "3 tháng (Elearning + Thực hành PMS ảo)",
    level: "Sơ cấp",
    tuition: "3,500,000 VND / Toàn khóa",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800",
    careerOpportunities: [
      "Nhân viên lễ tân khách sạn 3 - 5 sao",
      "Nhân viên chăm sóc khách hàng (Guest Relations Officer)",
      "Điện thoại viên bộ phận tổng đài khách sạn (Operator)",
      "Đại diện check-in tại các căn hộ dịch vụ cao cấp, resort"
    ],
    skillsGained: [
      "Làm chủ quy trình check-in và check-out cho khách lẻ và đoàn",
      "Sử dụng thành thạo phần mềm PMS quản lý buồng phòng, đặt phòng",
      "Kỹ năng xử lý phàn nàn của khách hàng chuyên nghiệp",
      "Kiến thức thanh toán, thu ngân và báo cáo ca lễ tân"
    ],
    modules: [
      {
        id: "tt-m1",
        title: "Chào Đón Khách & Làm Thủ Tục Check-in",
        description: "Phương pháp tiếp cận khách, xác minh thông tin đặt phòng và bàn giao khóa phòng.",
        duration: "40 giờ thực hành PMS",
        lessons: [
          "Quy trình đón tiếp và đăng ký tạm trú cho khách lẻ (FIT)",
          "Xử lý khi khách đến sớm (Early Check-in) hoặc chưa dọn phòng",
          "Kỹ năng bán thêm phòng (Upselling) tại quầy"
        ]
      },
      {
        id: "tt-m2",
        title: "Quy Trình Check-out & Báo Cáo Ca",
        description: "Kiểm tra chi phí phụ trội, xuất hóa đơn và tiễn khách chu đáo.",
        duration: "30 giờ tự học",
        lessons: [
          "Đối chiếu hóa đơn tiêu dùng (Mini bar, Nhà hàng) với PMS",
          "Quy trình Check-out nhanh và Express Check-out",
          "Bàn giao quỹ ca và làm báo cáo doanh thu ca trực"
        ]
      }
    ],
    quizzes: [
      {
        id: "tt-q1",
        question: "Khi phát hiện khách hàng có đặt phòng trước nhưng hệ thống PMS báo hết phòng (Overbooking), lễ tân nên xử lý thế nào?",
        options: [
          "Đổ lỗi cho hệ thống phần mềm và từ chối khách",
          "Bình tĩnh xin lỗi chân thành, chủ động nâng hạng phòng miễn phí hoặc chuyển sang khách sạn đối tác cùng đẳng cấp kèm bồi thường hợp lý",
          "Yêu cầu khách tự đi tìm khách sạn khác",
          "Đóng cửa quầy lễ tân trốn tránh"
        ],
        correctAnswerIndex: 1,
        explanation: "Xử lý Overbooking chuẩn 5 sao là nhận trách nhiệm về phía khách sạn, nâng hạng phòng trống cao hơn miễn phí, hoặc sắp xếp phòng tại khách sạn đối tác có chất lượng tương đương/cao hơn, hỗ trợ chi phí di chuyển và bồi hoàn thỏa đáng."
      }
    ],
    demoVideo: "https://www.youtube.com/embed/UWe9_K-p_0w"
  },
  {
    id: "nghiep-vu-buong-phong",
    code: "E-HOUSEKEEPING",
    title: "E-Housekeeping: Nghiệp Vụ Buồng Phòng Chuẩn 5 Sao (Elearning)",
    category: "hotel",
    categoryLabel: "Quản trị Khách sạn",
    shortDesc: "Đào tạo dọn phòng tiêu chuẩn, kiểm soát hóa chất, quản lý kho vải và giám sát chất lượng buồng phòng.",
    description: "Khóa học 2 tháng cung cấp đầy đủ video hướng dẫn thực tế về quy trình dọn dẹp buồng phòng, sắp xếp đồ dùng, quản lý minibar và kiểm soát đồ đạc thất lạc (Lost & Found). Đảm bảo học viên nắm vững chuẩn 5 sao quốc tế.",
    duration: "2 tháng (Học qua Video HD trực quan)",
    level: "Sơ cấp",
    tuition: "2,500,000 VND / Toàn khóa",
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&q=80&w=800",
    careerOpportunities: [
      "Nhân viên buồng phòng (Room Attendant) tại các resort, khách sạn",
      "Nhân viên giặt là (Laundry) chuyên nghiệp",
      "Giám sát buồng phòng (Floor Supervisor) sau khi tích lũy kinh nghiệm",
      "Nhân viên kiểm soát chất lượng dịch vụ dọn dẹp homestay, villa"
    ],
    skillsGained: [
      "Kỹ thuật trải ga giường (Bed making) cực nhanh và phẳng phiu",
      "Quy trình lau chùi, diệt khuẩn nhà tắm và phòng ngủ chuẩn hóa",
      "An toàn hóa chất, cách sử dụng đồ bảo hộ lao động",
      "Quản lý hóa đơn minibar và quy trình xử lý Lost & Found"
    ],
    modules: [
      {
        id: "bp-m1",
        title: "Quy Trình Dọn Phòng Chuẩn 5 Sao",
        description: "Hướng dẫn chi tiết thứ tự dọn phòng khách đi và dọn phòng khách đang lưu trú.",
        duration: "30 giờ video HD",
        lessons: [
          "Quy tắc gõ cửa phòng và bước vào phòng khách",
          "Kỹ thuật trải ga giường góc 45 độ chuẩn y tế",
          "Lau dọn nhà vệ sinh và bổ sung đồ amenities tiêu hao"
        ]
      },
      {
        id: "bp-m2",
        title: "Kiểm Soát Tài Sản & Sự Cố",
        description: "Phương pháp xử lý các đồ dùng hư hỏng, kiểm kê đồ uống và xử lý đồ khách bỏ quên.",
        duration: "20 giờ học số",
        lessons: [
          "Kiểm kê và ghi nhận hóa đơn đồ uống tủ lạnh (Minibar)",
          "Quy trình báo cáo tài sản bị hỏng hóc cho bộ phận Kỹ thuật",
          "Đăng ký thông tin và lưu trữ đồ đạc Lost & Found"
        ]
      }
    ],
    quizzes: [
      {
        id: "bp-q1",
        question: "Quy tắc gõ cửa phòng khách (Knocking rule) chuẩn của nhân viên buồng phòng là gì?",
        options: [
          "Dùng chìa khóa gõ mạnh vào cửa liên tục",
          "Gõ cửa nhẹ nhàng 3 tiếng bằng đốt ngón tay, xưng danh 'Housekeeping', đợi 10 giây, lặp lại tối đa 3 lần trước khi mở khóa từ từ",
          "Tự động mở cửa bước vào không cần gõ",
          "Gõ cửa một lần rồi mở khóa vào ngay lập tức"
        ],
        correctAnswerIndex: 1,
        explanation: "Để tôn trọng tuyệt đối quyền riêng tư của khách hàng, nhân viên phải gõ cửa 3 lần bằng đốt ngón tay, nói rõ bộ phận 'Housekeeping', mỗi lần cách nhau khoảng 10 giây. Chỉ khi không có tiếng phản hồi mới được mở khóa bước vào."
      }
    ],
    demoVideo: "https://www.youtube.com/embed/9B_KzveXW4w"
  },
  {
    id: "bep-chay",
    code: "E-VEGAN",
    title: "Green Culinary: Nghệ Thuật Chế Biến Món Chay Dinh Dưỡng (Elearning + Online)",
    category: "culinary",
    categoryLabel: "Kỹ thuật Chế biến Món ăn",
    shortDesc: "Chuyên đề bếp chay hiện đại, kết hợp hài hòa dinh dưỡng thực vật, trình bày đĩa ăn nghệ thuật.",
    description: "Khóa học 2 tháng cập nhật xu hướng ăn chay thực dưỡng toàn cầu. Học trực tuyến công thức độc quyền từ các đầu bếp danh tiếng, cách sử dụng gia vị tự nhiên làm nổi bật hương vị rau củ mà không dùng bột ngọt.",
    duration: "2 tháng (Elearning + Livestream trực tiếp với Bếp trưởng)",
    level: "Chuyên đề",
    tuition: "3,800,000 VND / Toàn khóa",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800",
    careerOpportunities: [
      "Đầu bếp món chay tại các nhà hàng chay, resort nghỉ dưỡng",
      "Khởi nghiệp kinh doanh quán ăn, dịch vụ cơm hộp chay dinh dưỡng",
      "Chuyên gia tư vấn thực đơn chay cho các chuỗi ẩm thực lớn",
      "Nâng cao tay nghề nấu ăn dinh dưỡng lành mạnh cho gia đình"
    ],
    skillsGained: [
      "Làm chủ 20 công thức món chay Á - Âu sang trọng, bắt mắt",
      "Kỹ thuật ninh nước dùng rau củ ngọt thanh tự nhiên",
      "Cách kết hợp các nhóm protein thực vật (đậu hũ, nấm, hạt) cân bằng",
      "Trình bày đĩa ăn phong cách Fine Dining hiện đại"
    ],
    modules: [
      {
        id: "vc-m1",
        title: "Nền Tảng Bếp Chay Dinh Dưỡng",
        description: "Hiểu sâu về các nguyên liệu thực vật giàu đạm, các dòng nấm quý và phương pháp bảo quản.",
        duration: "20 giờ học trực tuyến",
        lessons: [
          "Bí quyết nấu nước dùng chay từ củ quả ngọt đậm không hóa chất",
          "Chế biến các loại xốt chay nền tảng (xốt nấm, xốt mè rang)",
          "An toàn vệ sinh trong khâu xử lý rau củ hữu cơ"
        ]
      },
      {
        id: "vc-m2",
        title: "Thực Hành Món Chay Á - Âu Cao Cấp",
        description: "Học viên xem video hướng dẫn chi tiết và tham gia lớp Livestream giải đáp kỹ thuật nấu.",
        duration: "20 giờ thực hành online",
        lessons: [
          "Bún nấm thạch thảo cô đặc & Phở chay ngát hương",
          "Gỏi cuốn hoa đồng nội & Nấm đùi gà áp chảo xốt tiêu đen",
          "Nghệ thuật Plating - Trang trí món ăn chay sang trọng"
        ]
      }
    ],
    quizzes: [
      {
        id: "vc-q1",
        question: "Bí quyết chính để tạo ra nước dùng chay ngọt thanh đậm đà tự nhiên là gì?",
        options: [
          "Bỏ thật nhiều đường tinh luyện và mì chính",
          "Ninh chậm (Simmering) các loại củ quả có vị ngọt sâu như củ sắn, bắp ngọt, lê, hành tây, mướp hương cùng rễ tranh trong thời gian thích hợp",
          "Nấu nước sôi thả rau cải vào múc ra ngay",
          "Sử dụng phẩm màu và hương liệu nhân tạo"
        ],
        correctAnswerIndex: 1,
        explanation: "Nước dùng chay tinh tế được ninh nhỏ lửa từ các loại củ quả giàu đường tự nhiên kết hợp rễ ngò, hành baro nướng giúp nước trong, thơm ngọt thanh nhẹ mà không bị đục hay có mùi nồng."
      }
    ],
    demoVideo: "https://www.youtube.com/embed/pCnd3KzO8wM"
  },
  {
    id: "dim-sum",
    code: "E-DIMSUM",
    title: "Dim Sum Specialist: Chuyên Đề Chế Biến Dim Sum Thượng Hạng (Elearning + Online)",
    category: "culinary",
    categoryLabel: "Kỹ thuật Chế biến Món ăn",
    shortDesc: "Làm chủ nghệ thuật nhồi bột, tạo nếp gấp vỏ bánh Há Cảo, Xíu Mại, Bánh Bao Thượng Hải chuẩn Quảng Đông.",
    description: "Khóa học chuyên đề 1.5 tháng tập trung vào các kỹ năng tạo hình thủ công tinh xảo của ẩm thực Trung Hoa. Các bài học video độ nét cao quay cận cảnh đôi bàn tay thợ cả nhào nặn vỏ bánh trong mờ (bột tàn mỳ).",
    duration: "1.5 tháng (Elearning + 3 buổi Livestream)",
    level: "Chuyên đề",
    tuition: "4,200,000 VND / Toàn khóa",
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&q=80&w=800",
    careerOpportunities: [
      "Đầu bếp chuyên về Dim Sum tại các khách sạn, nhà hàng Hoa lớn",
      "Chủ tiệm bánh há cảo, điểm tâm sáng Trung Hoa cao cấp",
      "Nâng cấp thực đơn cho các chuỗi nhà hàng Á Đông hiện tại",
      "Thợ làm bánh thủ công phục vụ tiệc cao cấp theo yêu cầu"
    ],
    skillsGained: [
      "Kỹ thuật xử lý bột tàn mỳ, bột năng đạt độ trong suốt dẻo dai",
      "Thành thạo tối thiểu 8 kiểu xếp nếp xếp cánh hoa há cảo",
      "Kỹ thuật trộn nhân tôm thịt giòn ngọt, mọng nước",
      "Sử dụng xửng hấp tre và căn chỉnh thời gian nhiệt độ hấp hoàn hảo"
    ],
    modules: [
      {
        id: "ds-m1",
        title: "Bí Quyết Nhào Bột & Làm Nhân Giòn Ngọt",
        description: "Phương pháp kiểm soát nhiệt độ nước khi trộn bột và kỹ thuật 'quết' nhân tôm thịt đạt độ giòn dai tự nhiên.",
        duration: "15 giờ video",
        lessons: [
          "Công thức trộn bột tàn mỳ làm há cảo pha lê",
          "Kỹ thuật quết nhân tôm tươi giòn sần sật không nát",
          "Pha chế nước chấm xì dầu giấm đỏ chuẩn vị Hồng Kông"
        ]
      },
      {
        id: "ds-m2",
        title: "Nghệ Thuật Tạo Hình Thủ Công",
        description: "Thực hành xếp nếp xếp cánh sò há cảo, xếp nếp xíu mại hoa đào và bánh bao xá xíu.",
        duration: "15 giờ thực hành trực tuyến",
        lessons: [
          "Kỹ thuật dùng dao cán mỏng vỏ há cảo hình tròn đồng đều",
          "Thực hành há cảo tôm 12 nếp xếp truyền thống",
          "Học hấp Dim Sum đúng cách kiểm soát hơi nước tủ hấp"
        ]
      }
    ],
    quizzes: [
      {
        id: "ds-q1",
        question: "Loại bột nào là thành phần chính để tạo nên lớp vỏ há cảo trong suốt, nhìn thấy rõ nhân tôm đỏ hồng bên trong?",
        options: [
          "Bột mỳ đa dụng thông thường",
          "Bột tàn mỳ (Wheat Starch) kết hợp bột năng",
          "Bột gạo tẻ truyền thống",
          "Bột nếp nương tự nhiên"
        ],
        correctAnswerIndex: 1,
        explanation: "Bột tàn mỳ (Wheat Starch) đã loại bỏ gluten tinh bột là nguyên liệu duy nhất tạo nên độ trong vắt như pha lê của vỏ há cảo Quảng Đông. Khi kết hợp với một chút bột năng sẽ tăng độ dai dẻo để dễ xếp nếp."
      }
    ],
    demoVideo: "https://www.youtube.com/embed/fD59y72n39w"
  },
  {
    id: "mon-viet",
    code: "E-VIETNAMESE",
    title: "Vietnamese Cuisine Masterclass: Tinh Hoa Món Việt Hiện Đại (Elearning + Online)",
    category: "culinary",
    categoryLabel: "Kỹ thuật Chế biến Món ăn",
    shortDesc: "Học bí quyết nấu các món ăn quốc hồn quốc túy Phở, Bún chả, Gỏi cuốn nâng cấp theo tiêu chuẩn nhà hàng cao cấp.",
    description: "Khóa học 2 tháng giới thiệu các phương pháp chế biến ẩm thực Việt Nam đậm đà, trình bày đĩa ăn đương đại nhưng vẫn giữ nguyên vẹn cái hồn truyền thống. Rất thích hợp cho người có định hướng mở quán ăn Việt tại nước ngoài.",
    duration: "2 tháng (Học Elearning + Online sửa bài)",
    level: "Chuyên đề",
    tuition: "3,600,000 VND / Toàn khóa",
    image: "https://images.unsplash.com/photo-1583096114844-06ce5a5f2171?auto=format&fit=crop&q=80&w=800",
    careerOpportunities: [
      "Đầu bếp chính tại các nhà hàng món Việt cao cấp, resort",
      "Khởi nghiệp kinh doanh quán ăn sáng (Phở bò, bún bò Huế, bún chả)",
      "Giảng viên dạy nấu ăn món Việt cho khách du lịch nước ngoài",
      "Bếp trưởng bếp ăn đại sứ quán, nhà văn hóa ẩm thực"
    ],
    skillsGained: [
      "Bí quyết hầm xương bò nấu Phở trong veo, thơm ngát thảo mộc",
      "Kỹ thuật pha nước chấm chua ngọt đa năng chuẩn vị 3 miền",
      "Phương pháp nướng thịt bún chả thơm nức mũi không cháy khét",
      "Kỹ năng Plating (Trình bày) món Việt theo phong cách hiện đại"
    ],
    modules: [
      {
        id: "vi-m1",
        title: "Bí Quyết Nước Dùng Phở & Bún Bò Huế",
        description: "Phương pháp nướng gừng hành, xử lý xương bò và phối hợp gia vị thảo mộc hạt ngò, quế, hồi.",
        duration: "25 giờ học số",
        lessons: [
          "Xử lý và tẩy mùi xương bò, xương heo đúng cách",
          "Kỹ thuật hầm xương kiểm soát bọt giữ nước dùng trong veo",
          "Rang và ủ các loại thảo mộc giữ hương thơm bền lâu"
        ]
      },
      {
        id: "vi-m2",
        title: "Nghệ Thuật Cuốn & Nướng Món Việt",
        description: "Thực hành gỏi cuốn tôm thịt, chả giò giòn rụm và thịt nướng xiên truyền thống.",
        duration: "15 giờ thực hành trực tuyến",
        lessons: [
          "Công thức pha nước mắm chua ngọt chuẩn vị Bắc - Trung - Nam",
          "Bí quyết làm chả giò giòn lâu từ bánh tráng rế",
          "Ướp thịt nướng với sả nghệ thơm lừng hấp dẫn"
        ]
      }
    ],
    quizzes: [
      {
        id: "vi-q1",
        question: "Để nước dùng Phở Bò có mùi thơm ấm đặc trưng sâu lắng, những gia vị thảo mộc nào bắt buộc phải nướng thơm trước khi cho vào túi lọc?",
        options: [
          "Hạt tiêu đen và tỏi củ",
          "Quế chi, hoa hồi, thảo quả, tiểu hồi, hạt ngò và hành tím, gừng",
          "Sả cây và lá chanh tươi",
          "Ớt bột và dầu điều màu"
        ],
        correctAnswerIndex: 1,
        explanation: "Bộ gia vị quế, hồi, thảo quả, hạt ngò nướng kết hợp cùng hành gừng nướng cháy xém lột vỏ là linh hồn tạo nên hương thơm huyền thoại cuốn hút của tô Phở truyền thống."
      }
    ],
    demoVideo: "https://www.youtube.com/embed/qre6v8lJpGg"
  },
  {
    id: "mon-as",
    code: "E-ASIAN",
    title: "Pan-Asian Culinary Arts: Chuyên Đề Ẩm Thực Á Đông Tinh Tế (Elearning + Online)",
    category: "culinary",
    categoryLabel: "Kỹ thuật Chế biến Món ăn",
    shortDesc: "Đột phá tay nghề bếp với các món ăn đặc trưng Trung Hoa, Nhật Bản, Thái Lan, Hàn Quốc hiện đại.",
    description: "Khóa học 3 tháng khai phóng thế giới gia vị phong phú của châu Á. Học viên được học cách cân bằng ngũ vị của ẩm thực Thái, kỹ thuật làm sushi chuẩn Nhật và bí quyết xốt cay Hàn Quốc độc đáo qua video hướng dẫn.",
    duration: "3 tháng (Elearning bài bản + Video chữa bài)",
    level: "Chuyên đề",
    tuition: "4,000,000 VND / Toàn khóa",
    image: "https://images.unsplash.com/photo-1496116211227-7c3ccb8f58c9?auto=format&fit=crop&q=80&w=800",
    careerOpportunities: [
      "Đầu bếp chuyên món Á tại các khách sạn lớn, du thuyền quốc tế",
      "Chủ quán ăn phong cách ẩm thực Hàn - Nhật trẻ trung hoặc đồ Thái cay nồng",
      "Quản lý bếp chuỗi nhà hàng lẩu, đồ nướng Á Đông",
      "Giám sát thực đơn tiệc buffet Á cao cấp"
    ],
    skillsGained: [
      "Làm chủ kỹ thuật sử dụng chảo lòng sâu (Wok hei) nướng xém thơm",
      "Kỹ thuật cuốn Sushi, Sashimi tươi ngon đẹp mắt",
      "Pha chế xốt Tom Yum cay chua kích thích vị giác",
      "Phương pháp muối kim chi cải thảo lên men chuẩn vị Hàn Quốc"
    ],
    modules: [
      {
        id: "as-m1",
        title: "Sốt Á Đông & Kỹ Thuật Chảo Lửa (Wok)",
        description: "Nắm giữ công thức 5 loại xốt Á đa dụng và kỹ năng lắc chảo kiểm soát ngọn lửa hồng.",
        duration: "30 giờ video HD",
        lessons: [
          "Kỹ thuật tạo hương thơm khói chảo (Wok Hei) độc đáo",
          "Sốt xào đa năng Hồng Kông & Sốt ớt Thái ngọt",
          "Xử lý và giữ độ giòn ngọt của hải sản trong lò xào"
        ]
      },
      {
        id: "as-m2",
        title: "Thực Hành Món Hàn - Nhật - Thái Đặc Trưng",
        description: "Phương pháp sơ chế cá hồi sống, muối kim chi tươi và nấu súp cà ri dừa thơm ngậy.",
        duration: "20 giờ online trực tuyến",
        lessons: [
          "Kỹ thuật trộn giấm cơm làm cuốn Sushi dẻo mịn",
          "Nấu súp Tom Yum Goong chuẩn hải sản chua cay",
          "Kim chi cải thảo truyền thống lên men tự nhiên"
        ]
      }
    ],
    quizzes: [
      {
        id: "as-q1",
        question: "Thuật ngữ 'Wok Hei' (Hơi thở của chảo) trong ẩm thực Trung Hoa biểu thị điều gì?",
        options: [
          "Món ăn nguội lạnh không có khói bốc lên",
          "Hương thơm xém lửa nhẹ độc đáo tỏa ra khi món ăn được đảo lắc nhanh tay trên chảo lòng sâu ở nhiệt độ cực cao",
          "Chảo nấu bị khét đen làm cháy thực phẩm",
          "Món ăn luộc chín mềm không dùng dầu mỡ"
        ],
        correctAnswerIndex: 1,
        explanation: "Wok Hei là đỉnh cao kỹ thuật bếp Trung Hoa, khi dầu ăn bốc hơi hóa sương tiếp xúc trực tiếp với ngọn lửa lớn bao quanh lòng chảo, bám nhẹ vào bề mặt thực phẩm tạo ra lớp caramen thơm lừng độc đáo."
      }
    ],
    demoVideo: "https://www.youtube.com/embed/69R5Kx2LAtM"
  },
  {
    id: "mon-au",
    code: "E-EUROPEAN",
    title: "Modern European Cuisine: Kỹ Thuật Bếp Âu Đương Đại (Elearning + Online)",
    category: "culinary",
    categoryLabel: "Kỹ thuật Chế biến Món ăn",
    shortDesc: "Chinh phục kỹ thuật làm nước xốt mẹ (Mother Sauces), nướng Steak chuẩn nhiệt độ và trình bày Fine Dining.",
    description: "Khóa học 3 tháng dành cho những ai đam mê ẩm thực Pháp, Ý cổ điển và biến tấu đương đại. Học trực tuyến phương pháp làm chín thịt mọng nước (Braising, Pan-searing) và trang trí đĩa ăn đẳng cấp sao Michelin.",
    duration: "3 tháng (Elearning + Livestream sửa bài thực hành)",
    level: "Chuyên đề",
    tuition: "4,500,000 VND / Toàn khóa",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800",
    careerOpportunities: [
      "Đầu bếp món Âu tại các khách sạn 4 - 5 sao hoặc nhà hàng Fine Dining",
      "Chuyên gia thiết kế thực đơn tiệc cưới phong cách phương Tây",
      "Quản lý giám sát chất lượng bếp Âu tại các khu nghỉ dưỡng cao cấp",
      "Khởi nghiệp kinh doanh quán bít tết, mỳ Ý cao cấp tự phục vụ"
    ],
    skillsGained: [
      "Pha chế 5 dòng nước xốt mẹ kinh điển của ẩm thực Pháp",
      "Làm chủ nhiệt độ áp chảo thịt bò đạt độ chín yêu cầu (Medium Rare, Medium)",
      "Kỹ năng chuẩn bị bột làm mỳ Ý thủ công Pasta dai mượt hoàn hảo",
      "Bố cục đĩa ăn cân bằng, phối màu sang trọng bắt mắt"
    ],
    modules: [
      {
        id: "eu-m1",
        title: "Nước Xốt Mẹ Pháp & Súp Âu Cổ Điển",
        description: "Phương pháp làm nước dùng cốt nâu (Brown Stock) và xốt bơ trứng ấm áp.",
        duration: "35 giờ tự học số",
        lessons: [
          "Kỹ thuật làm chất làm đặc Roux và xốt trắng Béchamel",
          "Chế biến nước xốt Demiglace đậm đà từ xương ống nướng",
          "Nấu súp kem bí đỏ mịn màng không bị vón cục"
        ]
      },
      {
        id: "eu-m2",
        title: "Thực Hành Món Chính Steak & Pasta",
        description: "Kỹ thuật áp chảo bít tết mọng nước thơm bơ tỏi thảo mộc và luộc pasta đạt chuẩn Al Dente.",
        duration: "25 giờ thực hành online",
        lessons: [
          "Áp chảo Ribeye Steak với bơ, hương thảo Rosemary chuẩn nhiệt độ",
          "Làm Pasta Bolognese (Mỳ Ý sốt bò bằm) truyền thống",
          "Kỹ thuật trang trí đĩa ăn quệt xốt nghệ thuật"
        ]
      }
    ],
    quizzes: [
      {
        id: "eu-q1",
        question: "Độ chín của miếng bít tết (Steak) khi sờ tay cảm nhận thấy có độ mềm đàn hồi như cơ lòng bàn tay dưới ngón cái khi khép nhẹ ngón áp út là độ chín nào?",
        options: [
          "Rare (Tái đỏ nhiều nước)",
          "Medium Rare (Hơi tái, hồng hào mọng nước lý tưởng)",
          "Well Done (Chín hoàn toàn khô ráo)",
          "Raw (Thô sống hoàn toàn)"
        ],
        correctAnswerIndex: 1,
        explanation: "Medium Rare là độ chín hoàn hảo nhất của thịt bò áp chảo, khi miếng thịt đạt khoảng 55-57°C, cơ thịt dẻo đàn hồi nhẹ, giữ nguyên độ mềm ngậy ngọt thơm tự nhiên."
      }
    ],
    demoVideo: "https://www.youtube.com/embed/Zz_p2U_zRRs"
  },
  {
    id: "tra-sua-sinh-to",
    code: "E-MILKTEA",
    title: "Active Barista: Pha Chế Sinh Tố & Trà Sữa Xu Hướng Mới (Elearning + Online)",
    category: "barista",
    categoryLabel: "Pha chế & Barista",
    shortDesc: "Làm chủ trọn bộ công thức trà sữa trân châu hoàng kim, trà trái cây nhiệt đới tươi mát và sinh tố tầng sắc màu.",
    description: "Khóa học 1.5 tháng cập nhật nhanh nhất các dòng thức uống 'hot trend' của giới trẻ. Học viên học qua video HD chất lượng cao về phương pháp ủ trà thơm đậm không chát, cách làm topping thạch trân châu dẻo mịn.",
    duration: "1.5 tháng (Học Elearning + Online livestream)",
    level: "Sơ cấp",
    tuition: "3,000,000 VND / Toàn khóa",
    image: "https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&q=80&w=800",
    careerOpportunities: [
      "Nhân viên pha chế chính tại các thương hiệu trà sữa, cà phê lớn",
      "Khởi nghiệp mở quán trà sữa, trà trái cây hoặc kiosk nước ép hiện đại",
      "Quản lý giám sát quầy bar đồ uống không cồn cho chuỗi F&B",
      "Chuyên viên sáng tạo đồ uống mới (R&D Drink Developer)"
    ],
    skillsGained: [
      "Bí quyết ủ trà đen, trà nhài, trà ô long đạt chuẩn hương sắc",
      "Cách làm kem cheese muối biển bông mịn béo ngậy trang trí",
      "Kỹ thuật phân tầng sinh tố trái cây đẹp mắt không bị hòa lẫn",
      "Quản lý nguyên liệu pha chế, định lượng cost ly nước tối ưu"
    ],
    modules: [
      {
        id: "mt-m1",
        title: "Ủ Trà Nền & Topping Thạch Thủ Công",
        description: "Phương pháp canh nhiệt độ nước và thời gian ủ giữ trọn vẹn hương trà tự nhiên, làm trân châu hoàng kim.",
        duration: "20 giờ học số",
        lessons: [
          "Nhiệt độ nước tối ưu cho Trà đen, Trà xanh và Ô long",
          "Nấu trân châu dai mềm ngâm đường nâu thơm lừng",
          "Đánh bông lớp màng sữa Macchiato béo ngậy"
        ]
      },
      {
        id: "mt-m2",
        title: "Trà Trái Cây Hiện Đại & Sinh Tố Layer",
        description: "Kỹ thuật lắc Shaker lạnh giải phóng hương thơm và phối màu sinh tố ly đẹp mắt.",
        duration: "15 giờ thực hành trực tuyến",
        lessons: [
          "Trà nhài đác thơm dâu tây lắc lạnh sảng khoái",
          "Sinh tố bơ xoài layer phân tầng rực rỡ bắt mắt",
          "Tính toán chi phí nguyên giá ly nước (Drink Costing)"
        ]
      }
    ],
    quizzes: [
      {
        id: "mt-q1",
        question: "Tại sao khi ủ trà xanh (Lục trà) để pha trà sữa trái cây, người ta tuyệt đối tránh dùng nước sôi sục 100°C?",
        options: [
          "Làm nước lâu nguội không pha được đá",
          "Làm trà bị cháy, giải phóng quá nhiều chất tannin gây vị chát đắng gắt và làm mất đi hương hoa nhài dịu nhẹ",
          "Làm trân châu bị chảy nhựa",
          "Làm nhạt màu nước trà"
        ],
        correctAnswerIndex: 1,
        explanation: "Lục trà nhạy cảm với nhiệt độ cao. Ủ nước từ 80°C - 85°C là khoảng nhiệt lý tưởng nhất giúp nước trà thơm dịu, vàng xanh trong và giữ được vị ngọt hậu tự nhiên thay vì chát đắng."
      }
    ],
    demoVideo: "https://www.youtube.com/embed/HmsFkP9r_gQ"
  },
  {
    id: "cafe-nghe-thuat",
    code: "E-LATTE",
    title: "Pro Barista: Nghệ Thuật Cà Phê & Latte Art Chuyên Nghiệp (Elearning + Online)",
    category: "barista",
    categoryLabel: "Pha chế & Barista",
    shortDesc: "Làm chủ máy pha Espresso hiện đại, kỹ thuật đánh sữa tạo bọt siêu mịn và vẽ tạo hình nghệ thuật Latte Art.",
    description: "Khóa học 2 tháng kết hợp lý thuyết số hóa và sửa bài vẽ Latte Art trực quan qua ứng dụng. Học viên được trang bị tư duy chuẩn chỉnh về chiết xuất cà phê hạt Arabica/Robusta hảo hạng.",
    duration: "2 months (Elearning lý thuyết + Zoom thực hành với Chuyên gia)",
    level: "Sơ cấp",
    tuition: "3,800,000 VND / Toàn khóa",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=800",
    careerOpportunities: [
      "Barista chuyên nghiệp tại các specialty coffee shop, khách sạn 5 sao",
      "Chủ quán cà phê máy pha hiện đại định hướng phân khúc trung cao cấp",
      "Quản lý, giám sát chất lượng quầy bar cà phê chuyên sâu",
      "Nhà đào tạo nghề Barista tự do hoặc R&D cà phê"
    ],
    skillsGained: [
      "Căn chỉnh cỡ xay hạt cà phê bột (Dial-in Espresso) chuẩn xác từng giây",
      "Kỹ thuật ép nén lực bã cà phê (Tamping) phẳng tuyệt đối",
      "Đánh bọt sữa mịn màng bóng bẩy như sơn ướt (Microfoam)",
      "Vẽ điêu luyện 3 hình Latte Art cơ bản: Trái tim, Tulip và Rosetta"
    ],
    modules: [
      {
        id: "lt-m1",
        title: "Chiết Xuất Espresso Tiêu Chuẩn",
        description: "Học cách căn chỉnh tỷ lệ bột cà phê và nước chiết xuất, áp suất máy pha 9 bar.",
        duration: "25 giờ học số",
        lessons: [
          "Phân biệt vị đắng Robusta và vị chua thanh Arabica",
          "Quy tắc 25 giây chiết xuất 30ml Espresso hoàn hảo",
          "Lớp bọt bồng bềnh Crema dầy dặn thơm ngậy"
        ]
      },
      {
        id: "lt-m2",
        title: "Đánh Sữa & Tạo Hình Nghệ Thuật",
        description: "Quy trình sục hơi tạo bọt sữa siêu mịn và kỹ năng lắc cổ tay đưa dòng sữa tạo hình.",
        duration: "25 giờ Zoom hướng dẫn",
        lessons: [
          "Góc nghiêng vòi sục và kỹ thuật kéo sữa tạo vòng xoáy",
          "Kỹ thuật vẽ hình Trái tim lãng mạn và chiếc lá Rosetta",
          "Vệ sinh bộ lọc cổng pha (Portafilter) và vòi hơi sục sữa"
        ]
      }
    ],
    quizzes: [
      {
        id: "lt-q1",
        question: "Đâu là đặc tính cốt lõi của bọt sữa đạt chuẩn vẽ hình nghệ thuật Latte Art?",
        options: [
          "Bọt sữa xốp bông nhiều bong bóng to như xà phòng",
          "Bọt sữa siêu nhỏ mịn (Microfoam), bóng bẩy như sơn ướt, nhiệt độ ấm khoảng 60°C - 65°C giúp kích hoạt vị ngọt của sữa tươi",
          "Sữa đun sôi sùng sục bốc khói nghi ngút",
          "Sữa tươi lạnh đổ trực tiếp vào cà phê không cần tạo bọt"
        ],
        correctAnswerIndex: 1,
        explanation: "Bọt sữa Microfoam đạt chuẩn có kết cấu sánh mịn như nhung, phản chiếu ánh sáng dịu nhẹ giúp thợ pha chế dễ dàng tạo hình tương phản đẹp sắc nét trên lớp Crema nâu sẫm của cà phê."
      }
    ],
    demoVideo: "https://www.youtube.com/embed/6_9lS7H6eDo"
  },
  {
    id: "ky-nang-giao-tiep",
    code: "E-COMM",
    title: "Hospitality English & Communication: Kỹ Năng Giao Tiếp Quốc Tế (Elearning + Online)",
    category: "hotel",
    categoryLabel: "Quản trị Khách sạn",
    shortDesc: "Đột phá khả năng giao tiếp tiếng Anh chuyên ngành Nhà hàng - Khách sạn, làm chủ ngôn ngữ cơ thể.",
    description: "Khóa học trực tuyến 2 tháng tập trung vào các tình huống đàm thoại thực tế chuẩn VTOS. Học viên thực hành giao tiếp tự tin, xử lý phàn nàn của du khách quốc tế qua các lớp thảo luận nhóm trực tiếp.",
    duration: "2 tháng (Elearning lý thuyết + 6 buổi Group thảo luận online)",
    level: "Sơ cấp",
    tuition: "3,100,000 VND / Toàn khóa",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800",
    careerOpportunities: [
      "Nhân viên dịch vụ khách hàng đa ngôn ngữ tại resort quốc tế",
      "Tiếp viên hàng không, tiếp viên tàu du lịch 5 sao",
      "Lễ tân, nhân viên buồng phòng, nhân viên F&B giao tiếp ngoại ngữ tốt",
      "Quản lý điều phối dịch vụ khách du lịch nước ngoài"
    ],
    skillsGained: [
      "Tiếng Anh giao tiếp chuyên ngành đón tiếp, giới thiệu dịch vụ, chỉ đường",
      "Quy tắc ứng xử lịch thiệp, tác phong đứng ngồi chuẩn mực quốc tế",
      "Kỹ năng lắng nghe thấu cảm và nắm bắt tâm lý khách hàng",
      "Xây dựng sự tự tin và phản xạ tiếng Anh tự nhiên không sợ sai"
    ],
    modules: [
      {
        id: "cm-m1",
        title: "Tác Phong & Tiếng Anh Giao Tiếp Cơ Bản",
        description: "Phương pháp tạo ấn tượng ban đầu tốt đẹp, các mẫu câu chào hỏi lịch sự và giới thiệu thực đơn.",
        duration: "25 giờ học số",
        lessons: [
          "Công thức cười mỉm thân thiện Eye-Contact chuẩn ngành dịch vụ",
          "Hội thoại đón tiếp khách hàng tại cửa chính và quầy lễ tân",
          "Mô tả nguyên liệu, hương vị món ăn bằng tiếng Anh thông dụng"
        ]
      },
      {
        id: "cm-m2",
        title: "Lắng Nghe Thấu Cảm & Sửa Sai Khúc Mắc",
        description: "Học cách làm xoa dịu khách hàng nóng giận, sử dụng công thức xử lý khiếu nại chuẩn.",
        duration: "15 giờ thảo luận online",
        lessons: [
          "Kỹ thuật nhắc lại thông tin (Paraphrasing) thể hiện sự lắng nghe",
          "Lời xin lỗi chuyên nghiệp bằng tiếng Anh khi dịch vụ gặp lỗi",
          "Thực hành đóng vai (Role-play) xử lý tình huống khẩn cấp"
        ]
      }
    ],
    quizzes: [
      {
        id: "cm-q1",
        question: "Công thức vàng FIRST khi đón tiếp khách hàng trực tiếp viết tắt của điều gì?",
        options: [
          "Fast, Intelligent, Respectful, Smart, Trustworthy",
          "Friendly Greeting (Chào hỏi thân thiện), Inquisitive Eye-contact (Ánh mắt cầu thị), Respectful smile (Nụ cười tôn trọng), Swift response (Phản hồi nhanh nhạy), Thankful attitude (Thái độ biết ơn)",
          "Find, Interrogate, Report, Solve, Terminate",
          "Chỉ là một từ thông dụng không có viết tắt"
        ],
        correctAnswerIndex: 1,
        explanation: "FIRST là bộ quy tắc ứng xử kinh điển giúp nhân viên ghi điểm tuyệt đối ngay giây đầu tiên chạm trán khách hàng bằng sự chân thành và tác phong dịch vụ đẳng cấp."
      }
    ],
    demoVideo: "https://www.youtube.com/embed/YI8GCHH93-Q"
  },
  {
    id: "cham-soc-khach-hang",
    code: "E-CARE",
    title: "Customer Care Excellence: Nghệ Thuật Chăm Sóc Khách Hàng Đỉnh Cao (Elearning)",
    category: "hotel",
    categoryLabel: "Quản trị Khách sạn",
    shortDesc: "Thấu hiểu hành trình khách hàng, thiết lập quy chuẩn dịch vụ cá nhân hóa chuẩn khách sạn quốc tế.",
    description: "Chương trình Elearning 2 tháng phân tích sâu sắc tâm lý khách hàng, giúp học viên tự xây dựng được tư duy 'Khách hàng là trung tâm' (Customer-Centric), tăng tỷ lệ khách quay lại vượt bậc.",
    duration: "2 tháng (Học Elearning tự chủ linh động)",
    level: "Sơ cấp",
    tuition: "2,600,000 VND / Toàn khóa",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800",
    careerOpportunities: [
      "Trưởng bộ phận chăm sóc khách hàng (Customer Service Manager)",
      "Giám sát dịch vụ khách hàng tại trung tâm thương mại, khu du lịch",
      "Chuyên viên giải quyết khiếu nại, khiếu nại dịch vụ trực tuyến",
      "Quản lý quan hệ khách hàng (CRM Specialist)"
    ],
    skillsGained: [
      "Vẽ sơ đồ hành trình trải nghiệm khách hàng (Customer Journey Map)",
      "Nhận diện 4 nhóm tính cách khách hàng DISC để giao tế linh hoạt",
      "Kỹ năng biến khủng hoảng dịch vụ thành cơ hội gắn kết trung thành",
      "Xây dựng và đo lường chỉ số hài lòng khách hàng NPS, CSAT"
    ],
    modules: [
      {
        id: "cc-m1",
        title: "Tư Duy Khách Hàng Là Trung Tâm",
        description: "Chuyển dịch từ phục vụ thông thường sang kiến tạo những khoảnh khắc bất ngờ đáng nhớ (WOW moments).",
        duration: "25 giờ học số",
        lessons: [
          "Hành trình trải nghiệm khách hàng từ trước, trong và sau dịch vụ",
          "Phân tích hành vi 4 nhóm tính cách khách hàng DISC phổ biến",
          "Thiết kế trải nghiệm dịch vụ cá nhân hóa dựa trên dữ liệu khách"
        ]
      },
      {
        id: "cc-m2",
        title: "Xử Lý Khủng Hoảng Dịch Vụ Chuẩn 5 Sao",
        description: "Phương pháp quản trị cảm xúc bản thân và xoa dịu những phàn nàn gay gắt.",
        duration: "15 giờ học số",
        lessons: [
          "Quy trình 5 bước LAST giải quyết khiếu nại triệt để",
          "Bồi hoàn dịch vụ thông minh không làm tổn hại lợi nhuận",
          "Đo lường chỉ số Net Promoter Score (NPS) định kỳ"
        ]
      }
    ],
    quizzes: [
      {
        id: "cc-q1",
        question: "Trong quy trình LAST giải quyết phàn nàn của khách, chữ L viết tắt của từ gì?",
        options: [
          "Listen (Lắng nghe tích cực, không ngắt lời để hiểu trọn vẹn nỗi lòng khách)",
          "Laugh (Cười cợt xoa dịu không khí)",
          "Leave (Rời đi chỗ khác gọi quản lý)",
          "Lecture (Giải thích giáo huấn lại khách)"
        ],
        correctAnswerIndex: 0,
        explanation: "L - Listen (Lắng nghe) là bước đầu tiên và cốt yếu nhất. Lắng nghe với sự đồng cảm cao độ giúp hạ nhiệt ngọn lửa tức giận của khách hàng tới 80% trước khi tìm giải pháp khắc phục."
      }
    ],
    demoVideo: "https://www.youtube.com/embed/RkcrS8mS8-o"
  },
  {
    id: "quan-tri-khach-san",
    code: "E-HOTEL-MGMT",
    title: "Smart Hotel Management: Quản Trị Khách Sạn Đương Đại (Elearning + Online)",
    category: "hotel",
    categoryLabel: "Quản trị Khách sạn",
    shortDesc: "Đào tạo tư duy quản lý vĩ mô, tối ưu hóa doanh thu phòng và quản trị nhân lực trong khách sạn số hóa.",
    description: "Khóa học 4 tháng nâng cao dành cho quản lý cấp trung hoặc người khởi nghiệp lưu trú. Tập trung vào các chỉ số kinh doanh cốt lõi (RevPAR, ADR, OCC) và nghệ thuật lập kế hoạch tài chính vận hành khách sạn.",
    duration: "4 tháng (Elearning + Chuyên đề Online với CEO)",
    level: "Trung cấp",
    tuition: "5,800,000 VND / Toàn khóa",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800",
    careerOpportunities: [
      "Quản lý điều hành khách sạn / Resort quy mô vừa và nhỏ (General Manager)",
      "Trưởng bộ phận buồng phòng, bộ phận tiền sảnh khách sạn 4 - 5 sao",
      "Giám đốc kinh doanh và tối ưu doanh thu khách sạn (Revenue Manager)",
      "Chủ đầu tư chuỗi Homestay, Boutique Hotel sành điệu"
    ],
    skillsGained: [
      "Phân tích dữ liệu và ra quyết định định giá phòng linh hoạt (Dynamic Pricing)",
      "Lập kế hoạch ngân sách và kiểm soát chi phí vận hành (P&L)",
      "Thiết kế tiêu chuẩn vận hành SOP (Standard Operating Procedure)",
      "Quản trị hiệu suất làm việc nhân sự thông qua KPIs"
    ],
    modules: [
      {
        id: "hm-m1",
        title: "Tối Ưu Doanh Thu & Tiếp Thị Lưu Trú",
        description: "Học cách kiểm soát kênh phân phối OTA (Agoda, Booking) và chiến lược định giá phòng mùa cao điểm.",
        duration: "40 giờ học số",
        lessons: [
          "Các chỉ số RevPAR, ADR, Occupancy Rate và cách tính",
          "Quản trị kênh phân phối trực tuyến Channel Manager",
          "Kế hoạch Marketing thu hút khách trực tiếp tránh phí hoa hồng"
        ]
      },
      {
        id: "hm-m2",
        title: "Vận Hành SOP & Quản Trị Tài Chính Vĩ Mô",
        description: "Phương pháp viết quy trình SOP và đọc hiểu bảng báo cáo kết quả kinh doanh khách sạn.",
        duration: "30 giờ chuyên đề trực tuyến",
        lessons: [
          "Xây dựng và giám sát quy trình SOP giữa các bộ phận",
          "Quản lý chi phí nhân sự và chi phí đồAmenities hao hụt",
          "Giải quyết các sự cố pháp lý tạm trú và an toàn phòng cháy"
        ]
      }
    ],
    quizzes: [
      {
        id: "hm-q1",
        question: "Chỉ số RevPAR (Revenue Per Available Room) được tính bằng công thức nào?",
        options: [
          "Tổng doanh thu chia cho tổng số khách lưu trú",
          "Doanh thu phòng chia cho tổng số phòng thực tế bán ra",
          "Giá phòng trung bình hàng ngày (ADR) nhân với tỷ lệ lấp đầy phòng (Occupancy Rate)",
          "Doanh thu ăn uống chia cho doanh thu phòng"
        ],
        correctAnswerIndex: 2,
        explanation: "RevPAR phản ánh chính xác hiệu quả kinh doanh của khách sạn vì nó kết hợp cả hai yếu tố: mức giá bán được (ADR) và năng lực lấp đầy phòng trống (OCC)."
      }
    ],
    demoVideo: "https://www.youtube.com/embed/7V_M7_BskVw"
  },
  {
    id: "quan-tri-nha-hang",
    code: "E-REST-MGMT",
    title: "Modern Restaurant Management: Quản Trị Nhà Hàng Đương Đại (Elearning + Online)",
    category: "fb",
    categoryLabel: "Dịch vụ Ăn uống & F&B",
    shortDesc: "Làm chủ nghệ thuật thiết kế thực đơn sinh lời, tính giá món Food Cost và kiểm soát chất lượng F&B.",
    description: "Khóa học 3 tháng toàn diện kỹ năng quản trị dành cho chủ nhà hàng tương lai. Học trực tuyến cách quản lý nguồn nguyên liệu nhập, tối ưu sơ đồ tổ chức nhân sự phục vụ và kỹ năng truyền thông thu hút khách.",
    duration: "3 tháng (Elearning + Online tư vấn 1-1 dự án kinh doanh)",
    level: "Trung cấp",
    tuition: "5,200,000 VND / Toàn khóa",
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=800",
    careerOpportunities: [
      "Quản lý tổng điều hành nhà hàng, trung tâm hội nghị tiệc cưới",
      "Giám đốc bộ phận ẩm thực F&B khách sạn cao cấp",
      "Chủ thương hiệu chuỗi cửa hàng ăn nhanh, quán cà phê sầm uất",
      "Chuyên gia tư vấn nhượng quyền mô hình ẩm thực"
    ],
    skillsGained: [
      "Tính toán định lượng món ăn và kiểm soát tỷ lệ hao hụt Food Cost",
      "Kỹ thuật thiết kế Menu kỹ thuật số sinh lời cao (Menu Engineering)",
      "Quản lý dòng tiền, lập ngân sách chi tiêu hàng tháng cho nhà hàng",
      "Tuyển dụng, đào tạo và xây dựng văn hóa làm việc nhiệt huyết"
    ],
    modules: [
      {
        id: "rm-m1",
        title: "Tối Ưu Menu & Định Giá Food Cost",
        description: "Phương pháp tính toán giá vốn nguyên liệu chi tiết cho từng đĩa ăn và định giá bán hấp dẫn.",
        duration: "35 giờ học số",
        lessons: [
          "Cách lập bảng định lượng (Standard Recipe) chuẩn",
          "Tính Food Cost thực tế và kiểm soát hao hụt kho bếp",
          "Nghệ thuật sắp xếp món ăn trên thực đơn tăng 15% doanh số"
        ]
      },
      {
        id: "rm-m2",
        title: "Quản Trị Nhân Sự & Truyền Thông Nhà Hàng",
        description: "Thiết lập quy trình phối hợp nhịp nhàng giữa bộ phận bếp (Back of House) và bàn phục vụ (Front of House).",
        duration: "25 giờ thảo luận trực tuyến",
        lessons: [
          "Phân bổ ca làm việc thông minh tránh quá tải giờ cao điểm",
          "Xử lý khiếu nại món ăn (gặp dị vật, món nguội, lên chậm)",
          "Triển khai chiến dịch Local Marketing kéo khách địa phương"
        ]
      }
    ],
    quizzes: [
      {
        id: "rm-q1",
        question: "Tỷ lệ chi phí nguyên liệu (Food Cost) lý tưởng đối với hầu hết các nhà hàng kinh doanh ẩm thực thông thường là khoảng bao nhiêu phần trăm trên giá bán lẻ?",
        options: [
          "5% - 10%",
          "28% - 35%",
          "60% - 70%",
          "Học viên tự do định đoạt không có quy tắc"
        ],
        correctAnswerIndex: 1,
        explanation: "Khoảng 28% - 35% là tỷ lệ vàng giúp nhà hàng trang trải các chi phí nặng khác như tiền thuê mặt bằng, lương nhân viên, điện nước và bảo đảm lợi nhuận ròng bền vững."
      }
    ],
    demoVideo: "https://www.youtube.com/embed/hQOQ9B0C8xU"
  },
  {
    id: "quan-ly-van-hanh-nha-hang",
    code: "E-REST-OPS",
    title: "Smart Restaurant Operations: Quản Lý Vận Hành Nhà Hàng Số (Elearning + Online)",
    category: "fb",
    categoryLabel: "Dịch vụ Ăn uống & F&B",
    shortDesc: "Vận hành thông suốt ca làm việc, quản lý kho tự động và ứng dụng hệ thống POS bán hàng hiện đại.",
    description: "Khóa học 3 tháng đi sâu vào khía cạnh vận hành hàng ngày của một quản lý nhà hàng thực chiến. Học viên học cách kiểm soát chất lượng vệ sinh, quy trình mở ca/đóng ca không sai sót và kiểm kho tự động.",
    duration: "3 tháng (Elearning thực chiến + Online coaching)",
    level: "Trung cấp",
    tuition: "4,900,000 VND / Toàn khóa",
    image: "https://images.unsplash.com/photo-1428515613728-6b4607e44363?auto=format&fit=crop&q=80&w=800",
    careerOpportunities: [
      "Quản lý vận hành (Operations Manager) chuỗi nhà hàng ẩm thực",
      "Giám sát chất lượng dịch vụ vận hành F&B",
      "Trưởng bộ phận kho vận và thu mua nguyên liệu ẩm thực",
      "Chuyên viên triển khai giải pháp chuyển đổi số cho nhà hàng"
    ],
    skillsGained: [
      "Thiết lập checklist mở ca và đóng ca hoàn hảo cho nhân viên",
      "Ứng dụng công nghệ quản lý kho FIFO tự động giảm hủy đồ",
      "Kỹ năng xử lý khủng hoảng vận hành (mất điện, thiếu người, hỏng bếp)",
      "Đọc hiểu báo cáo vận hành hàng ngày để cải tiến quy trình"
    ],
    modules: [
      {
        id: "ro-m1",
        title: "Quy Trình Mở Ca & Đóng Ca Chuẩn",
        description: "Hướng dẫn thiết lập các bảng kiểm soát công việc đầu ca và cuối ngày bàn giao doanh thu.",
        duration: "30 giờ video HD",
        lessons: [
          "Bảng kiểm checklist vệ sinh và công cụ dụng cụ đầu ca",
          "Bàn giao ca trực, đối chiếu két tiền mặt và doanh thu POS",
          "Quy trình đóng cửa nhà hàng an toàn phòng chống trộm cắp"
        ]
      },
      {
        id: "ro-m2",
        title: "Quản Lý Kho Vận & Khủng Hoảng Vận Hành",
        description: "Phương pháp kiểm kho định kỳ, quản trị hao hụt và xử lý khiếu nại an toàn vệ sinh thực phẩm.",
        duration: "20 giờ chuyên đề online",
        lessons: [
          "Phương pháp kiểm kê kho khô và kho đông lạnh định kỳ",
          "Kịch bản xử lý khi khách hàng báo ngộ độc thực phẩm",
          "Kỹ năng duy trì tinh thần làm việc hăng hái của đội ngũ"
        ]
      }
    ],
    quizzes: [
      {
        id: "ro-q1",
        question: "Biện pháp nào hiệu quả nhất để hạn chế tối đa việc hủy bỏ nguyên liệu thừa do hết hạn sử dụng trong kho nhà hàng?",
        options: [
          "Mua thật nhiều nguyên liệu một lúc để được chiết khấu cao bất kể hạn dùng",
          "Áp dụng triệt để quy tắc sắp xếp kho FIFO (First In, First Out), dán nhãn ghi ngày nhập rõ ràng và kiểm kê kho định kỳ hàng tuần",
          "Tăng gia vị đậm lên để dùng cả đồ cận date",
          "Giấu đồ hết hạn vào sâu góc khuất để nhân viên không nhìn thấy"
        ],
        correctAnswerIndex: 1,
        explanation: "Sắp xếp FIFO (nhập trước xuất trước) kết hợp ghi nhãn dán phân màu hạn sử dụng là cách khoa học nhất giúp nhà hàng quay vòng nguyên liệu thông minh, giảm thiểu rác thải hủy bỏ và đảm bảo an toàn thực phẩm."
      }
    ],
    demoVideo: "https://www.youtube.com/embed/93Iu9N_fVwM"
  }
];

export const GENERAL_QUIZZES: QuizQuestion[] = [
  {
    id: "g-q1",
    question: "Saigontourist Group là tập đoàn du lịch hàng đầu Việt Nam. Trường STHC tự hào trực thuộc hệ thống đào tạo của tập đoàn nào?",
    options: [
      "Tổng Công ty Du lịch Sài Gòn (Saigontourist Group)",
      "Tập đoàn Vingroup",
      "Tập đoàn Sun Group",
      "Tổng cục Du lịch Việt Nam"
    ],
    correctAnswerIndex: 0,
    explanation: "Trường Trung cấp Du lịch & Khách sạn Saigontourist (STHC) tự hào là thành viên cốt lõi của Saigontourist Group, đảm bảo chất lượng giảng dạy thực tiễn hàng đầu và kết nối việc làm rộng mở cho học viên."
  },
  {
    id: "g-q2",
    question: "Tác phong phục vụ chuyên nghiệp trong ngành dịch vụ hiếu khách (Hospitality) bao gồm quy tắc cốt lõi nào?",
    options: [
      "Diện mạo chỉnh tề, quần áo là phẳng, đeo thẻ tên, móng tay cắt ngắn sạch sẽ, nụ cười niềm nở và giữ khoảng cách lịch sự tôn trọng khách",
      "Đeo thật nhiều trang sức đắt tiền để chứng tỏ vị thế khách sạn",
      "Sử dụng điện thoại cá nhân lướt mạng thoải mái khi đứng chờ khách",
      "Tranh luận với khách hàng tới cùng để bảo vệ quan điểm cá nhân"
    ],
    correctAnswerIndex: 0,
    explanation: "Tác phong chỉnh chu từ trang phục đến vệ sinh cá nhân, kết hợp thái độ mỉm cười chào đón nồng ấm và tôn trọng quyền riêng tư là nguyên tắc cốt lõi để khách hàng cảm nhận được sự hiếu khách đẳng cấp cao."
  }
];
