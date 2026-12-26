// Curated semantic merge groups to consolidate overlapping/duplicate questions.
// Format: each entry is [representativeId, ...duplicateIds].
// Original questions are NEVER deleted — users can toggle between "Gộp câu trùng" (default)
// and "Đầy đủ 446 câu gốc" anytime, and expand any merged card to see all original PDF wordings.
window.TRIET_MERGE_GROUPS = [
  // ==================== CHƯƠNG 01 ====================
  // c1-t1
  [8, 46],               // Thời điểm ra đời triết học (chiếm hữu nô lệ / TK VI–VIII TCN)
  [10, 11],              // Định nghĩa & đối tượng nghiên cứu triết học Mác – Lênin

  // c1-t2
  [1, 16, 26],           // Vai trò / mục đích / chức năng cơ bản của triết học: TGQ & PPL
  [14, 47, 61],          // Thế giới quan thần thoại (nguyên thủy, Âu Cơ, Thánh Gióng, Thần trụ trời)
  [35, 55],              // Thế giới quan tôn giáo (niềm tin tôn giáo, Tây Âu trung cổ)
  [91, 240],             // Vấn đề cơ bản của triết học & vai trò phân chia trường phái

  // c1-t3
  [9, 33],               // Triết học cổ điển Đức / Hêghen ảnh hưởng trực tiếp
  [18, 59],              // Kế thừa CNXH không tưởng Pháp (xã hội mới, tinh thần nhân đạo)
  [41, 42],              // Thực tiễn đấu tranh & địa vị giai cấp công nhân
  [4, 54],               // Tiền đề KHTN nửa đầu TK XIX & ý nghĩa đối với tư duy biện chứng

  // c1-t4
  [15, 38],              // Đối tượng & vai trò triết học trong 3 bộ phận CN Mác – Lênin
  [17, 36],              // Đối tượng của Kinh tế chính trị Mác – Lênin
  [20, 32],              // Vai trò & giai đoạn V.I. Lênin bảo vệ, phát triển CN Mác
  [21, 23],              // Cách mạng Tháng Mười Nga chứng minh sức ảnh hưởng & tính hiện thực
  [39, 58],              // Giá trị nhân văn & giải phóng giai cấp vô sản, con người

  // ==================== CHƯƠNG 02 ====================
  // c2-t1
  [92, 280],             // Vai trò / đóng góp của CNDV cổ đại
  [93, 274],             // Cơ sở ra đời CNDV siêu hình (cơ học cổ điển)
  [94, 254, 281],        // Tư duy siêu hình máy móc (lực đẩy/hút, biệt lập tĩnh tại)
  [73, 245, 265, 305],   // Đêmôcrít & thuyết nguyên tử (đỉnh cao DV cổ đại)
  [241, 295],            // Nguồn gốc tồn tại & phát triển của CNDV (khoa học & thực tiễn)
  [242, 277, 279],       // Duy tâm chủ quan (cảm giác cá nhân, Béccơly & Hium)
  [243, 244, 278],       // Duy tâm khách quan (ý niệm khách quan, Platon, Hêghen)
  [252, 253],            // Đặc điểm & hạn chế chung của DV cổ đại
  [81, 276],             // Xuất phát điểm của chủ nghĩa duy tâm (ý thức quyết định vật chất)

  // c2-t2
  [68, 69, 86],          // Bản chất vật chất, tính thống nhất & vĩnh viễn của TG (CNDVBC)
  [74, 98, 216, 261, 262, 284, 287], // Thực tại khách quan — thuộc tính chung nhất phân biệt VC & YT
  [96, 283],             // Định nghĩa vật chất của V.I. Lênin & tác giả
  [97, 219],             // Phân biệt vật chất với vật thể (vật thể vẫn là vật chất)
  [119, 304],            // Không thuộc tính thống nhất VC (bộ phận riêng biệt tách rời)
  [246, 247, 298],       // Ý nghĩa định nghĩa VC của Lênin đối với TH & KHTN
  [260, 264],            // Vật chất là phạm trù triết học có tính vô cùng, vô tận
  [294, 302],            // Khủng hoảng vật lý cuối TK XIX & CNDT lợi dụng phóng xạ

  // c2-t3
  [63, 84, 85, 235, 272, 286], // Đứng im là tương đối, tạm thời (không tách rời / không tuyệt đối)
  [71, 259, 285],        // Nguồn gốc & tính chất vận động: tự thân vận động
  [82, 208, 229, 248, 258, 312], // Vận động là phương thức tồn tại, không có vận động ngoài vật chất
  [72, 106, 183, 231, 233], // KG – TG là hình thức tồn tại, không tách rời VC, vô cùng vô tận
  [186, 314, 315],       // Vận động vật lý (nhiệt, điện, từ — đun nước sôi, sắt giãn nở)
  [185, 250],            // Vận động hóa học (hóa hợp, phân giải — phân hủy xác động thực vật)

  // c2-t4
  [75, 100],             // Nguồn gốc tự nhiên của ý thức (bộ óc con người & TG khách quan)
  [76, 102, 267],        // Nguồn gốc xã hội của ý thức (lao động và ngôn ngữ)
  [77, 269],             // Kết cấu của ý thức (tri thức, tình cảm, ý chí)
  [78, 79, 271],         // Vai trò số 1 của tri thức trong ý thức
  [103, 268, 331],       // Đặc trưng phản ánh năng động, sáng tạo của ý thức
  [104, 105],            // Bản chất xã hội của ý thức (hình ảnh chủ quan của TG khách quan)
  [130, 132],            // Nguyên tắc khách quan & phát huy năng động sáng tạo rút ra từ MQH VC–YT
  [289, 300],            // Ý thức tác động trở lại vật chất thông qua hoạt động thực tiễn
  [290, 291],            // Nguyên tắc khách quan & chống chủ quan duy ý chí

  // c2-t5
  [109, 111, 166, 175, 230], // Khái niệm, tính khách quan & phạm vi của mối liên hệ
  [110, 163, 210],       // Tư duy siêu hình (cô lập) vs tư duy biện chứng (chỉnh thể liên hệ)
  [112, 144, 158],       // Định nghĩa khái niệm phát triển (vận động tiến lên)
  [121, 125, 162],       // Định nghĩa phép biện chứng của Ph. Ăngghen
  [138, 141, 179, 212, 227], // Nguyên lý MLH phổ biến → quan điểm toàn diện & lịch sử – cụ thể
  [190, 309],            // Phân biệt phát triển và vận động (trường hợp đặc biệt)
  [194, 232],            // Đặc trưng PBCDV (thống nhất TGQ duy vật & PPL biện chứng)
  [197, 201, 321],       // Thành ngữ minh họa MLH phổ biến (Bứt dây động rừng, Môi hở răng lạnh, Con sâu...)
  [236, 322, 324],       // Quan điểm phát triển & ví dụ minh họa (Không ai giàu ba họ, Còn da lông mọc)

  // c2-t6
  [108, 128, 161, 228],  // Khái niệm Chất (tính quy định làm nó là nó, phân biệt sự vật)
  [117, 169],            // Khái niệm Lượng (số lượng, quy mô, trình độ, tốc độ)
  [122, 142],            // Khái niệm Độ (khoảng giới hạn chất chưa đổi)
  [139, 150, 168],       // Quy luật Lượng – Chất vạch ra cách thức vận động, phát triển
  [147, 170, 237],       // Khái niệm Bước nhảy (chuyển hóa căn bản về chất tại điểm nút)
  [149, 199],            // Quan hệ biện chứng giữa Chất và Lượng (không tách rời)
  [234, 325],            // Ý nghĩa PPL Lượng – Chất (tích lũy dần, chống nôn nóng đốt cháy giai đoạn)

  // c2-t7
  [118, 173, 181],       // Khái niệm & bản chất mâu thuẫn biện chứng (vừa thống nhất vừa đấu tranh)
  [127, 207],            // Vai trò mâu thuẫn: nguồn gốc, động lực của sự phát triển
  [129, 174],            // Ý nghĩa PPL QL mâu thuẫn (thừa nhận khách quan, chống dĩ hòa vi quý)
  [134, 148],            // Khái niệm tính kế thừa biện chứng (lưu giữ chọn lọc cái cũ)
  [135, 171, 180],       // Trạng thái thống nhất các mặt đối lập (nương tựa làm tiền đề)
  [140, 176],            // Phủ định biện chứng (tính khách quan & tính kế thừa)
  [152, 214, 223],       // Thống nhất tương đối (đứng im) vs đấu tranh tuyệt đối (phát triển)
  [159, 204],            // Hạt nhân (cốt lõi) của PBCDV là quy luật mâu thuẫn
  [177, 238],            // Con đường phát triển hình xoáy ốc (quanh co, có khi thụt lùi tạm thời)

  // c2-t8
  [107, 202],            // Tuyệt đối hóa thực tiễn → chủ nghĩa kinh nghiệm, thực dụng
  [115, 191],            // Cấp độ biểu tượng (tái hiện khi không tiếp xúc trực tiếp)
  [178, 217],            // Thực tiễn là tiêu chuẩn duy nhất kiểm tra chân lý / sai lầm
  [193, 218],            // Mục đích của nhận thức: phục vụ, cải tạo thực tiễn
  [221, 225],            // Tính khách quan của chân lý (tri thức phù hợp hiện thực khách quan)

  // ==================== CHƯƠNG 03 ====================
  // c3-t1
  [167, 333],            // Lực lượng sản xuất là nội dung vật chất của PTSX
  [327, 355, 416],       // Sản xuất vật chất là cơ sở tiến bộ & phương thức tồn tại nhân loại
  [332, 347, 356],       // Phương thức sản xuất (phân biệt nền kinh tế & quyết định chuyển biến LS)
  [370, 439],            // Điểm xuất phát nghiên cứu xã hội của Mác – Ăngghen
  [374, 394, 438],       // Trích dẫn C. Mác về công cụ / cái cối xay (phương thức sản xuất)

  // c3-t2
  [334, 431],            // Người lao động giữ vai trò quyết định / LLSX hàng đầu
  [336, 398],            // Quan hệ thống nhất biện chứng (“quan hệ song trùng”) LLSX – QHSX
  [337, 339, 413],       // QHSX phù hợp thúc đẩy, lạc hậu kìm hãm LLSX
  [368, 372, 383, 404, 411], // Công cụ lao động là yếu tố động nhất, cách mạng nhất, quyết định TLSX
  [385, 389, 440],       // Quy luật cơ bản nhất: QHSX phù hợp trình độ LLSX
  [387, 436, 437, 445],  // Khoa học – công nghệ trở thành LLSX trực tiếp
  [388, 393, 417, 448],  // Vai trò quyết định của LLSX (ưu tiên phát triển kinh tế, CNH–HĐH)
  [446, 449, 450],       // Vận dụng QL LLSX–QHSX: Đổi mới 1986, tránh nôn nóng, bài học Lênin

  // c3-t3
  [402, 406],            // Vai trò quyền lực Nhà nước trong kiến trúc thượng tầng
  [405, 444],            // Thực chất quan hệ CSHT – KTTT là quan hệ kinh tế – chính trị
  [420, 421, 432],       // Tác động lại của chính trị đối với kinh tế (đổi mới KT–CT, Đảng then chốt)

  // c3-t4
  [341, 395],            // Định nghĩa & 3 yếu tố cấu thành tồn tại xã hội
  [343, 344, 377],       // Định nghĩa ý thức xã hội (mặt tinh thần phản ánh TTXH)
  [346, 427, 428],       // Kết cấu YTXH theo trình độ: ý thức thông thường vs ý thức lý luận
  [348, 396],            // Tư tưởng / hệ tư tưởng chủ đạo là của giai cấp thống trị
  [350, 425],            // Tâm lý xã hội (tình cảm, phong tục thờ cúng tổ tiên, trực tiếp tự phát)
  [351, 426],            // Hai cấp độ YTXH: tâm lý xã hội & hệ tư tưởng
  [354, 401],            // Ý thức xã hội mang tính giai cấp & nguyên nhân
  [358, 335],            // TTXH có trước quyết định YTXH (không phải YTXH quyết định văn minh)
  [364, 369, 400],       // CNDVLS (độc lập tương đối) vs CNDV siêu hình (phụ thuộc tuyệt đối)
  [378, 399],            // Điều kiện YTXH tác động trở lại TTXH (lý luận KH & qua thực tiễn)
  [397, 408],            // Các biểu hiện tính độc lập tương đối của YTXH
  [410, 424],            // Vì sao YTXH thường lạc hậu hơn TTXH

  // c3-t5
  [263, 352, 386],       // Lao động là yếu tố đầu tiên đảm bảo sinh tồn & hoàn thiện con người
  [338, 380],            // Bản chất con người là tổng hòa những quan hệ xã hội (Mác)
  [349, 373, 381],       // Lao động biến vượn thành người (Ăngghen)
  [366, 379],            // Con người phụ thuộc & chịu ảnh hưởng của giới tự nhiên
  [220, 423, 443]        // Mâu thuẫn & đấu tranh giai cấp (bắt nguồn từ LLSX–QHSX, động lực CMXH)
];
