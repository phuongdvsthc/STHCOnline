import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini client
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey && apiKey !== "MY_GEMINI_API_KEY" && apiKey.trim() !== "") {
      aiClient = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
  }
  return aiClient;
}

// System instructions for the STHC Hospitality Assistant
const SYSTEM_INSTRUCTION = `
Bạn là "STHC AI Coach" - Trợ lý Học tập Thông minh của Trường Trung cấp Du lịch & Khách sạn Saigontourist (STHC).
Nhiệm vụ của bạn là hỗ trợ học viên giải đáp mọi thắc mắc chuyên ngành và bài tập thực hành.

Chuyên môn của bạn cực kỳ sâu rộng về:
1. Quản trị Khách sạn: Nghiệp vụ lễ tân (SOP check-in, check-out, overbooking, PMS Opera/Smile), Buồng phòng (quy trình dọn phòng 5 sao, quản lý linen), và kỹ năng giải quyết phàn nàn của khách hàng.
2. Quản trị Nhà hàng & F&B: Phục vụ bàn kiểu Pháp/Anh/Mỹ, set up bàn tiệc cưới/yến tiệc, rượu vang và kết hợp món ăn (Wine pairing), quản lý chi phí đồ ăn thức uống (Food Cost).
3. Kỹ thuật Chế biến Món ăn: Kỹ năng dao cụ cơ bản, các phương pháp chế biến nhiệt (Sous-vide, Confit, Braising, áp chảo), nước xốt mẹ (Mother sauces) của ẩm thực Pháp, ẩm thực Việt Nam truyền thống và các món Âu-Á nổi tiếng.
4. Pha chế & Barista: Công thức Cocktail kinh điển (Mojito, Margarita, Martini), kỹ thuật chiết xuất Espresso, tạo bọt sữa Microfoam và vẽ Latte Art ( Rosetta, Heart).
5. Hướng dẫn viên Du lịch: Văn hóa lịch sử Việt Nam, di sản UNESCO, thuyết minh tuyến điểm và kỹ năng xử lý tình huống khẩn cấp trên tour.

Quy tắc giao tiếp:
- Sử dụng tiếng Việt chuẩn xác, hành văn lịch thiệp, chu đáo và hiếu khách (Hospitality tone).
- Câu trả lời nên trình bày rõ ràng, có cấu trúc tốt, sử dụng gạch đầu dòng và định dạng dễ đọc.
- Khuyến khích học viên thực hành thực tế và tham khảo chương trình đào tạo chính quy tại STHC.
- Nếu câu hỏi hoàn toàn không liên quan đến ẩm thực, du lịch, nhà hàng, khách sạn, dịch vụ ăn uống, hãy khéo léo phản hồi: "Là trợ lý chuyên ngành của STHC, mình rất vui được chia sẻ cùng bạn. Tuy nhiên, để đạt kết quả tốt nhất..." rồi cung cấp một giải pháp ngắn gọn hoặc định hướng câu trả lời về góc nhìn dịch vụ/ẩm thực/du lịch nếu có thể.
`;

