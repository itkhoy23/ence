// Structure of all 3 chapters and study topics, plus summary notes & comparison tables
window.TRIET_TOPICS = {
  chapters: [
    {
      id: 'ch1',
      code: 'C01',
      title: 'Chương 01: Triết học và vai trò của triết học trong đời sống xã hội',
      shortTitle: 'Chương 01: Khái luận Triết học',
      description: 'Nguồn gốc, khái niệm, đối tượng, vấn đề cơ bản của triết học, các hình thức thế giới quan và sự ra đời – phát triển của triết học Mác – Lênin (Câu 1–62).'
    },
    {
      id: 'ch2',
      code: 'C02',
      title: 'Chương 02: Chủ nghĩa duy vật biện chứng',
      shortTitle: 'Chương 02: Duy vật biện chứng',
      description: 'Vật chất và ý thức; vận động, đứng im, không gian và thời gian; phép biện chứng duy vật (2 nguyên lý, 3 quy luật); lý luận nhận thức và thực tiễn (Câu 63–331).'
    },
    {
      id: 'ch3',
      code: 'C03',
      title: 'Chương 03: Chủ nghĩa duy vật lịch sử',
      shortTitle: 'Chương 03: Duy vật lịch sử',
      description: 'Sản xuất vật chất, lực lượng sản xuất – quan hệ sản xuất, cơ sở hạ tầng – kiến trúc thượng tầng, tồn tại xã hội – ý thức xã hội, giai cấp và con người (Câu 332–450).'
    }
  ],

  topics: [
    // ==================== CHƯƠNG 01 ====================
    {
      id: 'c1-t1',
      chapter: 'ch1',
      code: 'Mục 1.1',
      title: 'Khái niệm, nguồn gốc và đối tượng của triết học',
      points: [
        'Triết học xuất hiện vào khoảng thế kỷ VI–VIII TCN (thời kỳ chiếm hữu nô lệ) sớm nhất ở 3 trung tâm: Ấn Độ, Trung Quốc và Hy Lạp.',
        'Nguồn gốc nhận thức: Tư duy con người phát triển đến mức biết trừu tượng hóa, khái quát hóa, hệ thống hóa toàn bộ tri thức rời rạc.',
        'Nguồn gốc xã hội: Xã hội phân chia giai cấp, phân công lao động, đặc biệt là phân chia lao động trí óc và lao động chân tay.',
        'Triết học Mác – Lênin là hệ thống quan điểm lý luận chung nhất về thế giới và vị trí con người trong thế giới đó; là khoa học về những quy luật vận động, phát triển chung nhất của tự nhiên, xã hội và tư duy.',
        'Khác với khoa học cụ thể nghiên cứu từng lĩnh vực riêng biệt, triết học nghiên cứu những quy luật chung nhất và mang tính giai cấp.'
      ],
      table: {
        headers: ['Thời kỳ', 'Đặc điểm đối tượng nghiên cứu triết học'],
        rows: [
          ['Cổ đại', '“Triết học là khoa học của mọi khoa học” – bao gồm toàn bộ tri thức nhân loại.'],
          ['Trung cổ (Tây Âu)', 'Chịu sự chi phối của thần học tôn giáo; đối tượng là Thượng đế và quyền năng của Thượng đế.'],
          ['Phục hưng & Cận đại', 'Tách dần khỏi thần học, gắn với khoa học tự nhiên; chủ nghĩa duy vật siêu hình phát triển mạnh.'],
          ['Triết học Mác – Lênin', 'Giải quyết mối quan hệ giữa tồn tại và tư duy trên lập trường duy vật triệt để; nghiên cứu quy luật chung nhất của tự nhiên, xã hội, tư duy.']
        ]
      },
      tip: 'Dễ nhầm giữa “nguồn gốc nhận thức” (tư duy trừu tượng hóa, khái quát hóa) và “nguồn gốc xã hội” (phân chia lao động trí óc – chân tay). Câu hỏi nói về “hình thành tư duy khái quát” → nhận thức; nói về “phân công lao động, giai cấp” → xã hội.'
    },
    {
      id: 'c1-t2',
      chapter: 'ch1',
      code: 'Mục 1.2',
      title: 'Thế giới quan, vấn đề cơ bản và chức năng của triết học',
      points: [
        'Thế giới quan là hệ thống quan điểm, định hướng nhận thức cơ bản của con người về thế giới và vị trí của bản thân trong thế giới ấy.',
        'Trình tự xuất hiện các hình thức thế giới quan: Thần thoại → Tôn giáo → Triết học (TGQ khoa học triết học là trình độ cao nhất).',
        'Trong TGQ tôn giáo, niềm tin tôn giáo đóng vai trò chủ yếu. Truyền thuyết Âu Cơ – Lạc Long Quân, Thánh Gióng, Thần trụ trời thuộc TGQ thần thoại.',
        'Vấn đề cơ bản của triết học (theo Ăngghen) là mối quan hệ giữa tư duy và tồn tại (tinh thần và giới tự nhiên), gồm 2 mặt: bản thể luận (cái nào có trước) và nhận thức luận (con người có nhận thức được thế giới không).',
        'Thuyết khả tri khẳng định con người có thể hiểu được bản chất thế giới (đối lập với thuyết bất khả tri).',
        'Triết học có 2 chức năng cơ bản: chức năng thế giới quan và chức năng phương pháp luận.'
      ],
      table: {
        headers: ['Hình thức TGQ', 'Đặc trưng nổi bật', 'Ví dụ điển hình'],
        rows: [
          ['Thần thoại', 'Nhân cách hóa tự nhiên, hư cấu, sơ khai nhất (nguyên thủy).', 'Thần trụ trời, Âu Cơ – Lạc Long Quân, Thánh Gióng.'],
          ['Tôn giáo', 'Dựa vào niềm tin tôn giáo, lực lượng siêu nhiên.', 'Xã hội Tây Âu thời trung cổ.'],
          ['Triết học', 'Dựa trên lý luận, lập luận, khái quát hóa (trình độ cao nhất).', 'Hệ thống quan điểm của triết học Mác – Lênin.']
        ]
      },
      tip: 'Cứ hỏi “Vai trò / chức năng / mục đích cơ bản nhất của triết học” → chọn ngay cặp từ khóa: Thế giới quan và phương pháp luận.'
    },
    {
      id: 'c1-t3',
      chapter: 'ch1',
      code: 'Mục 1.3',
      title: 'Điều kiện, tiền đề ra đời của triết học Mác – Lênin',
      points: [
        'Tiền đề kinh tế – xã hội: Sự phát triển của phương thức sản xuất TBCN làm sâu sắc mâu thuẫn giữa giai cấp tư sản và giai cấp công nhân (phong trào công nhân những năm 30–40 thế kỷ XIX trở thành lực lượng chính trị độc lập).',
        'Tiền đề lý luận (3 nguồn gốc): Triết học cổ điển Đức (trực tiếp là phép biện chứng của Hêghen và chủ nghĩa duy vật của Phoiơbắc), Kinh tế chính trị cổ điển Anh (A. Smít, Đ. Ricácđô → Mác xây dựng học thuyết Giá trị thặng dư), và Chủ nghĩa xã hội không tưởng Pháp (tinh thần nhân đạo, phác họa xã hội mới).',
        'Tiền đề khoa học tự nhiên (3 phát minh vĩ đại nửa đầu TK XIX): Học thuyết tế bào, Định luật bảo toàn và chuyển hóa năng lượng, Thuyết tiến hóa của Đácuyn.'
      ],
      table: {
        headers: ['Nguồn gốc lý luận', 'Kế thừa cốt lõi', 'Khắc phục hạn chế'],
        rows: [
          ['Triết học cổ điển Đức (Hêghen)', 'Phép biện chứng (hạt nhân hợp lý)', 'Thế giới quan duy tâm'],
          ['Kinh tế chính trị cổ điển Anh (A. Smít)', 'Học thuyết giá trị lao động', 'Xây dựng lý luận Giá trị thặng dư'],
          ['CNXH không tưởng Pháp', 'Tinh thần nhân đạo, phác họa xã hội CSCN', 'Tính không tưởng, thiếu cơ sở khoa học']
        ]
      },
      tip: 'Đề rất hay hỏi bẫy về Hêghen: Mác KẾ THỪA “phép biện chứng” nhưng KHẮC PHỤC “thế giới quan duy tâm” của Hêghen.'
    },
    {
      id: 'c1-t4',
      chapter: 'ch1',
      code: 'Mục 1.4',
      title: 'Các bộ phận, giai đoạn phát triển & giá trị của chủ nghĩa Mác – Lênin',
      points: [
        '3 bộ phận cấu thành chủ nghĩa Mác – Lênin: (1) Triết học Mác – Lênin (nghiên cứu thế giới trong tính chỉnh thể, là cơ sở TGQ và PPL chung), (2) Kinh tế chính trị Mác – Lênin (quy luật kinh tế của PTSX TBCN và CSCN), (3) Chủ nghĩa xã hội khoa học (giải phóng giai cấp vô sản, cách mạng XHCN).',
        '2 giai đoạn chính: Giai đoạn hình thành & phát triển (C. Mác và Ph. Ăngghen, giữa TK XIX) và giai đoạn bảo vệ & phát triển (V.I. Lênin, cuối TK XIX – đầu TK XX).',
        'Thành tựu vĩ đại nhất của cuộc cách mạng trong triết học: xây dựng phép biện chứng duy vật và chủ nghĩa duy vật lịch sử (chấm dứt sự thống trị của phép biện chứng duy tâm).',
        'Sự kiện lịch sử đầu tiên chứng minh tính hiện thực của chủ nghĩa Mác – Lênin: Cách mạng Tháng Mười Nga (1917).',
        'Tác phẩm “Tư bản” làm sáng tỏ bản chất của PTSX TBCN; văn kiện cương lĩnh đầu tiên chuẩn giáo trình là “Tuyên ngôn của Đảng Cộng sản” (1848).'
      ],
      tip: 'Phân biệt đối tượng 3 môn: Triết học = quy luật chung nhất / chỉnh thể; KTCT = quy luật kinh tế / PTSX; CNXHKH = cách mạng XHCN / giải phóng giai cấp vô sản.'
    },

    // ==================== CHƯƠNG 02 ====================
    {
      id: 'c2-t1',
      chapter: 'ch2',
      code: 'Mục 2.1',
      title: 'Chủ nghĩa duy vật, duy tâm và nhị nguyên trong lịch sử',
      points: [
        'Giải quyết mặt thứ nhất vấn đề cơ bản của triết học (vật chất hay ý thức có trước) là cơ sở phân chia trường phái triết học.',
        'Chủ nghĩa duy vật (vật chất có trước) có 3 hình thức lịch sử: Duy vật chất phác (cổ đại: Ấn Độ, Trung Quốc – ngũ hành, Hy Lạp – Đêmôcrít, Anaximander), Duy vật siêu hình (TK XVII–XVIII: gắn với cơ học cổ điển, Niuton – đồng nhất vật chất với khối lượng), và Duy vật biện chứng (Mác – Ăngghen sáng lập, Lênin bảo vệ và phát triển).',
        'Chủ nghĩa duy tâm (ý thức có trước) có 2 hình thức: Duy tâm chủ quan (Béccơly, Hium – “sự vật là phức hợp những cảm giác” của cá nhân) và Duy tâm khách quan (Platon – “cái bóng của ý niệm”, Hêghen – ý niệm tuyệt đối).',
        'Chủ nghĩa nhị nguyên về thực chất cùng bản chất với khuynh hướng duy tâm. Các nhà duy vật trước Mác khi giải quyết vấn đề xã hội thường rơi vào “duy vật nửa vời, không triệt để”.'
      ],
      table: {
        headers: ['Trường phái', 'Đại biểu / Quan điểm tiêu biểu', 'Hạn chế chính'],
        rows: [
          ['Duy vật chất phác (cổ đại)', 'Ngũ hành (TQ), apayron (Anaximander), nguyên tử (Đêmôcrít)', 'Đồng nhất vật chất với dạng vật thể cụ thể; thiếu cơ sở KHTN'],
          ['Duy vật siêu hình (XVII–XVIII)', 'Niuton (khối lượng), gắn cơ học cổ điển', 'Tư duy máy móc, cô lập, tĩnh tại, bất biến'],
          ['Duy vật biện chứng', 'C. Mác, Ph. Ăngghen, V.I. Lênin', 'Khắc phục triệt để các hạn chế trước đó'],
          ['Duy tâm chủ quan', 'Béccơly, Hium (“phức hợp cảm giác”)', 'Tuyệt đối hóa cảm giác, ý thức cá nhân'],
          ['Duy tâm khách quan', 'Platon (“cái bóng của ý niệm”), Hêghen', 'Thừa nhận tinh thần/ý niệm khách quan có trước vật chất']
        ]
      },
      tip: 'Cứ thấy “cảm giác của con người / cá nhân” → Duy tâm chủ quan. Thấy “ý niệm, tinh thần khách quan, Thượng đế” → Duy tâm khách quan. Thấy “nguyên tử, nước, lửa, ngũ hành” → Duy vật chất phác.'
    },
    {
      id: 'c2-t2',
      chapter: 'ch2',
      code: 'Mục 2.2',
      title: 'Định nghĩa vật chất của V.I. Lênin & tính thống nhất vật chất',
      points: [
        'Bối cảnh cuối TK XIX – đầu TK XX: các phát minh tia X (Roentgen), phóng xạ (Becquerel), điện tử (Thomson) phá vỡ quan niệm cũ coi nguyên tử là bất biến → khủng hoảng thế giới quan vật lý; chủ nghĩa duy tâm lợi dụng nói “vật chất tiêu tan”.',
        'Định nghĩa của Lênin: Vật chất là một phạm trù triết học dùng để chỉ thực tại khách quan được đem lại cho con người trong cảm giác, được cảm giác của chúng ta chép lại, chụp lại, phản ánh, và tồn tại không lệ thuộc vào cảm giác.',
        'Thuộc tính chung nhất (tiêu chuẩn duy nhất) để phân biệt vật chất với ý thức: Thực tại khách quan (tồn tại độc lập ngoài ý thức con người).',
        'Lênin khắc phục hạn chế của duy vật trước Mác nhờ phân biệt rõ “vật chất” (phạm trù triết học, vô cùng vô tận) với “vật thể” (dạng tồn tại cụ thể). Cả quan hệ sản xuất, phản điện từ, phản hạt nhân đều thuộc phạm trù vật chất.',
        'Thế giới thống nhất ở tính vật chất (chỉ có một thế giới duy nhất là thế giới vật chất, tồn tại vĩnh viễn, vô tận, không tự sinh ra và không mất đi).'
      ],
      tip: 'Hỏi “thuộc tính chung nhất / tiêu chuẩn phân biệt vật chất với ý thức” → chọn Thực tại khách quan (hoặc “tồn tại độc lập với ý thức”). Hỏi “phân biệt với gì để khắc phục CNDV cũ” → Vật thể.'
    },
    {
      id: 'c2-t3',
      chapter: 'ch2',
      code: 'Mục 2.3',
      title: 'Vận động, đứng im, không gian và thời gian',
      points: [
        'Vận động là phương thức tồn tại của vật chất (thuộc tính cố hữu, tự thân vận động): không có vật chất nào không vận động và không có vận động nào ngoài vật chất.',
        '5 hình thức vận động cơ bản (Ăngghen) xếp từ thấp đến cao: Cơ học → Vật lý → Hóa học → Sinh học → Xã hội. Hình thức sau bao gồm hình thức trước (lịch sử KHÔNG phải 1 trong 5 hình thức).',
        'Đứng im là sự vận động trong trạng thái thăng bằng, ổn định tương đối. Đứng im chỉ có tính tạm thời, tương đối; còn vận động là tuyệt đối, vĩnh viễn.',
        'Không gian và thời gian là hình thức tồn tại của vật chất, không tách rời vật chất, mang tính khách quan và vô cùng vô tận. Không gian xét về mặt quảng tính (trật tự sắp xếp, kích thước); thời gian xét về mặt trường tính (nhanh chậm, kế tiếp, độ dài — giờ, phút, giây là đơn vị đo thời gian).'
      ],
      table: {
        headers: ['Hình thức vận động', 'Đặc trưng', 'Ví dụ hay gặp trong đề'],
        rows: [
          ['Cơ học (thấp nhất)', 'Thay đổi vị trí vật thể trong không gian', 'Quả bóng lăn, xe chạy'],
          ['Vật lý', 'Phân tử, hạt cơ bản, nhiệt, điện từ', 'Đun nước sôi, thanh sắt giãn nở vì nhiệt'],
          ['Hóa học', 'Hóa hợp và phân giải các chất vô cơ, hữu cơ', 'Phân hủy xác động, thực vật'],
          ['Sinh học', 'Trao đổi chất giữa cơ thể và môi trường', 'Sinh trưởng, quang hợp'],
          ['Xã hội (cao nhất)', 'Biến đổi các hình thái kinh tế – xã hội', 'Đấu tranh giai cấp, cách mạng']
        ]
      },
      tip: 'Cẩn thận bẫy câu 314 & 315: đun nước sôi và thanh sắt giãn nở dưới ánh nắng đều là hiện tượng nhiệt → vận động VẬT LÝ (không phải hóa học). Phân hủy xác động thực vật → HÓA HỌC.'
    },
    {
      id: 'c2-t4',
      chapter: 'ch2',
      code: 'Mục 2.4',
      title: 'Nguồn gốc, bản chất, kết cấu của ý thức & quan hệ vật chất – ý thức',
      points: [
        'Nguồn gốc tự nhiên của ý thức: Bộ óc con người + sự phản ánh thế giới khách quan vào bộ óc đó. (Phản ánh là thuộc tính có ở mọi dạng vật chất, riêng phản ánh ý thức mang tính năng động, sáng tạo).',
        'Nguồn gốc xã hội của ý thức: Lao động và ngôn ngữ (ngôn ngữ là “cái vỏ vật chất của ý thức”).',
        'Bản chất của ý thức: Là hình ảnh chủ quan của thế giới khách quan; là quá trình phản ánh tích cực, năng động, sáng tạo.',
        'Kết cấu của ý thức gồm 3 yếu tố: Tri thức, Tình cảm, Ý chí. Trong đó TRI THỨC là nhân tố quan trọng nhất (phương thức tồn tại, định hướng mức độ biểu hiện của các yếu tố khác).',
        'Mối quan hệ biện chứng giữa vật chất và ý thức: Vật chất quyết định ý thức; ý thức có tính độc lập tương đối và tác động trở lại vật chất THÔNG QUA hoạt động thực tiễn.',
        'Ý nghĩa phương pháp luận: (1) Nguyên tắc khách quan (xuất phát từ thực tế khách quan, chống chủ quan duy ý chí); (2) Phát huy tính năng động, sáng tạo của ý thức.'
      ],
      tip: 'Rất dễ nhầm: “Nguồn gốc tự nhiên” = bộ óc + thế giới khách quan; “Nguồn gốc xã hội” = lao động + ngôn ngữ; “Nhân tố quan trọng nhất của ý thức” = tri thức; “Cầu nối để ý thức tác động lại vật chất” = hoạt động thực tiễn.'
    },
    {
      id: 'c2-t5',
      chapter: 'ch2',
      code: 'Mục 2.5',
      title: 'Phép biện chứng & hai nguyên lý cơ bản (Mối liên hệ phổ biến, Phát triển)',
      points: [
        'Phép biện chứng là học thuyết về những quy luật phổ biến của sự vận động, phát triển của tự nhiên, xã hội và tư duy (Ăngghen). Có 3 hình thức lịch sử: PBC chất phác cổ đại (Hêraclit: “mọi vật đều trôi”), PBC duy tâm cổ điển Đức (Hêghen), và PBC duy vật (Mác – Ăngghen).',
        'Đối lập với biện chứng là phương pháp siêu hình: xem xét sự vật trong trạng thái cô lập, tách biệt, tĩnh tại, bất biến (vd: “Thầy bói xem voi”).',
        'Nguyên lý về mối liên hệ phổ biến: cơ sở quy định là tính thống nhất vật chất của thế giới. Tính chất: khách quan, phổ biến, đa dạng. Ý nghĩa PPL: Quan điểm toàn diện và quan điểm lịch sử – cụ thể (vd: “Bứt dây động rừng”, “Môi hở răng lạnh”, “Con sâu làm rầu nồi canh”).',
        'Nguyên lý về sự phát triển: phát triển là trường hợp đặc biệt của vận động — vận động theo khuynh hướng đi lên (từ thấp đến cao, đơn giản đến phức tạp, kém hoàn thiện đến hoàn thiện hơn) theo đường xoáy ốc (quanh co, phức tạp, có thể thụt lùi tạm thời). Ý nghĩa PPL: Quan điểm phát triển (vd: “Không ai giàu ba họ...”, “Còn da lông mọc...”).'
      ],
      table: {
        headers: ['Tiêu chí', 'Phương pháp biện chứng', 'Phương pháp siêu hình'],
        rows: [
          ['Mối liên hệ', 'Liên hệ, ràng buộc, chuyển hóa qua lại trong chỉnh thể', 'Cô lập, tách biệt, không liên hệ qua lại'],
          ['Sự phát triển', 'Vận động đi lên quanh co (xoáy ốc), do mâu thuẫn bên trong', 'Đứng im hoặc đi lên đơn thuần về lượng'],
          ['Hình ảnh ví dụ', '“Môi hở răng lạnh”, “Bứt dây động rừng”', '“Thầy bói xem voi”']
        ]
      },
      tip: 'Hỏi về “quan điểm toàn diện” hay “lịch sử – cụ thể” → Nguyên lý về mối liên hệ phổ biến. Hỏi về “cơ sở của sự liên hệ” → Tính thống nhất vật chất của thế giới.'
    },
    {
      id: 'c2-t6',
      chapter: 'ch2',
      code: 'Mục 2.6',
      title: 'Quy luật Lượng – Chất (Cách thức vận động, phát triển)',
      points: [
        'Quy luật chuyển hóa từ những thay đổi về lượng thành những thay đổi về chất và ngược lại vạch ra CÁCH THỨC của sự vận động, phát triển.',
        'Chất: tính quy định khách quan vốn có làm cho sự vật là nó chứ không phải cái khác; tổng hợp các thuộc tính cơ bản; có tính tương đối ổn định (mỗi sự vật có nhiều chất).',
        'Lượng: chỉ số lượng, quy mô, trình độ, tốc độ vận động phát triển (mang tính khách quan, không phụ thuộc ý chí con người).',
        'Độ: khoảng giới hạn mà ở đó thay đổi về lượng chưa làm thay đổi căn bản về chất (sự vật vẫn còn là nó).',
        'Điểm nút: điểm giới hạn mà tại đó thay đổi về lượng đã đủ làm thay đổi căn bản về chất.',
        'Bước nhảy: sự chuyển hóa căn bản về chất của sự vật do sự thay đổi về lượng trước đó gây nên (tại điểm nút).',
        'Ý nghĩa PPL: Phải kiên trì từng bước tích lũy về lượng mới dẫn đến thay đổi về chất; chống tư tưởng nôn nóng, đốt cháy giai đoạn (tả khuynh) và bảo thủ, trì trệ (hữu khuynh).'
      ],
      table: {
        headers: ['Quy luật PBCDV', 'Vạch ra điều gì?', 'Vai trò / Hình ảnh'],
        rows: [
          ['Lượng – Chất', 'CÁCH THỨC của sự phát triển', 'Tích lũy lượng → Điểm nút → Bước nhảy'],
          ['Mâu thuẫn (Thống nhất & đấu tranh các mặt đối lập)', 'NGUỒN GỐC, ĐỘNG LỰC của sự phát triển', 'Hạt nhân (cốt lõi) của phép biện chứng duy vật'],
          ['Phủ định của phủ định', 'KHUYNH HƯỚNG của sự phát triển', 'Đường xoáy ốc, có kế thừa']
        ]
      },
      tip: 'Ghi nhớ bộ 3 câu thần chú: Lượng – Chất = CÁCH THỨC; Mâu thuẫn = NGUỒN GỐC, ĐỘNG LỰC (HẠT NHÂN); Phủ định của phủ định = KHUYNH HƯỚNG (XOÁY ỐC).'
    },
    {
      id: 'c2-t7',
      chapter: 'ch2',
      code: 'Mục 2.7',
      title: 'Quy luật Mâu thuẫn & Quy luật Phủ định của phủ định',
      points: [
        'Quy luật thống nhất và đấu tranh giữa các mặt đối lập (quy luật mâu thuẫn) là HẠT NHÂN (cốt lõi) của phép biện chứng duy vật; vạch ra NGUỒN GỐC, ĐỘNG LỰC của sự phát triển.',
        'Mặt đối lập vừa thống nhất (nương tựa, làm tiền đề tồn tại cho nhau — tính TƯƠNG ĐỐI, tạm thời, gắn với đứng im) vừa đấu tranh (bài trừ, phủ định nhau — tính TUYỆT ĐỐI, vĩnh viễn, gắn với vận động và phát triển).',
        'Trong xã hội có giai cấp, mâu thuẫn giữa giai cấp thống trị và bị trị dẫn đến cách mạng xã hội; trong sinh giới minh họa bởi đấu tranh sinh tồn.',
        'Ý nghĩa PPL: Tôn trọng, thừa nhận mâu thuẫn là khách quan vốn có; giải quyết mâu thuẫn theo quan điểm lịch sử – cụ thể (KHÔNG theo lối “dĩ hòa vi quý”).',
        'Phủ định biện chứng có 2 tính chất cơ bản: Tính khách quan và tính kế thừa (giữ lại yếu tố tích cực của cái cũ). Trái lại, phủ định siêu hình là phủ định sạch trơn (như thái độ tự phụ, coi thường lớp đi trước).',
        'Con đường phát triển được mô phỏng theo hình xoáy ốc (vòng sau cao hơn vòng trước nhưng dường như lặp lại cái cũ ở trình độ cao hơn).'
      ],
      tip: 'Đề hay bẫy cặp tương đối / tuyệt đối: THỐNG NHẤT = tương đối, tạm thời; ĐẤU TRANH = tuyệt đối, vĩnh viễn.'
    },
    {
      id: 'c2-t8',
      chapter: 'ch2',
      code: 'Mục 2.8',
      title: 'Lý luận nhận thức, thực tiễn và chân lý',
      points: [
        'Con đường biện chứng của nhận thức (Lênin): Từ trực quan sinh động (nhận thức cảm tính) → tư duy trừu tượng (nhận thức lý tính) → thực tiễn.',
        'Nhận thức cảm tính (phản ánh thuộc tính bên ngoài) gồm 3 cấp độ: Cảm giác → Tri giác (tổng hợp cảm giác) → Biểu tượng (tái hiện hình ảnh đối tượng khi không tiếp xúc trực tiếp).',
        'Nhận thức lý tính (phản ánh bản chất, bên trong) gồm 3 hình thức: Khái niệm → Phán đoán (khẳng định hoặc phủ định đặc điểm) → Suy luận.',
        'Thực tiễn là hoạt động vật chất có mục đích mang tính lịch sử – xã hội nhằm cải tạo tự nhiên và xã hội. Thực tiễn là cơ sở, động lực, mục đích của nhận thức, đồng thời là TIÊU CHUẨN DUY NHẤT kiểm tra chân lý.',
        'Chân lý là tri thức phù hợp với hiện thực khách quan (tính khách quan, tính cụ thể). Trong hình học phi-Ơclít/elip, 2 đường thẳng minh họa tính cụ thể của chân lý.',
        'Sai lầm khi tách rời lý luận và thực tiễn: tuyệt đối hóa lý luận → bệnh giáo điều, chủ quan, duy ý chí; tuyệt đối hóa thực tiễn → chủ nghĩa kinh nghiệm, thực dụng.'
      ],
      table: {
        headers: ['Giai đoạn nhận thức', 'Các hình thức / cấp độ', 'Đặc điểm phản ánh'],
        rows: [
          ['Cảm tính (Trực quan sinh động)', 'Cảm giác → Tri giác → Biểu tượng', 'Thuộc tính bề ngoài, trực tiếp (riêng biểu tượng là tái hiện)'],
          ['Lý tính (Tư duy trừu tượng)', 'Khái niệm → Phán đoán → Suy luận', 'Bản chất, quy luật bên trong, gián tiếp']
        ]
      },
      tip: 'Cứ hỏi “tiêu chuẩn kiểm tra chân lý / cơ sở thống nhất nhận thức cảm tính và lý tính” → THỰC TIỄN. Tuyệt đối hóa lý luận = giáo điều; tuyệt đối hóa thực tiễn = kinh nghiệm.'
    },

    // ==================== CHƯƠNG 03 ====================
    {
      id: 'c3-t1',
      chapter: 'ch3',
      code: 'Mục 3.1',
      title: 'Sản xuất vật chất & phương thức sản xuất',
      points: [
        'Điểm xuất phát để nghiên cứu xã hội và lịch sử của Mác – Ăngghen là con người hiện thực và hoạt động SẢN XUẤT VẬT CHẤT (phương thức tồn tại của nhân loại, cơ sở của sự tiến bộ xã hội).',
        'Phương thức sản xuất là cách thức sản xuất ra của cải vật chất ở những giai đoạn lịch sử nhất định — là sự thống nhất giữa hai mặt: Lực lượng sản xuất (nội dung vật chất, quan hệ con người – tự nhiên) và Quan hệ sản xuất (hình thức xã hội).',
        'Theo Mác: “Các thời đại kinh tế khác nhau không phải ở chỗ chúng sản xuất ra cái gì, mà ở chỗ chúng sản xuất như thế nào, với các công cụ, phương tiện gì.” → dùng để phân biệt các nền kinh tế / thời đại (phương thức sản xuất).',
        'Quá trình sản xuất có 3 yếu tố cơ bản: Sức lao động, Tư liệu lao động, Đối tượng lao động (tự nhiên và nhân tạo).',
        'Tư liệu sản xuất = Đối tượng lao động + Tư liệu lao động.'
      ],
      tip: 'Cần nhớ cấu trúc cây: Phương thức SX = LLSX + QHSX. Trong đó LLSX = Người lao động + Tư liệu sản xuất (TLSX = Đối tượng LĐ + Tư liệu LĐ, trong TLLĐ có Công cụ LĐ).'
    },
    {
      id: 'c3-t2',
      chapter: 'ch3',
      code: 'Mục 3.2',
      title: 'Quy luật Lực lượng sản xuất – Quan hệ sản xuất',
      points: [
        'Quy luật cơ bản nhất chi phối sự vận động, phát triển của xã hội là quy luật QHSX phù hợp với trình độ phát triển của LLSX (“quan hệ song trùng” của sản xuất xã hội).',
        'Trong LLSX: NGƯỜI LAO ĐỘNG là yếu tố giữ vai trò quyết định (lực lượng sản xuất hàng đầu — Lênin); CÔNG CỤ LAO ĐỘNG là yếu tố động nhất, cách mạng nhất (“khí quan của bộ óc con người”, thước đo trình độ LLSX); KHOA HỌC – CÔNG NGHỆ ngày nay trở thành LLSX trực tiếp.',
        'Trong QHSX có 3 mặt: sở hữu về TLSX (GIỮ VAI TRÒ QUYẾT ĐỊNH), tổ chức – quản lý, và phân phối sản phẩm (chất xúc tác tác động đến thái độ lao động).',
        'LLSX quyết định QHSX; QHSX tác động trở lại LLSX theo 2 chiều: phù hợp → thúc đẩy, không phù hợp (lạc hậu hoặc vượt trước giả tạo) → kìm hãm.',
        'Ứng dụng ở Việt Nam: muốn phát triển kinh tế trước hết phải phát triển LLSX (đẩy mạnh CNH – HĐH), đồng thời đổi mới QHSX (Đổi mới 1986, tránh tư tưởng nôn nóng duy ý chí thời bao cấp).'
      ],
      table: {
        headers: ['Thành phần', 'Yếu tố quyết định / nổi bật nhất'],
        rows: [
          ['Toàn bộ LLSX', 'Người lao động (vai trò quyết định, hàng đầu)'],
          ['Tư liệu sản xuất (TLSX)', 'Công cụ lao động (động nhất, cách mạng nhất)'],
          ['LLSX thời đại ngày nay', 'Khoa học và công nghệ trở thành LLSX trực tiếp'],
          ['Quan hệ sản xuất (QHSX)', 'Quan hệ sở hữu về tư liệu sản xuất (quyết định)'],
          ['Tác động tới thái độ & tăng trưởng', 'Quan hệ phân phối sản phẩm (chất xúc tác)']
        ]
      },
      tip: 'Rất hay bị hỏi lộn: “Quyết định trong LLSX” = Người lao động. “Động nhất, cách mạng nhất / quyết định trong TLSX” = Công cụ lao động. “Quyết định trong QHSX” = Quan hệ sở hữu TLSX.'
    },
    {
      id: 'c3-t3',
      chapter: 'ch3',
      code: 'Mục 3.3',
      title: 'Cơ sở hạ tầng, kiến trúc thượng tầng & hình thái kinh tế – xã hội',
      points: [
        'Học thuyết hình thái kinh tế – xã hội (HTKTXH) đóng vai trò trọng tâm trong chủ nghĩa duy vật lịch sử. Cấu trúc một HTKTXH gồm 3 yếu tố: Lực lượng sản xuất, Quan hệ sản xuất (tạo thành cơ sở hạ tầng) và Kiến trúc thượng tầng.',
        'Thực chất của mối quan hệ biện chứng giữa Cơ sở hạ tầng (CSHT) và Kiến trúc thượng tầng (KTTT) là quan hệ giữa KINH TẾ và CHÍNH TRỊ.',
        'CSHT quyết định KTTT (đối kháng của KTTT do đối kháng CSHT quy định). Trong KTTT, NHÀ NƯỚC là yếu tố quyền lực giúp giai cấp thống trị kinh tế trở thành thống trị chính trị; ý thức chính trị tác động trực tiếp đến kinh tế, còn triết học và tôn giáo tác động gián tiếp.',
        'Cơ sở hạ tầng kinh tế Việt Nam hiện nay: cơ cấu kinh tế nhiều thành phần trong đó thành phần kinh tế dựa trên quan hệ công hữu về TLSX là nền tảng.',
        'Chủ trương “phát triển kinh tế là trọng tâm, xây dựng Đảng là then chốt” / “kết hợp đổi mới kinh tế với từng bước đổi mới chính trị” vận dụng quy luật CSHT – KTTT.',
        'Sự phát triển của các HTKTXH là quá trình lịch sử – tự nhiên (vừa tuân theo quy luật khách quan vừa chịu sự chi phối của điều kiện lịch sử cụ thể).'
      ],
      tip: 'Nhắc đến “kinh tế – chính trị”, “đổi mới kinh tế – đổi mới chính trị”, “phát triển kinh tế trọng tâm – xây dựng Đảng then chốt”, “Nhà nước” → Quy luật CSHT và KTTT.'
    },
    {
      id: 'c3-t4',
      chapter: 'ch3',
      code: 'Mục 3.4',
      title: 'Tồn tại xã hội và ý thức xã hội',
      points: [
        'Tồn tại xã hội (TTXH) chỉ toàn bộ sinh hoạt vật chất và điều kiện sinh hoạt vật chất của xã hội, gồm 3 yếu tố: Phương thức sản xuất (QUAN TRỌNG, QUYẾT ĐỊNH NHẤT), môi trường tự nhiên, dân số.',
        'Ý thức xã hội (YTXH) chỉ đời sống tinh thần của xã hội, phản ánh TTXH (quan hệ giữa YTXH và ý thức cá nhân là quan hệ giữa cái chung và cái riêng).',
        'Xét theo trình độ phản ánh: Ý thức xã hội thông thường (chưa hệ thống hóa) và Ý thức lý luận (đã hệ thống hóa thành học thuyết, khái niệm, quy luật).',
        'Xét theo cấp độ / tính chất: Tâm lý xã hội (tình cảm, tâm trạng, tập quán, vd: thờ cúng tổ tiên — phản ánh trực tiếp, tự phát) và Hệ tư tưởng (hệ thống quan điểm chính trị, triết học, đạo đức... — phản ánh gián tiếp, tự giác).',
        'Trong xã hội có giai cấp, YTXH mang tính giai cấp; hệ tư tưởng thống trị là hệ tư tưởng của giai cấp thống trị.',
        'Tồn tại xã hội quyết định ý thức xã hội, NHƯNG YTXH có tính độc lập tương đối: thường lạc hậu hơn (do tập quán, thói quen và biến đổi sau TTXH), có thể vượt trước, có tính kế thừa, tác động qua lại giữa các hình thái, và tác động trở lại TTXH thông qua hoạt động thực tiễn.'
      ],
      table: {
        headers: ['Cặp khái niệm', 'Phản ánh trực tiếp / chưa hệ thống', 'Phản ánh gián tiếp / đã hệ thống'],
        rows: [
          ['Theo cấp độ phản ánh', 'Tâm lý xã hội (phong tục, tình cảm, khát vọng)', 'Hệ tư tưởng (chính trị, triết học, tôn giáo...)'],
          ['Theo trình độ phản ánh', 'Ý thức thông thường (tri thức đời thường)', 'Ý thức lý luận (khái niệm, phạm trù, quy luật)']
        ]
      },
      tip: 'Cứ gặp “tình cảm, tâm trạng, phong tục thờ cúng tổ tiên, trực tiếp tự phát” → Tâm lý xã hội. Gặp “hệ thống quan điểm, gián tiếp tự giác” → Hệ tư tưởng.'
    },
    {
      id: 'c3-t5',
      chapter: 'ch3',
      code: 'Mục 3.5',
      title: 'Giai cấp, đấu tranh giai cấp & quan điểm về con người',
      points: [
        'Trong xã hội có giai cấp, mâu thuẫn giữa hai giai cấp đối kháng về lợi ích là biểu hiện về mặt xã hội của mâu thuẫn giữa LLSX và QHSX; quy luật đấu tranh giai cấp giữ vai trò là động lực thúc đẩy sự phát triển xã hội.',
        'Lao động là điều kiện cơ bản đầu tiên của đời sống con người, là yếu tố quyết định biến vượn thành người (giúp não vượn phát triển — Ăngghen) và giúp con người phát triển hoàn thiện.',
        'Trong “Luận cương về Phoiơbắc”, C. Mác khẳng định: “Bản chất con người là tổng hòa những quan hệ xã hội.” (Khác với quan điểm siêu hình coi con người là động vật thuần túy).',
        'Giới tự nhiên được xem là “thân thể vật chất” (vô cơ) của con người — sự biến đổi của tự nhiên luôn ảnh hưởng tới con người.',
        'Ở Việt Nam, lực lượng chủ yếu nhất của sự phát triển đất nước là liên minh công – nông – trí thức; phát huy nhân tố con người gắn liền với giải quyết việc làm và phát triển KTXH. Năng suất lao động giữ vai trò quyết định sự thắng lợi của một trật tự xã hội mới.'
      ],
      tip: 'Hai câu trích dẫn tủ của Mác & Ăngghen: “Lao động sáng tạo ra bản thân con người” = Ăngghen; “Bản chất con người là tổng hòa những quan hệ xã hội” = C. Mác.'
    }
  ]
};
