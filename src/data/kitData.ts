/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AIPrompt, ChecklistItem } from "../types";

export const CATEGORIES = {
  CONTENT: "Sáng Tạo Nội Dung",
  WORK: "Tối Ưu Công Việc",
  STUDY: "Học Tập & Nghiên Cứu",
  MARKETING: "Marketing & Bán Hàng",
};

export const SAMPLE_PROMPTS: AIPrompt[] = [
  {
    id: "1",
    category: CATEGORIES.CONTENT,
    title: "Viết kịch bản video ngắn (TikTok/Reels)",
    description: "Tạo kịch bản video ngắn dài khoảng 60s có mở đầu thu hút giữ chân người xem.",
    promptTemplate: `Hãy viết một kịch bản video TikTok dài 60 giây về chủ đề "[CHỦ ĐỀ]".
Yêu cầu cấu trúc kịch bản:
1. 3 giây đầu: Hook thật giật gân, khơi gợi trí tò mò hoặc đánh trúng nỗi đau của người xem.
2. 7-30 giây tiếp theo: Đưa ra giải pháp cụ thể, ngắn gọn, dễ hiểu.
3. 30-50 giây: Đưa ra thêm 1 mẹo phụ/bí mật bất ngờ.
4. 10 giây cuối: Lời kêu gọi hành động (Call to Action) cụ thể để thả tim/follow.
Giọng văn: Hài hước, năng lượng, gần gũi. Thêm hướng dẫn về biểu cảm khuôn mặt và âm thanh nền.`,
    exampleInput: "3 thói quen tự học hiệu quả tại nhà",
  },
  {
    id: "2",
    category: CATEGORIES.CONTENT,
    title: "Sáng tạo tiêu đề click-through rate (CTR) cực cao",
    description: "Tạo ra 10 tiêu đề giật gân nhưng không giật tít câu view bất chấp cho bài viết hoặc video.",
    promptTemplate: `Tôi chuẩn bị đăng một bài viết về chủ đề "[CHỦ ĐỀ]". Nhóm khách hàng mục tiêu là [ĐỐI TƯỢNG].
Hãy viết cho tôi 10 tiêu đề bài viết khác nhau theo các phong cách sau:
- 2 tiêu đề tò mò / bí ẩn
- 2 tiêu đề đánh vào nỗi sợ bỏ lỡ (FOMO)
- 2 tiêu đề dạng danh sách (Listicle)
- 2 tiêu đề dạng giải pháp thực tế "Làm thế nào để..."
- 2 tiêu đề gây tranh cãi nhẹ nhàng nhưng tích cực.
Giới hạn mỗi tiêu đề dưới 15 từ, tối ưu hóa để người dùng muốn click vào ngay.`,
    exampleInput: "Cách quản lý thời gian cho người bận rộn",
  },
  {
    id: "3",
    category: CATEGORIES.CONTENT,
    title: "Viết chuỗi bài đăng mạng xã hội 7 ngày",
    description: "Lên dàn bài và viết nội dung tóm tắt cho 7 ngày đăng liên tục để tăng tương tác thương hiệu.",
    promptTemplate: `Vui lòng đóng vai là một nhà sáng tạo nội dung mạng xã hội chuyên nghiệp. Tôi cần một kế hoạch nội dung mạng xã hội trong 7 ngày về chủ đề "[CHỦ ĐỀ]" hướng tới khách hàng là "[ĐỐI TƯỢNG]".
Đối với mỗi ngày, hãy cung cấp đầy đủ:
- Định dạng nội dung (Ví dụ: Infographic, Câu chuyện cá nhân, Câu hỏi khảo sát, Câu trích dẫn, Mẹo nhanh)
- Tiêu đề chính thu hút
- Phần thân bài ngắn gọn (Dưới 100 từ) có sử dụng emoji sinh động
- 5 hashtag liên quan để tối ưu hóa SEO bài viết.`,
    exampleInput: "Học lập trình web từ con số 0",
  },
  {
    id: "4",
    category: CATEGORIES.CONTENT,
    title: "Viết bài Blog chuẩn SEO chuyên sâu",
    description: "Lập dàn ý chi tiết và viết nháp các đề mục lớn tối ưu từ khóa SEO cho công cụ tìm kiếm.",
    promptTemplate: `Bạn là một chuyên gia SEO Copywriter xuất sắc. Tôi muốn viết một bài viết toàn diện về từ khóa khóa học "[TỪ KHÓA CHÍNH]".
Hãy giúp tôi:
1. Đưa ra một tiêu đề SEO hấp dẫn có chứa từ khóa chính.
2. Viết đoạn mở đầu giới thiệu lôi cuốn dài khoảng 150 từ, khéo léo chèn từ khóa chính trong 100 từ đầu tiên.
3. Thiết kế một cấu trúc Outline bài viết bao gồm các thẻ Heading H2, H3 có chiều sâu và liên kết chặt chẽ.
4. Đưa ra 5 từ khóa phụ liên quan (LSI keywords) mà tôi nên phân bổ thêm vào bài viết này.`,
    exampleInput: "Mẹo chăm sóc cây sen đá trong nhà cho người mới chơi",
  },
  {
    id: "5",
    category: CATEGORIES.CONTENT,
    title: "Tái mục đích nội dung (Content Repurposing)",
    description: "Biến một bài viết dài hoặc kịch bản gốc thành kịch bản email, post Facebook ngắn.",
    promptTemplate: `Dưới đây là một phần nội dung gốc của tôi:
"[NỘI DUNG GỐC]"

Nhiệm vụ của bạn: Hãy phân tích nội dung này và tái cấu trúc lại thành 3 định dạng nội dung khác nhau:
1. Một bài chia sẻ ngắn trên Facebook cá nhân để thúc đẩy tương tác (Sử dụng giọng điệu kể chuyện chân thành).
2. Một bài đăng ngắn dọn sẵn Bullet points trên LinkedIn cho giới văn phòng (Chuyên nghiệp, xúc tích).
3. Một kịch bản Email gửi cho tệp độc giả đăng ký newsletter (Thân mật, tập trung vào giá trị nhận được).`,
    exampleInput: "Dậy sớm lúc 5 giờ sáng giúp cải thiện nhận thức và mức độ tập trung trong ngày...",
  },
  {
    id: "6",
    category: CATEGORIES.WORK,
    title: "Tóm tắt bài phân tích hoặc sách dày",
    description: "Đọc hiểu và bóc tách cấu trúc kiến thức chính, bài học cốt lõi từ các tài liệu phức tạp.",
    promptTemplate: `Vui lòng đọc và tóm tắt văn bản bên dưới thành các gạch đầu dòng cô đọng nhất có thể.
Văn bản:
"[VĂN BẢN CẦN TÓM TẮT]"

Yêu cầu đầu ra:
- **Thông điệp cốt lõi**: Trình bày trong đúng 1 câu ngắn gọn.
- **3-5 Bài học/Điểm chính quan trọng nhất** kèm theo giải thích ngắn 1 dòng.
- **Bước hành động cụ thể (Actionable steps)**: Độc giả có thể làm gì ngay sau khi đọc thông tin này?`,
    exampleInput: "Nguyên lý Pareto 80/20 phát biểu rằng 80% kết quả được tạo ra bởi 20% nguyên nhân nguyên nhân...",
  },
  {
    id: "7",
    category: CATEGORIES.WORK,
    title: "Thiết kế kế hoạch làm việc tuần hiệu suất",
    description: "Sắp xếp danh sách công việc lộn xộn thành lịch trình tối ưu dựa trên thứ tự ưu tiên Matrix Eisenhower.",
    promptTemplate: `Dưới đây là danh sách các công việc thô tôi cần hoàn thành trong tuần này:
[DANH SÁCH CÔNG VIỆC]

Hãy giúp tôi đóng vai một chuyên gia tư vấn quản lý thời gian.
1. Sử dụng Ma trận Eisenhower (Quan trọng & Khẩn cấp) để phân loại các công việc trên thành 4 nhóm.
2. Đề xuất một lịch trình sắp xếp thời gian làm việc từ Thứ 2 đến Thứ 6. Đảm bảo phân bổ năng lượng phù hợp (Các việc khó làm vào buổi sáng lúc sự tập trung cao nhất).
3. Đưa ra 3 mẹo giúp tôi không trì hoãn khi thực hiện các công việc này.`,
    exampleInput: "Dọn dẹp phòng, Viết báo cáo doanh thu quý, Họp 1-1 với sếp, Mua quà sinh nhật mẹ, Đăng bài blog, Học tiếng Anh 30 phút",
  },
  {
    id: "8",
    category: CATEGORIES.WORK,
    title: "Viết email từ chối khéo léo lịch sự",
    description: "Từ chối đề xuất hợp tác hoặc lời mời công việc mà vẫn giữ được mqh đối tác tốt lành.",
    promptTemplate: `Tôi cần viết một email từ chối gửi đến đối tác có tên "[TÊN ĐỐI TÁC]". Lý do từ chối là "[LÝ DO TỪ CHỐI]" (Ví dụ: ngân sách chưa cho phép, không đủ nhân lực thực hiện thời điểm hiện tại).
Yêu cầu kịch bản email:
- Giọng điệu: Chuyên nghiệp, vô cùng lịch sự, thể hiện lòng biết ơn chân thành vì họ đã gửi đề xuất.
- Khen ngợi nhẹ nhàng về ý tưởng đề xuất của họ.
- Đưa ra lời giải thích ngắn gọn, trung thực thay vì từ chối mơ hồ.
- Để ngỏ cơ hội hợp tác có thể diễn ra trong tương lai khi có điều kiện phù hợp.`,
    exampleInput: "Nguyễn Văn A mời tham gia cộng tác sản xuất khóa học video nhưng do bận dự án mới nên không làm được",
  },
  {
    id: "9",
    category: CATEGORIES.WORK,
    title: "Tối ưu hóa viết lại email công việc",
    description: "Chỉnh sửa email viết nháp sơ sài để trở nên chuyên nghiệp, rõ nghĩa và thuyết phục hơn.",
    promptTemplate: `Dưới đây là email nháp chưa chỉn chu của tôi:
"[BẢN EMAIL NHÁP]"

Hãy giúp tôi viết lại email này với giọng văn chuyên nghiệp, ngắn gọn nhưng vẫn ấm áp và thuyết phục. Đảm bảo làm nổi bật rõ ràng:
- Mục đích chính của email ở đầu bài.
- Các yêu cầu/câu hỏi cụ thể được định dạng bằng Bullet Points rõ mắt để người nhận dễ phản hồi.
- Lời kết thúc trang trọng, lịch sự. Cách kêu gọi phản hồi khéo léo.`,
    exampleInput: "gửi anh Nam, file báo cáo đây anh xem hộ em nhé, có gì sai bảo em sửa để tối nộp sếp luôn nha thanks anh",
  },
  {
    id: "10",
    category: CATEGORIES.WORK,
    title: "Brainstorming giải pháp gỡ rối vấn đề",
    description: "Sử dụng tư duy thiết kế và 6 chiếc mũ tư duy để tìm giải pháp cho các thách thức trong nhóm.",
    promptTemplate: `Tôi đang gặp phải thử thách kinh doanh/quản lý sau: "[THỰC TRẠNG VẤN ĐỀ]".
Hãy đóng vai một nhà tư vấn chiến lược doanh nghiệp. Sử dụng phương pháp "6 Chiếc Mũ Tư Duy" để phân tích đa chiều khía cạnh của vấn đề này:
- Mũ Trắng (Dữ liệu khách quan): Cần tìm kiếm thêm thông tin/số liệu gì?
- Mũ Đỏ (Cảm xúc & Trực giác): Khách hàng hoặc nhân sự đang bức xúc điều gì nhất?
- Mũ Đen (Rủi rác, khó khăn): Điểm yếu chí mạng hay nguy cơ nào tiềm ẩn?
- Mũ Vàng (Tích cực, lợi ích): Cơ hội tuyệt vời nào mở ra từ thách thức này?
- Mũ Xanh Lá (Yếu tố sáng tạo): Đề xuất 3 giải pháp "out-of-the-box" đột phá.
- Mũ Xanh Dương (Tổng kết): Đưa ra bước đi kế tiếp thực tế nhất.`,
    exampleInput: "Khách hàng thường mua thử 1 lần rồi không bao giờ quay lại cửa hàng thời trang thiết kế của chúng tôi",
  },
  {
    id: "11",
    category: CATEGORIES.STUDY,
    title: "Giải thích khái niệm phức tạp cho học viên",
    description: "Áp dụng kỹ thuật Feynman để giải thích các định nghĩa khô khan thành ngôn từ bình dân, dễ hiểu nhất.",
    promptTemplate: `Hãy giải thích khái niệm khoa học/công nghệ phức tạp "[KHÁI NIỆM]" theo Phương pháp Feynman.
Yêu cầu cấp độ giải thích:
1. Giải thích cho một đứa trẻ 10 tuổi hiểu được (Sử dụng cách so sánh ẩn dụ, ví von với đời sống hàng ngày, tuyệt đối không dùng thuật ngữ cao siêu).
2. Chỉ ra 2 điểm hiểu lầm phổ biến nhất của mọi người về khái niệm này.
3. Tạo một ví dụ thực tế liên quan mật thiết để người nghe có thể tự ứng dụng tư duy ngay.`,
    exampleInput: "Công nghệ chuỗi khối Blockchain",
  },
  {
    id: "12",
    category: CATEGORIES.STUDY,
    title: "Tạo sơ đồ tư duy ôn thi thần tốc",
    description: "Hệ thống hóa một chương sách khó thành bảng tóm tắt cấu trúc logic phân nhánh rõ rệt.",
    promptTemplate: `Tôi đang chuẩn bị ôn thi về nội dung "[NỘI DUNG MÔN HỌC]". Hãy biến nội dung này thành một bản phác thảo Sơ đồ tư duy dạng Text (Mindmap outline) có cấu trúc phân cấp chặt chẽ:
- **Nhánh lớn 1 (Khái niệm & Điểm mấu chốt)**: Liệt kê các định nghĩa cần nhớ.
- **Nhánh lớn 2 (Các thành phần/Nguyên lý cấu tạo)**: Phân nhánh con trực quan.
- **Nhánh lớn 3 (Ứng dụng/Công thức toán học hoặc lý thuyết liên quan)**.
- **Nhánh lớn 4 (Một số lưu ý hay bẫy đề thi hay gặp)**.
Vui lòng sử dụng các biểu tượng emoji, dấu gạch đầu dòng thụt lề \`- \` và \`  - \` để mô phỏng hoàn hảo các nhánh rẽ trực quan.`,
    exampleInput: "Nguyên hàm và Tích phân trong môn Toán giải tích lớp 12",
  },
  {
    id: "13",
    category: CATEGORIES.STUDY,
    title: "Xây dựng lộ trình tự học 30 ngày",
    description: "Thiết lập lịch trình nghiên cứu một kỹ năng mới từ căn bản đến nâng cao chi tiết từng ngày.",
    promptTemplate: `Tôi muốn tự học kỹ năng "[KỸ NĂNG MUỐN HỌC]" trong vòng 30 ngày tới. Thời gian rảnh của tôi là [SỐ GIỜ] mỗi ngày.
Hãy thiết kế cho tôi một lộ trình học tập khoa học chia theo từng giai đoạn tuần:
- Tuần 1: Nhập môn & Nền tảng cốt lõi (Mục tiêu đạt được, các tài nguyên học tập miễn phí khuyên dùng).
- Tuần 2: Nâng cao kỹ năng & Thực hành cơ bản (Các bài tập thực tế nhỏ).
- Tuần 3: Dự án thực chiến cá nhân (Cách xây dựng sản phẩm thực tế đầu tiên).
- Tuần 4: Sửa lỗi, tối ưu hóa và xuất bản thành quả.
Mỗi tuần hãy chỉ ra 1 chỉ số cụ thể (KPI) để tôi tự đo lường tiến độ xem mình có đạt chuẩn hay không.`,
    exampleInput: "Kỹ năng Thiết kế slide thuyết trình bằng Canva - Rảnh 1 tiếng/ngày",
  },
  {
    id: "14",
    category: CATEGORIES.STUDY,
    title: "Đóng vai người phỏng vấn ảo kiểm tra bài",
    description: "Trò chuyện tương tác hỏi đáp để phát hiện lỗ hổng kiến thức chuẩn bị phỏng vấn hoặc thi cử.",
    promptTemplate: `Tôi muốn bạn đóng vai là một người phỏng vấn chuyên nghiệp, am hiểu sâu sắc về lĩnh vực "[LĨNH VỰC/VỊ TRÍ]".
Bạn hãy tiến hành một cuộc phỏng vấn thử với tôi. Quy tắc phỏng vấn:
- Bạn chỉ được đưa ra **từng câu hỏi một** tại mỗi lượt chat.
- Chờ tôi trả lời xong câu hỏi đó rồi mới phân tích ưu/nhược điểm trong câu trả lời của tôi. Sau đó mới đặt tiếp câu hỏi thứ 2.
- Tổng số câu hỏi là 5 câu từ cấp độ dễ đến tình huống thực chiến hóc búa để thử thách khả năng ứng biến của tôi.
Hãy bắt đầu bằng lời chào mừng và đặt câu hỏi số 1 trực tiếp ngay bây giờ.`,
    exampleInput: "Nhân viên chăm sóc khách hàng tại công ty công nghệ SaaS",
  },
  {
    id: "15",
    category: CATEGORIES.MARKETING,
    title: "Lập góc nhìn chân dung khách hàng mơ ước",
    description: "Mô tả sâu sắc insight thầm kín, rào cản tâm lý, thói quen tiêu dùng của tệp khách hàng tiềm năng.",
    promptTemplate: `Sản phẩm của tôi là "[MÔ TẢ SẢN PHẨM HOẶC DỊCH VỤ]" nhằm giải quyết vấn đề "[MỤC TIÊU SẢN PHẨM]".
Hãy xây dựng một bản mô tả chi tiết "Chân Dung Khách Hàng Lý Tưởng (Buyer Persona)" sâu sắc nhất:
1. Thông tin nhân khẩu học (Tuổi tác, nghề nghiệp, mức thu nhập ước tính).
2. Thói quen hành vi (Họ thường đọc tin tức ở đâu, xem mạng xã hội nào vào khung giờ nào?).
3. Mục tiêu & Ước muốn lớn nhất của họ trong cuộc sống học tập liên quan sản phẩm.
4. Nỗi đau / Nỗi sợ hãi thầm kín khiến họ mất ngủ (Pain points).
5. Những rào cản phổ biến nhất khiến họ phân vân chưa muốn mua sản phẩm này ngay lập tức.`,
    exampleInput: "App khóa học tiếng Anh giao tiếp phản xạ online giá rẻ",
  },
  {
    id: "16",
    category: CATEGORIES.MARKETING,
    title: "Viết kịch bản bán hàng Telesales chốt đơn",
    description: "Kịch bản gọi điện thoại tư vấn chuyên nghiệp giải quyết phản bác xử lý từ chối thường xuất hiện.",
    promptTemplate: `Hãy đóng vai là một bậc thầy đào tạo bán hàng qua điện thoại. Thiết kế một kịch bản Telesale hoàn chỉnh cho dịch vụ "[TÊN DỊCH VỤ]" nhắm tới đối tượng khách hàng "[KHÁCH HÀNG MỤC TIÊU]".
Kịch bản cần bao gồm:
- **Mở đầu ấn tượng trong 5 giây đầu**: Tạo thiện cảm để khách không cúp máy lãng phí.
- **Phần khai thác vấn đề**: Đặt 2 câu hỏi thông minh giúp khơi gợi nhu cầu tự nhiên.
- **Trình bày giải pháp**: Chương trình khuyến mãi hay tính năng độc quyền tạo ra giá trị khác biệt.
- **Xử lý 2 tình huống từ chối kinh điển**: "Giá đắt quá" và "Để tôi hỏi lại ý kiến chồng/vợ".
- **Chốt hẹn/Chốt đơn**: Thúc đẩy đưa ra quyết định nhanh chóng thông qua sự khan hiếm áp lực thời gian.`,
    exampleInput: "Gói tập gym & yoga 12 tháng kèm huấn luyện viên cá nhân PT",
  },
  {
    id: "17",
    category: CATEGORIES.MARKETING,
    title: "Viết Email Marketing bán hàng tỷ lệ chuyển đổi cao",
    description: "Viết chuỗi 3 bức thư nuôi dưỡng và thúc đẩy khách hàng hành động trong chiến dịch ra mắt sản phẩm.",
    promptTemplate: `Tôi đang chuẩn bị thực hiện chiến dịch ra mắt sản phẩm "[TÊN SẢN PHẨM]" giải quyết vấn đề "[VẤN ĐỀ]".
Hãy viết cho tôi 3 email bán hàng gửi liên tiếp cách nhau sau mỗi 2 ngày:
- **Email 1: Chia sẻ giá trị / Chạm nỗi đau**: Phân tích sâu về vấn đề khách hàng đang chịu đựng, tặng một tài liệu nhỏ (không bán trực tiếp).
- **Email 2: Giới thiệu giải pháp**: Đưa ra sản phẩm của tôi như là lời cứu cánh lý tưởng nhất kèm Feedback khách hàng cũ làm minh chứng.
- **Email 3: Kêu gọi hành động khẩn cấp (Scarcity)**: Tạo ra động lực mua ngay thông qua quà tặng độc quyền số lượng có hạn dành cho 50 người đăng ký sớm nhất.
Hãy viết tiêu đề hấp dẫn làm nổi bật trong hộp thư đến cho từng email.`,
    exampleInput: "Template Notion quản lý tài chính cá nhân tự động hóa cực xịn",
  },
  {
    id: "18",
    category: CATEGORIES.MARKETING,
    title: "Lên ý tưởng chiến dịch marketing sáng tạo (Creative Campaign)",
    description: "Brainstorming 3 ý tưởng truyền thông tạo hiệu ứng lan truyền (viral) với ngân sách tối ưu nhất.",
    promptTemplate: `Hãy giúp tôi đưa ra 3 ý tưởng chiến dịch marketing sáng tạo mang tính lan truyền (viral) cho sản phẩm "[MÔ TẢ SẢN PHẨM]" trong dịp lễ hoặc mùa mua sắm sắp tới.
Đối với mỗi ý tưởng, hãy làm rõ:
- **Tên thông điệp cốt lõi (Slogan/Concept)** của chiến dịch.
- **Hoạt động tương tác chính**: Người dùng sẽ chơi gì hoặc check-in thế nào trên mạng xã hội?
- **Cách thức tạo hiệu lan truyền**: Thúc đẩy người dùng tự kể câu chuyện của họ và mời bạn bè tham gia ra sao?
- **Ngân sách thực hiện**: Làm thế nào để thực hiện tiết kiệm nhất dựa trên nguồn lực truyền thông miễn phí sẵn có.`,
    exampleInput: "Thương hiệu trà măng cụt đóng chai hữu cơ có nguồn gốc từ đồng quê Việt Nam",
  },
  {
    id: "19",
    category: CATEGORIES.MARKETING,
    title: "Viết kịch bản quảng cáo Facebook Ads ngắn gọn",
    description: "Mẫu content quảng cáo đánh trúng tâm lý, tạo nút thắt thu hút giữ chân kích thích bấm nút mua hàng.",
    promptTemplate: `Bạn là một chuyên gia chạy quảng cáo Facebook Ads kỳ cựu với ngân sách triệu đô. Hãy viết nội dung quảng cáo cho sản phẩm "[TÊN SẢN PHẨM]" hướng tới khách hàng là "[KHÁCH HÀNG MỤC TIÊU]".
Vui lòng cung cấp 3 biến thể nội dung quảng cáo khác nhau viết theo cấu trúc:
1. **Biến thể 1: Độc giả thích số liệu thực tế** (Nêu bật % giải quyết, con số kết quả cụ thể).
2. **Biến thể 2: Độc giả thích Câu chuyện cá nhân hóa** (Sự lột xác trước và sau khi dùng sản phẩm đầy cảm xúc).
3. **Biến thể 3: Độc giả thích ngắn gọn thực tế** (Vào thẳng vấn đề, nêu ưu đãi giảm giá tốt).
Vui lòng đề xuất kèm theo góc chụp ảnh/thiết kế banner phù hợp nhất cho mỗi biến thể quảng cáo này.`,
    exampleInput: "Khóa học nấu ăn chay gia đình dinh dưỡng khoa học dọn sẵn công thức",
  },
  {
    id: "20",
    category: CATEGORIES.CONTENT,
    title: "Dịch thuật học thuật sang phong cách văn nói tự nhiên",
    description: "Chuyển các tài liệu dịch bằng ngôn ngữ dịch thuật khô khan của Google dịch thành văn phong đời thường, cuốn hút.",
    promptTemplate: `Dưới đây là một đoạn văn bản dịch song ngữ thô từ nước ngoài khá cứng nhắc:
"[VĂN BẢN KHÔ KHAN]"

Hãy đóng vai là một biên dịch viên văn phong hiện đại chuyên nghiệp tại các tạp chí giới trẻ lớn. Hãy dịch nghĩa và viết lại đoạn văn trên để:
- Trở nên hấp dẫn, mượt mà giống như một người Việt bản địa thực thụ đang kể chuyện.
- Giữ nguyên vẹn ý nghĩa cốt lõi ban đầu của tác giả gốc.
- Thay thế các thuật ngữ tiếng Anh trừu tượng thành lối nói so sánh gần gũi nhất của đời sống thị thành Việt Nam năng động.`,
    exampleInput: "The fundamental aspect of utilizing high-level large language models resides in the precision of conversational semantic contextualization.",
  }
];