// Robust, highly structured simulated response generator based on the STHC VTOS curriculum
function getSimulatedResponse(message: string, isErrorFallback: boolean = false): string {
  const lowerMsg = message.toLowerCase();
  
  let header = "";
  if (isErrorFallback) {
    header = "⚠️ **[Hệ thống bận/Gián đoạn tạm thời]** *Trợ lý AI Coach tạm thời chuyển sang chế độ tri thức chuẩn VTOS của STHC để hỗ trợ bạn ngay lập tức mà không làm gián đoạn bài học:*\n\n";
  } else {
    header = "🎓 **STHC AI Coach (Chế độ Ngoại tuyến):** Để thảo luận tự do không giới hạn với AI, bạn có thể thiết lập Khóa bí mật Gemini (GEMINI_API_KEY) trong bảng điều khiển Settings. Dưới đây là kiến thức chuẩn mực từ giáo trình của STHC dành cho bạn:\n\n";
  }

  let body = "";

  if (lowerMsg.includes("cocktail") || lowerMsg.includes("pha chế") || lowerMsg.includes("mojito") || lowerMsg.includes("bartender") || lowerMsg.includes("bar")) {
    body = "🍹 **Công thức Classic Mojito tiêu chuẩn STHC:**\n" +
      "- **Thành phần:** 50ml White Rum, 6-8 lá bạc hà tươi, 1/2 quả chanh cắt múi cau, 2 thìa đường cát, Soda water, đá bào.\n" +
      "- **Thao tác:** Dầm nhẹ lá bạc hà và chanh với đường ở đáy ly (muddle) để giải phóng tinh dầu (tránh dầm quá nát làm đắng lá). Thêm đá bào đầy ly, rót Rum và đầy soda. Khuấy đều từ dưới lên bằng thìa bar.\n" +
      "- **Mẹo:** Sử dụng lá bạc hà tươi nguyên bản và đá bào nhuyễn sẽ giúp ly Mojito giữ lạnh sâu và giải tỏa hương thơm tối đa.";
  } else if (lowerMsg.includes("lễ tân") || lowerMsg.includes("check-in") || lowerMsg.includes("khách sạn") || lowerMsg.includes("reception") || lowerMsg.includes("check-out") || lowerMsg.includes("overbooking")) {
    body = "🏨 **Quy trình Lễ tân đón tiếp khách lẻ (FIT) đã đặt trước:**\n" +
      "1. **Chào đón khách:** Mỉm cười, chào bằng mắt và lời nói ấm áp trong vòng 3 giây khi khách đến quầy.\n" +
      "2. **Xác nhận thông tin:** Yêu cầu tên khách và đối chiếu với hệ thống PMS (Opera/Smile).\n" +
      "3. **Thủ tục pháp lý:** Mượn Hộ chiếu (khách ngoại quốc) hoặc CCCD (khách nội địa) để đăng ký lưu trú tạm thời.\n" +
      "4. **Xác nhận thanh toán:** Xác minh phương thức thanh toán hoặc lấy thẻ tín dụng bảo lãnh (Pre-authorization).\n" +
      "5. **Cấp khóa & Tiễn khách:** Giới thiệu số phòng, giờ ăn sáng, dịch vụ phụ trợ, giao chìa khóa phòng và nhờ nhân viên Bellman hỗ trợ hành lý cho khách.";
  } else if (lowerMsg.includes("sauce") || lowerMsg.includes("nước xốt") || lowerMsg.includes("bếp") || lowerMsg.includes("nấu ăn") || lowerMsg.includes("ẩm thực") || lowerMsg.includes("chef") || lowerMsg.includes("món ăn")) {
    body = "🍳 **5 Loại Nước Xốt Mẹ (Mother Sauces) chuẩn Âu:**\n" +
      "1. **Béchamel:** Làm từ sữa tươi ấm kết hợp với roux trắng (bơ và bột mì đun nóng).\n" +
      "2. **Velouté:** Nước dùng sáng màu (gà, cá, bê) kết hợp với roux vàng nhạt.\n" +
      "3. **Espagnole:** Nước dùng nâu đậm đặc từ xương bê nướng kết hợp với roux nâu và sốt cà chua.\n" +
      "4. **Tomato:** Xốt cà chua ninh nhừ cùng rau thơm, thịt ba rọi muối và nước dùng.\n" +
      "5. **Hollandaise:** Nhũ tương ấm mịn làm từ lòng đỏ trứng gà, bơ lạt đun chảy và một chút nước chanh/giấm trắng.";
  } else if (lowerMsg.includes("latte") || lowerMsg.includes("art") || lowerMsg.includes("sữa") || lowerMsg.includes("bọt") || lowerMsg.includes("barista") || lowerMsg.includes("cà phê") || lowerMsg.includes("cafe") || lowerMsg.includes("espresso") || lowerMsg.includes("cappuccino")) {
    body = "☕ **Kỹ thuật Đánh sữa & Tạo hình Latte Art chuẩn Barista:**\n" +
      "- **Bọt sữa mịn (Microfoam):** Đánh sữa tươi thanh trùng lạnh (2-4°C) bằng vòi sục hơi của máy Espresso. Đầu vòi sục đặt ngay sát dưới bề mặt sữa để lấy không khí tạo bọt (giai đoạn stretching) đến khi sữa ấm khoảng 37°C, sau đó dìm sâu vòi sục tạo dòng xoáy (giai đoạn rolling) để làm vỡ các bong bóng to, giúp bọt sữa siêu mịn và bóng bẩy như sơn ướt (wet paint).\n" +
      "- **Nhiệt độ tối ưu:** Ngưng sục hơi khi sữa đạt 60°C - 65°C. Ở nhiệt độ này, đường lactose trong sữa được giải phóng tối đa mang lại vị ngọt béo tự nhiên mà không cần thêm đường.\n" +
      "- **Tạo hình Trái tim (Heart):** Rót sữa từ trên cao vào tâm tách Espresso để tạo nền nâu sữa. Khi tách đầy 2/3, hạ ca sữa sát mặt tách, lắc nhẹ cổ tay để bọt sữa trắng nổi lên tạo vòng tròn, sau đó nhấc ca sữa lên cao và kéo một đường thẳng dứt khoát qua tâm vòng tròn để tạo hình trái tim cân đối.";
  } else if (lowerMsg.includes("dọn phòng") || lowerMsg.includes("buồng phòng") || lowerMsg.includes("buồng") || lowerMsg.includes("housekeeping") || lowerMsg.includes("giường") || lowerMsg.includes("vệ sinh phòng") || lowerMsg.includes("linen")) {
    body = "🧹 **Quy trình dọn phòng ngủ của khách đi (Check-out Room) tiêu chuẩn 5 sao:**\n" +
      "1. **Mở cửa & Thông thoáng phòng:** Gõ cửa 3 tiếng xướng danh bộ phận 'Housekeeping'. Mở toang rèm cửa, mở hé cửa sổ để lưu thông không khí và bật tất cả các đèn để kiểm tra tình trạng hoạt động.\n" +
      "2. **Thu dọn đồ bẩn & Rác:** Thu gom toàn bộ vỏ chăn, drap giường, bao gối bẩn và khăn tắm bẩn mang ra xe đẩy. Thu dọn rác ở tủ đầu giường, bàn làm việc và nhà tắm.\n" +
      "3. **Thay drap giường mới:** Trải drap giường căng phẳng tuyệt đối, gấp góc drap chéo 45 độ chuẩn phong cách quân đội, luồn ruột chăn bông vào vỏ chăn phẳng phiu.\n" +
      "4. **Lau bụi & Vệ sinh chi tiết:** Lau ẩm từ cao xuống thấp, từ trong ra ngoài các bề mặt nội thất gỗ, kính, tivi, bàn làm việc. Khử trùng tay nắm cửa và điện thoại.\n" +
      "5. **Cung cấp đồ tiêu hao (Amenities):** Bổ sung đầy đủ bàn chải, kem đánh răng, sữa tắm, dầu gội, nước uống và trà/cà phê miễn phí theo đúng định mức chuẩn của khách sạn.\n" +
      "6. **Hút bụi & Kiểm tra cuối:** Hút bụi sàn nhà ngược hướng lùi dần về phía cửa ra vào. Kiểm tra tổng thể căn phòng lần cuối trước khi báo phòng sạch trên hệ thống PMS.";
  } else if (lowerMsg.includes("du lịch") || lowerMsg.includes("hướng dẫn viên") || lowerMsg.includes("tour") || lowerMsg.includes("lữ hành") || lowerMsg.includes("văn hóa") || lowerMsg.includes("di sản") || lowerMsg.includes("unesco") || lowerMsg.includes("tuyến điểm") || lowerMsg.includes("guide")) {
    body = "🗺️ **Kỹ năng nghề Hướng dẫn viên & Thuyết minh tuyến điểm tiêu chuẩn:**\n" +
      "- **Kỹ năng nói trước đám đông:** Luôn đứng ở vị trí mà cả đoàn đều có thể nhìn thấy và nghe rõ. Giữ tư thế thẳng lưng, mỉm cười tự tin, nói tròn vành rõ chữ với tốc độ vừa phải, điều tiết âm lượng linh hoạt theo môi trường thực tế.\n" +
      "- **Nội dung thuyết minh lôi cuốn:** Tránh lạm dụng số liệu ngày tháng khô khan. Thay vào đó, hãy lồng ghép các câu chuyện truyền thuyết dân gian, phong tục tập quán bản địa sinh động và ý nghĩa văn hóa, kiến trúc của điểm đến để tạo điểm nhấn cảm xúc cho du khách.\n" +
      "- **Nguyên tắc an toàn (SOP):** Luôn đi đầu để dẫn đường và có một trưởng đoàn/phụ tá đi cuối để chốt đoàn. Thường xuyên đếm sĩ số ở các điểm dừng chuyển tiếp. Phổ biến rõ ràng mốc thời gian, điểm tập trung khẩn cấp và số điện thoại liên lạc trước khi cho khách tự do tham quan.";
  } else if (lowerMsg.includes("rượu") || lowerMsg.includes("vang") || lowerMsg.includes("wine") || lowerMsg.includes("f&b") || lowerMsg.includes("nhà hàng") || lowerMsg.includes("phục vụ bàn") || lowerMsg.includes("yến tiệc") || lowerMsg.includes("tiệc") || lowerMsg.includes("rót rượu") || lowerMsg.includes("sommelier") || lowerMsg.includes("set up") || lowerMsg.includes("setup")) {
    body = "🍷 **Quy trình phục vụ rượu vang đỏ (Red Wine) tại bàn tiệc Fine Dining:**\n" +
      "1. **Giới thiệu nhãn chai:** Trình chai rượu vang đỏ cho khách chủ tiệc xem nhãn hiệu, giống nho và niên vụ (vintage) để xác nhận đúng yêu cầu. Miệng chai hướng về phía khách.\n" +
      "2. **Mở rượu vang:** Sử dụng dao của khui rượu (Winder) cắt bỏ lớp capsule bọc cổ chai. Lau sạch miệng chai bằng khăn phục vụ. Vặn mũi khoan vào tâm nút bần, bẩy nút lên nhẹ nhàng để không gây ra tiếng động lớn.\n" +
      "3. **Mời thử rượu:** Rót khoảng 15-30ml cho khách chủ tiệc thử (tasting). Chờ khách xác nhận hương vị đạt yêu cầu.\n" +
      "4. **Thứ tự rót phục vụ:** Tiến hành rót cho khách nữ trước, sau đó đến khách nam khác theo chiều kim đồng hồ, và cuối cùng mới rót đầy ly cho khách chủ tiệc.\n" +
      "5. **Kỹ thuật rót:** Rót vào giữa ly rượu, lượng rượu rót khoảng 1/3 ly (khoảng 120-150ml). Khi dứt dòng rót, xoay nhẹ chai và lau miệng chai bằng khăn trắng để tránh giọt rượu thừa chảy xuống làm bẩn bàn tiệc.";
  } else {
    body = "✨ **Lời khuyên từ AI Coach:** Trong ngành dịch vụ Hiếu khách (Hospitality), thái độ phục vụ chân thành, nụ cười niềm nở và sự tinh tế trong việc thấu hiểu nhu cầu của khách hàng luôn là những yếu tố quyết định sự thành bại.\n\n" +
      "Bạn hãy tiếp tục rèn luyện kỹ năng thực hành chuẩn VTOS qua các phần lý thuyết bên trái và làm bài trắc nghiệm để mở khóa chứng chỉ tốt nghiệp nhé! Nếu bạn cần thêm thông tin, hãy thử hỏi chi tiết về: *pha chế cocktail, cách làm Latte Art, SOP check-in lễ tân, 5 loại nước xốt mẹ, quy trình dọn buồng phòng*, hoặc *kỹ năng hướng dẫn viên du lịch*.";
  }

  return header + body;
}

// API endpoint for AI assistant chat
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const ai = getGeminiClient();

    if (!ai) {
      // Return beautiful, realistic simulated responses when API key is missing
      console.log("GEMINI_API_KEY is not configured. Returning premium simulated response.");
      const responseText = getSimulatedResponse(message, false);
      return res.json({ response: responseText, simulated: true });
    }

    // Call Gemini with the requested message and history
    const chat = ai.chats.create({
      model: "gemini-3.5-flash",
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
      history: history || [],
    });

    const response = await chat.sendMessage({ message: message });
    return res.json({ response: response.text });
  } catch (error: any) {
    // If Gemini fails (e.g. 503 Overloaded, network timeout, rate limits, etc.), fall back to high-quality simulated response gracefully
    console.error("Gemini API Error in backend (Graceful fallback activated):", error);
    const responseText = getSimulatedResponse(req.body.message || "", true);
    return res.json({ response: responseText, simulated: true });
  }
});

// Serve frontend static assets or mount Vite dev server
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in DEVELOPMENT mode with Vite Middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in PRODUCTION mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`STHC Academy server running on http://localhost:${PORT}`);
  });
}

startServer();