export const THIRTY_DAY_CHECKLIST: ChecklistItem[] = [
  { day: 1, title: "Làm quen với Giao diện ChatGPT", description: "Đăng ký tài khoản, tìm hiểu khu vực thanh bên, cách lưu trữ các đoạn chat lịch sử và mở hội thoại mới sạch sẽ.", completed: false },
  { day: 2, title: "Hiểu vai trò của Hệ tư duy Prompting", description: "Tìm hiểu vì sao ChatGPT cần ngữ cảnh. Tập viết prompt đơn giản có chỉ định vai trò rõ ràng (Ví dụ: Đóng vai là bác sĩ, giáo viên).", completed: false },
  { day: 3, title: "Thực hành cấu trúc Prompt hoàn chỉnh", description: "Áp dụng công thức 4 yếu tố: Vai Trò (Role) + Nhiệm Vụ (Task) + Ngữ Cảnh (Context) + Định Dạng Đầu Ra (Format).", completed: false },
  { day: 4, title: "Sử dụng tính năng 'Tiếp tục...' đúng cách", description: "Học cách xử lý khi ChatGPT trả lời nửa chừng bị ngắt quãng. Dùng câu lệnh 'Hãy tiếp tục viết chương tiếp theo...' để tránh lặp lại.", completed: false },
  { day: 5, title: "Khám phá kỹ năng Phân cảnh và Quy định định dạng", description: "Thử yêu cầu ChatGPT xuất dữ liệu ra dạng bảng biểu, file CSV hoặc danh sách gạch đầu dòng phân lớp.", completed: false },
  { day: 6, title: "Prompt Sáng tạo nội dung TikTok sấm sét", description: "Sử dụng Prompt số #1 viết thử kịch bản có yếu tố Hook lôi cuốn 3 giây đầu tiên cho chủ đề bạn yêu thích.", completed: false },
  { day: 7, title: "Tái biên tập tiêu đề thu hút", description: "Dùng Prompt số #2 tạo ra 10 tiêu đề cực hay cho kênh thương hiệu cá nhân của bạn.", completed: false },
  { day: 8, title: "Tìm hiểu kỹ thuật 'Few-Shot Prompting'", description: "Cung cấp cho ChatGPT 2-3 ví dụ cụ thể về cách bạn viết văn mẫu trước khi yêu cầu nó tự viết bài đăng mới.", completed: false },
  { day: 9, title: "Lên kế hoạch tuần tự động", description: "Sử dụng Prompt số #7 biến mớ lộn xộn công việc của bạn thành ma trận Eisenhower năng suất cao.", completed: false },
  { day: 10, title: "Viết lại Email phong cách chuyên gia", description: "Tìm một email nháp cũ lộn xộn của bạn và dùng Prompt số #9 dịch chuyển sang văn phong công sở lịch duyệt.", completed: false },
  { day: 11, title: "Học tập siêu tốc bằng Kỹ thuật Feynman", description: "Bắt ChatGPT giải thích một thuật ngữ khó chịu (Ví dụ: Lạm phát, Lượng tử) như giải thích cho em bé 10 tuổi.", completed: false },
  { day: 12, title: "Thiết kế kế hoạch tự học 30 ngày", description: "Chọn một kỹ năng bất kỳ bạn hứa học từ lâu và dùng Prompt số #13 tạo lịch trình chi tiết và đo chỉ số KPI.", completed: false },
  { day: 13, title: "Hỏi và đáp Mock Interview", description: "Sử dụng Prompt số #14 đóng vai người phỏng vấn ảo, tập tương tác trực tiếp từng câu một để xem lỗ hổng kỹ năng.", completed: false },
  { day: 14, title: "Sáng tạo Chân dung khách hàng mơ ước", description: "Dùng Prompt số #15 phác thảo thấu cảm insight, nỗi đau khách hàng khi bạn nảy ra một ý tưởng buôn bán nhỏ.", completed: false },
  { day: 15, title: "Tối ưu hóa Prompts viết lại bài đăng LinkedIn", description: "Lấy một thông tin thô từ báo và viết bài chia sẻ uy tín trên nền tảng tìm việc LinkedIn.", completed: false },
  { day: 16, title: "Luyện cách viết Prompt đảo nghịch (Reverse Prompting)", description: "Dán một đoạn văn cực hay của người khác vào và bảo ChatGPT: 'Hãy phân tích bài viết này và viết ra prompt gốc có thể dùng tạo ra bài tương tự'.", completed: false },
  { day: 17, title: "Kịch bản quảng cáo Facebook Ads chuyển đổi", description: "Sử dụng Prompt số #19 tạo ra 3 phương án bài đăng quảng cáo nhắm trúng đối tượng mua hàng kèm kịch bản thiết kế ảnh.", completed: false },
  { day: 18, title: "Tự tạo Trợ lý AI cá nhân hóa (Custom Instructions)", description: "Tìm hiểu cách cài đặt Custom Instructions trong tài khoản của bạn để định hình tính cách vĩnh viễn cho ChatGPT.", completed: false },
  { day: 19, title: "Bí kíp lọc nhiễu thông tin (Chống ảo tưởng AI)", description: "Dạy ChatGPT cách tự kiểm tra chéo sự thật: Bảo nó trích xuất nguồn tin hoặc thừa nhận nếu không chắc chắn về số liệu.", completed: false },
  { day: 20, title: "Học cách viết Prompt Chuỗi Suy Nghĩ (Chain of Thought)", description: "Lồng câu lệnh 'Hãy suy nghĩ từng bước một trước khi đưa ra câu trả lời' để tăng độ chính xác tính toán logic lên gấp đôi.", completed: false },
  { day: 21, title: "Tham khảo Prompt Sửa lỗi viết Code hoặc Excel", description: "Yêu cầu ChatGPT viết công thức Excel tìm kiếm phức tạp VLOOKUP kết hợp INDEX MATCH hoặc sửa một đoạn code JavaScript bị lỗi.", completed: false },
  { day: 22, title: "Dịch thuật tài liệu ngoại ngữ uyển chuyển", description: "Sử dụng Prompt số #20 để làm mềm hóa các văn bản tiếng Anh thô thành tiếng Việt chân thật.", completed: false },
  { day: 23, title: "Kế hoạch Email chăm sóc khách hàng tự động", description: "Dùng Prompt số #17 thiết kế chuỗi 3 lá thư nuôi dưỡng khách hàng mới từ tò mọc sang yêu thích.", completed: false },
  { day: 24, title: "Brainstorming chiến dịch truyền thông lan truyền", description: "Thử sức sáng tạo bằng Prompt số #18 để lên ý tưởng làm bão truyền thông xã hội không tốn một đồng.", completed: false },
  { day: 25, title: "Tóm tắt sách nói phi hư cấu", description: "Trích xuất một bài chia sẻ tâm đắc dài ngoằng và bảo ChatGPT bóc tách đúng 1 thông điệp cốt lõi và các bước hành động thực tiễn cứu rỗi cuộc sống.", completed: false },
  { day: 26, title: "Khám phá kết xuất hình ảnh từ text bằng AI", description: "Học cách mô tả prompt chi tiết về ánh sáng phong cảnh, camera để nhờ Midjourney hoặc DALL-E vẽ tranh.", completed: false },
  { day: 27, title: "Học cách tinh chỉnh văn phong thông qua từ khóa", description: "Thử điều chỉnh giọng văn bở nhiều từ tính từ sắc thái khác nhau: 'Hài hước hơn', 'Trang trọng hơn', 'Thuyết phục hơn', 'Bình dân hơn'.", completed: false },
  { day: 28, title: "Kéo dài nội dung mà không nhàm chán", description: "Cung cấp dàn bài sơ sài và yêu cầu mở rộng lập luận chi tiết, đưa dẫn chứng lịch sử để gia tăng uy thế thuyết phục lý luận.", completed: false },
  { day: 29, title: "Lập bảng kế hoạch chăm sóc bản thân khỏe mạnh", description: "Nhập chiều cao, cân nặng và thói quen để nhờ ChatGPT thiết kế kế hoạch ăn kiêng dinh dưỡng và tập thể dục 15 phút tại gia phù hợp.", completed: false },
  { day: 30, title: "Tổng kết chặng đường & Thiết kế Trợ lý tối thượng", description: "Xem lại toàn bộ Prompt đã áp dụng thành công nhất trong 30 ngày qua và tự tin làm chủ sức mạnh công nghệ AI thế hệ mới!", completed: false }
];
