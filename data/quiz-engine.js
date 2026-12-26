// Smart quiz option builder & 4-layer Vietnamese diagnostic engine
window.QUIZ_ENGINE = (function () {
  // Helper: Unicode-safe word boundary check for Vietnamese terms
  const WB = '(?:^|[\\s,.;:()“”"\'–—-])';
  const WE = '(?=$|[\\s,.;:()“”"\'–—-])';

  // Known concept explanations for accurate "why wrong" & side-by-side comparison
  // Ordered from most specific phrases to shorter terms!
  const CONCEPT_HINTS = [
    { re: /duy tâm chủ quan|béccơly|hium/i, label: 'Chủ nghĩa duy tâm chủ quan', meaning: 'Coi cảm giác, ý thức cá nhân con người là cái có trước và quyết định sự tồn tại của sự vật.' },
    { re: /duy tâm khách quan|platon|ý niệm tuyệt đối/i, label: 'Chủ nghĩa duy tâm khách quan', meaning: 'Coi một lực lượng tinh thần/ý niệm tồn tại khách quan bên ngoài con người có trước vật chất.' },
    { re: /duy vật chất phác|ngũ hành|apayron|talét/i, label: 'Chủ nghĩa duy vật chất phác (cổ đại)', meaning: 'Đồng nhất vật chất với các dạng vật thể cụ thể (nước, lửa, khí, ngũ hành, nguyên tử) dựa trên quan sát trực quan.' },
    { re: /duy vật siêu hình|siêu hình máy móc|cơ học cổ điển|biệt lập, tĩnh tại/i, label: 'Chủ nghĩa duy vật / tư duy siêu hình', meaning: 'Xem xét sự vật như cỗ máy rời rạc, cô lập, tĩnh tại, bất biến và không thấy mối liên hệ chuyển hóa nội tại.' },
    { re: /nhị nguyên/i, label: 'Chủ nghĩa nhị nguyên', meaning: 'Coi vật chất và tinh thần là hai bản nguyên độc lập song song, nhưng thực chất nghiêng về duy tâm.' },
    { re: /thuyết bất khả tri/i, label: 'Thuyết bất khả tri', meaning: 'Phủ nhận khả năng con người có thể nhận thức được bản chất thực sự của thế giới.' },
    { re: /thuyết khả tri/i, label: 'Thuyết khả tri', meaning: 'Khẳng định về nguyên tắc con người có thể hiểu được bản chất của thế giới.' },
    { re: /thần thoại/i, label: 'Thế giới quan thần thoại', meaning: 'Hình thức TGQ sơ khai thời nguyên thủy, giải thích tự nhiên bằng trí tưởng tượng và thần linh.' },
    { re: /tôn giáo|niềm tin/i, label: 'Thế giới quan tôn giáo', meaning: 'Dựa chủ yếu vào niềm tin vào đấng siêu nhiên; thống trị ở Tây Âu thời trung cổ.' },
    { re: /kinh tế chính trị/i, label: 'Kinh tế chính trị Mác – Lênin', meaning: 'Nghiên cứu các quy luật kinh tế của phương thức sản xuất TBCN và sự ra đời tất yếu của PTSX CSCN.' },
    { re: /chủ nghĩa xã hội khoa học|cnxhkh|cm xhcn/i, label: 'Chủ nghĩa xã hội khoa học', meaning: 'Nghiên cứu quy luật chính trị – xã hội của cuộc cách mạng XHCN và sứ mệnh giải phóng giai cấp công nhân.' },
    { re: /quảng tính/i, label: 'Quảng tính (không gian)', meaning: 'Thuộc tính của KHÔNG GIAN (chiều kích, vị trí, trật tự phân bố).' },
    { re: /trường tính/i, label: 'Trường tính (thời gian)', meaning: 'Thuộc tính của THỜI GIAN (nhanh chậm, độ dài, trước sau).' },
    { re: /vận động cơ học/i, label: 'Vận động cơ học', meaning: 'Hình thức thấp nhất: chỉ là sự thay đổi vị trí của vật thể trong không gian.' },
    { re: /vận động vật lý|vận động lý học/i, label: 'Vận động vật lý', meaning: 'Vận động phân tử, hạt cơ bản, nhiệt (như đun nước sôi, giãn nở thanh sắt), điện, từ.' },
    { re: /vận động hóa học/i, label: 'Vận động hóa học', meaning: 'Quá trình hóa hợp và phân giải các chất vô cơ, hữu cơ (như phân hủy xác động thực vật).' },
    { re: /vận động sinh học/i, label: 'Vận động sinh học', meaning: 'Trao đổi chất và biến đổi trong cơ thể sống với môi trường.' },
    { re: /cảm tính|cảm giác.*tri giác.*biểu tượng/i, label: 'Nhận thức cảm tính', meaning: 'Phản ánh thuộc tính bên ngoài, trực tiếp qua giác quan (cảm giác, tri giác, biểu tượng).' },
    { re: /lý tính|khái niệm.*phán đoán.*suy luận/i, label: 'Nhận thức lý tính', meaning: 'Phản ánh bản chất, quy luật bên trong một cách gián tiếp (khái niệm, phán đoán, suy luận).' },
    { re: new RegExp(WB + 'cảm giác' + WE, 'i'), label: 'Cảm giác', meaning: 'Cấp độ thấp nhất của nhận thức cảm tính, phản ánh từng thuộc tính riêng lẻ.' },
    { re: new RegExp(WB + 'tri giác' + WE, 'i'), label: 'Tri giác', meaning: 'Liên kết, tổng hợp các cảm giác khi đang tiếp xúc trực tiếp với đối tượng.' },
    { re: new RegExp(WB + 'biểu tượng' + WE, 'i'), label: 'Biểu tượng', meaning: 'Cấp độ cao nhất của nhận thức cảm tính: tái hiện hình ảnh sự vật khi KHÔNG tiếp xúc trực tiếp.' },
    { re: /bệnh giáo điều|giáo điều/i, label: 'Bệnh giáo điều', meaning: 'Sai lầm khi tuyệt đối hóa lý luận sách vở mà coi nhẹ thực tiễn.' },
    { re: /kinh nghiệm|thực dụng/i, label: 'Chủ nghĩa kinh nghiệm', meaning: 'Sai lầm khi tuyệt đối hóa kinh nghiệm thực tế mà coi nhẹ lý luận khoa học.' },
    { re: /dĩ hòa vi quý/i, label: 'Nguyên tắc “dĩ hòa vi quý”', meaning: 'Thái độ né tránh, điều hòa mâu thuẫn — đi ngược lại phương pháp luận của quy luật mâu thuẫn.' },
    { re: /điểm nút/i, label: 'Điểm nút', meaning: 'Mốc giới hạn mà tại đó tích lũy về lượng đã đủ để chuyển hóa căn bản về chất.' },
    { re: /bước nhảy/i, label: 'Bước nhảy', meaning: 'Quá trình thay đổi căn bản về chất của sự vật diễn ra tại điểm nút.' },
    { re: /quy luật mâu thuẫn/i, label: 'Quy luật mâu thuẫn', meaning: 'Hạt nhân của PBCDV, vạch ra NGUỒN GỐC và ĐỘNG LỰC của sự vận động, phát triển.' },
    { re: /quy luật lượng\s*[–-]\s*chất/i, label: 'Quy luật lượng – chất', meaning: 'Vạch ra CÁCH THỨC của sự vận động và phát triển.' },
    { re: /phủ định của phủ định|xoáy ốc/i, label: 'Quy luật phủ định của phủ định', meaning: 'Vạch ra KHUYNH HƯỚNG phát triển theo đường xoáy ốc có kế thừa.' },
    { re: /gồm tâm lý xã hội và hệ tư tưởng|mặt tinh thần của đời sống xã hội/i, label: 'Ý thức xã hội', meaning: 'Chỉ toàn bộ đời sống tinh thần của xã hội, phản ánh tồn tại xã hội (gồm tâm lý xã hội và hệ tư tưởng).' },
    { re: /toàn bộ sinh hoạt vật chất/i, label: 'Tồn tại xã hội', meaning: 'Chỉ toàn bộ sinh hoạt vật chất và điều kiện sinh hoạt vật chất của xã hội (PTSX, tự nhiên, dân số).' },
    { re: /bộ óc/i, label: 'Nguồn gốc tự nhiên của ý thức', meaning: 'Bộ óc con người + sự phản ánh thế giới khách quan là nguồn gốc TỰ NHIÊN.' },
    { re: /lao động và ngôn ngữ/i, label: 'Nguồn gốc xã hội của ý thức', meaning: 'Lao động và ngôn ngữ là nguồn gốc XÃ HỘI trực tiếp tạo ra ý thức.' },
    { re: /người lao động/i, label: 'Người lao động', meaning: 'Yếu tố giữ vai trò QUYẾT ĐỊNH trong lực lượng sản xuất (LLSX hàng đầu).' },
    { re: /công cụ lao động/i, label: 'Công cụ lao động', meaning: 'Yếu tố ĐỘNG NHẤT, cách mạng nhất và giữ vai trò quyết định trong tư liệu sản xuất.' },
    { re: /đối tượng lao động/i, label: 'Đối tượng lao động', meaning: 'Cái con người tác động vào (tự nhiên hoặc nhân tạo); không phải yếu tố động nhất.' },
    { re: /quan hệ sở hữu/i, label: 'Quan hệ sở hữu về TLSX', meaning: 'Yếu tố giữ vai trò QUYẾT ĐỊNH trong quan hệ sản xuất (QHSX).' },
    { re: /quan hệ phân phối/i, label: 'Quan hệ phân phối sản phẩm', meaning: 'Chất xúc tác tác động trực tiếp đến thái độ lao động và tăng trưởng kinh tế.' },
    { re: /tâm lý xã hội|tâm lý xh/i, label: 'Tâm lý xã hội', meaning: 'Tình cảm, tâm trạng, phong tục phản ánh trực tiếp và tự phát tồn tại xã hội.' },
    { re: /hệ tư tưởng/i, label: 'Hệ tư tưởng', meaning: 'Hệ thống quan điểm lý luận phản ánh gián tiếp và tự giác tồn tại xã hội.' },
    { re: /ý thức thông thường/i, label: 'Ý thức xã hội thông thường', meaning: 'Tri thức kinh nghiệm đời thường chưa được hệ thống hóa thành học thuyết.' },
    { re: /ý thức lý luận/i, label: 'Ý thức lý luận', meaning: 'Quan điểm đã được hệ thống hóa thành khái niệm, phạm trù, quy luật.' },
    { re: /cơ sở hạ tầng|csht/i, label: 'Cơ sở hạ tầng', meaning: 'Toàn bộ những quan hệ sản xuất hợp thành cơ cấu kinh tế của xã hội.' },
    { re: /kiến trúc thượng tầng|kttt/i, label: 'Kiến trúc thượng tầng', meaning: 'Hệ thống quan điểm chính trị, pháp quyền, triết học… và các thiết chế tương ứng (Nhà nước).' },
    { re: new RegExp(WB + 'cơ học' + WE, 'i'), label: 'Vận động cơ học', meaning: 'Hình thức thấp nhất: chỉ là sự thay đổi vị trí của vật thể trong không gian.' },
    { re: new RegExp(WB + '(?:vật lý|lý học)' + WE, 'i'), label: 'Vận động vật lý', meaning: 'Vận động phân tử, hạt cơ bản, nhiệt, điện, từ.' },
    { re: new RegExp(WB + 'hóa học' + WE, 'i'), label: 'Vận động hóa học', meaning: 'Quá trình hóa hợp và phân giải các chất vô cơ, hữu cơ.' },
    { re: new RegExp(WB + 'sinh học' + WE, 'i'), label: 'Vận động sinh học', meaning: 'Trao đổi chất và biến đổi trong cơ thể sống với môi trường.' },
    { re: /^(?:độ|giới hạn độ|độ của sự vật)$/i, label: 'Độ (trong QL lượng – chất)', meaning: 'Khoảng giới hạn mà sự thay đổi về lượng chưa làm thay đổi căn bản về chất.' },
    { re: /^(?:chất|chất của sự vật|tính quy định về chất)$/i, label: 'Chất của sự vật', meaning: 'Tính quy định nói lên sự vật là nó chứ không phải cái khác (tương đối ổn định).' },
    { re: /^(?:lượng|lượng của sự vật|tính quy định về lượng)$/i, label: 'Lượng của sự vật', meaning: 'Chỉ số lượng, quy mô, trình độ, tốc độ vận động phát triển.' },
    { re: /c\.?\s*mác|các mác/i, label: 'C. Mác', meaning: 'Tác giả bộ “Tư bản”, học thuyết giá trị thặng dư và câu “Bản chất con người là tổng hòa các quan hệ xã hội”.' },
    { re: /ăngghen/i, label: 'Ph. Ăngghen', meaning: 'Tác giả định nghĩa vận động (5 hình thức), định nghĩa phép biện chứng và “Lao động sáng tạo ra bản thân con người”.' },
    { re: /lênin/i, label: 'V.I. Lênin', meaning: 'Người bảo vệ & phát triển CN Mác đầu TK XX, tác giả định nghĩa kinh điển về vật chất và con đường biện chứng nhận thức.' },
    { re: /hêghen/i, label: 'G.W.F. Hêghen', meaning: 'Triết học cổ điển Đức (duy tâm khách quan); Mác kế thừa phép biện chứng và khắc phục thế giới quan duy tâm của ông.' }
  ];

  // Specific comparison rules between frequently confused pairs
  const PAIR_RULES = [
    { a: /nguồn gốc tự nhiên|bộ óc/i, b: /nguồn gốc xã hội|lao động và ngôn ngữ/i, rule: 'Nguồn gốc tự nhiên = bộ óc + thế giới khách quan; Nguồn gốc xã hội = lao động + ngôn ngữ.' },
    { a: /người lao động/i, b: /công cụ lao động/i, rule: 'Trong LLSX: Người lao động giữ vai trò QUYẾT ĐỊNH; Công cụ lao động là yếu tố ĐỘNG NHẤT, cách mạng nhất (và quyết định trong TLSX).' },
    { a: /sở hữu/i, b: /phân phối/i, rule: 'Trong QHSX: Sở hữu TLSX giữ vai trò QUYẾT ĐỊNH; Phân phối sản phẩm là CHẤT XÚC TÁC tác động thái độ lao động.' },
    { a: /duy tâm chủ quan/i, b: /duy tâm khách quan/i, rule: 'Chủ quan = cảm giác/ý thức cá nhân (Béccơly, Hium); Khách quan = ý niệm tuyệt đối/tinh thần siêu nhiên (Platon, Hêghen).' },
    { a: /quảng tính|không gian/i, b: /trường tính|thời gian/i, rule: 'Không gian = quảng tính (kích thước, vị trí); Thời gian = trường tính (nhanh chậm, độ dài, trước sau).' },
    { a: /vật lý|lý học/i, b: /hóa học/i, rule: 'Vật lý = nhiệt, điện, từ, chuyển thể (đun nước sôi, thanh sắt giãn nở); Hóa học = hóa hợp, phân giải chất (phân hủy xác).' },
    { a: /giáo điều/i, b: /kinh nghiệm/i, rule: 'Tuyệt đối hóa lý luận → Bệnh giáo điều; Tuyệt đối hóa thực tiễn → Chủ nghĩa kinh nghiệm.' },
    { a: /tâm lý xã hội|tâm lý xh/i, b: /hệ tư tưởng/i, rule: 'Tâm lý xã hội = trực tiếp, tự phát, tình cảm/phong tục; Hệ tư tưởng = gián tiếp, tự giác, hệ thống lý luận.' },
    { a: /ý thức thông thường/i, b: /ý thức lý luận/i, rule: 'Thông thường = chưa hệ thống hóa (đời thường); Lý luận = đã hệ thống hóa thành học thuyết, quy luật.' },
    { a: /cảm tính|cảm giác|tri giác|biểu tượng/i, b: /lý tính|khái niệm|phán đoán|suy luận/i, rule: 'Cảm tính = cảm giác, tri giác, biểu tượng (bề ngoài); Lý tính = khái niệm, phán đoán, suy luận (bản chất).' },
    { a: /(?:^|[\s,.;:()“”"–—-])độ(?=$|[\s,.;:()“”"–—-])/i, b: /điểm nút|bước nhảy/i, rule: 'Độ = khoảng giới hạn chất chưa đổi; Điểm nút = mốc giới hạn; Bước nhảy = lúc chất chuyển hóa.' },
    { a: /thống nhất|tương đối/i, b: /đấu tranh|tuyệt đối/i, rule: 'Thống nhất các mặt đối lập = TƯƠNG ĐỐI, tạm thời (đứng im); Đấu tranh = TUYỆT ĐỐI, vĩnh viễn (phát triển).' },
    { a: /chính trị/i, b: /triết học|tôn giáo/i, rule: 'Ý thức chính trị tác động TRỰC TIẾP đến kinh tế; Triết học, tôn giáo, nghệ thuật tác động GIÁN TIẾP.' },
    { a: /phương thức sản xuất/i, b: /lực lượng sản xuất|quan hệ sản xuất/i, rule: 'Phương thức SX = LLSX (nội dung vật chất, người – tự nhiên) + QHSX (hình thức xã hội, người – người).' },
    { a: /cơ sở hạ tầng|csht/i, b: /kiến trúc thượng tầng|kttt/i, rule: 'CSHT = cơ cấu kinh tế (các QHSX); KTTT = chính trị, pháp quyền, triết học, Nhà nước.' },
    { a: /lượng\s*[–-]\s*chất/i, b: /mâu thuẫn/i, rule: 'Lượng – Chất vạch ra CÁCH THỨC; Mâu thuẫn vạch ra NGUỒN GỐC, ĐỘNG LỰC (hạt nhân).' }
  ];

  function normalizeText(s) {
    return (s || '')
      .toLowerCase()
      .replace(/[“”"'.,;:!?()–—-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function isNegativeQuestion(qText) {
    return /không phải|không đúng|không thuộc|không thể hiện|sai\b|không có|không là/i.test(qText);
  }

  function findHint(text) {
    for (const h of CONCEPT_HINTS) {
      if (h.re.test(text)) return h;
    }
    return null;
  }

  function findPairRule(wrongText, rightText) {
    for (const p of PAIR_RULES) {
      if ((p.a.test(wrongText) && p.b.test(rightText)) || (p.b.test(wrongText) && p.a.test(rightText))) {
        return p.rule;
      }
    }
    return null;
  }

  // Get topic & chapter info
  function getTopicMap() {
    const map = {};
    for (const t of window.TRIET_TOPICS.topics) map[t.id] = t;
    return map;
  }

  function getChapterMap() {
    const map = {};
    for (const c of window.TRIET_TOPICS.chapters) map[c.id] = c;
    return map;
  }

  // Build 4 smart options for a question
  function buildOptions(question, allQuestions, opts = {}) {
    const preferStandard = opts.preferStandard !== false;
    const correctText = preferStandard ? question.a : (question.pdfA && !question.pdfA.startsWith('(') ? question.pdfA : question.a);
    const correctNorm = normalizeText(correctText);

    const options = [{ text: correctText, isCorrect: true, sourceQ: null }];
    const usedNorms = new Set([correctNorm]);

    // 1. Add hand-crafted distractors first (best quality!)
    if (Array.isArray(question.d)) {
      for (const distText of question.d) {
        if (options.length >= 4) break;
        const norm = normalizeText(distText);
        if (!norm || usedNorms.has(norm)) continue;
        // Also try linking to an actual question whose answer matches this distractor (for richer citation!)
        const linked = allQuestions.find(x => x.id !== question.id && x.t === question.t && normalizeText(x.a) === norm)
          || allQuestions.find(x => x.id !== question.id && normalizeText(x.a) === norm);
        options.push({ text: distText, isCorrect: false, sourceQ: linked ? linked.id : null });
        usedNorms.add(norm);
      }
    }

    // 2. Fill remaining distractors from same topic (similar length), then same chapter
    if (options.length < 4) {
      const targetLen = correctText.length;
      const sameTopic = allQuestions.filter(x => x.id !== question.id && x.t === question.t);
      const sameChapter = allQuestions.filter(x => x.id !== question.id && x.t !== question.t && x.t.slice(0, 2) === question.t.slice(0, 2));

      const pickFrom = (pool) => {
        const sorted = shuffle(pool).sort((a, b) => {
          const da = Math.abs(a.a.length - targetLen);
          const db = Math.abs(b.a.length - targetLen);
          return da - db;
        });
        for (const cand of sorted) {
          if (options.length >= 4) break;
          const norm = normalizeText(cand.a);
          if (!norm || usedNorms.has(norm)) continue;
          // Avoid obvious duplicates/prefixes
          if (norm.length > 10 && (correctNorm.includes(norm) || norm.includes(correctNorm))) continue;
          options.push({ text: cand.a, isCorrect: false, sourceQ: cand.id });
          usedNorms.add(norm);
        }
      };

      pickFrom(sameTopic);
      if (options.length < 4) pickFrom(sameChapter);
    }

    // 3. Fallback if somehow still < 4
    if (options.length < 4) {
      const fallback = ['Chỉ là yếu tố ngẫu nhiên, chủ quan', 'Hoàn toàn không có mối liên hệ', 'Do lực lượng siêu nhiên quyết định'];
      for (const f of fallback) {
        if (options.length >= 4) break;
        const norm = normalizeText(f);
        if (!usedNorms.has(norm)) {
          options.push({ text: f, isCorrect: false, sourceQ: null });
          usedNorms.add(norm);
        }
      }
    }

    return opts.shuffleOptions !== false ? shuffle(options) : options;
  }

  // Generate full 4-layer diagnostic analysis for an answered question
  function analyzeAnswer(question, options, selectedIndex, allQuestions) {
    const topicMap = getTopicMap();
    const chapterMap = getChapterMap();
    const topic = topicMap[question.t];
    const chapter = chapterMap[topic.chapter];
    const correctOpt = options.find(o => o.isCorrect);
    const chosenOpt = selectedIndex >= 0 ? options[selectedIndex] : null;
    const isCorrect = !!(chosenOpt && chosenOpt.isCorrect);

    const neg = isNegativeQuestion(question.q);
    const rightHint = findHint(correctOpt.text);
    const wrongHint = chosenOpt && !isCorrect ? findHint(chosenOpt.text) : null;
    const wrongSourceQ = chosenOpt && chosenOpt.sourceQ ? allQuestions.find(q => q.id === chosenOpt.sourceQ) : null;

    // Layer 1: Why I got it wrong
    let whyWrong = '';
    if (!chosenOpt) {
      whyWrong = `Bạn chưa chọn đáp án cho câu này. Kiến thức cốt lõi cần nhớ: ${question.why}`;
    } else if (isCorrect) {
      whyWrong = question.why;
    } else {
      if (neg && question.note && /nhầm đề|nhầm đáp án|câu lỗi/i.test(question.note)) {
        whyWrong = `Câu này trong đề gốc PDF bị in nhầm đề hoặc đáp án! ${question.why}`;
      } else if (neg) {
        whyWrong = `Đây là câu hỏi phủ định (“KHÔNG phải / SAI”). Bạn chọn “${chosenOpt.text}” — thực chất đây lại là một nhận định/nội dung ĐÚNG (hoặc không phải phương án sai mà đề yêu cầu tìm ra). Hãy gạch chân từ phủ định trong đề trước khi chọn!`;
      } else if (wrongSourceQ && wrongSourceQ.t === question.t) {
        whyWrong = `Bạn đang nhầm lẫn giữa hai khái niệm nằm ngay cạnh nhau trong ${topic.code}! Đáp án bạn chọn thực chất là câu trả lời cho Câu ${wrongSourceQ.id} (“${wrongSourceQ.tag}”), không phải nội dung mà Câu ${question.id} (“${question.tag}”) đang hỏi.`;
      } else if (wrongHint && rightHint && wrongHint.label !== rightHint.label) {
        whyWrong = `Bạn bị nhầm giữa “${wrongHint.label}” và “${rightHint.label}”. Câu hỏi đang kiểm tra về “${question.tag}” nên phải gắn với “${rightHint.label}” chứ không phải “${wrongHint.label}”.`;
      } else {
        whyWrong = `Đáp án bạn chọn chưa bám sát từ khóa trọng tâm “${question.tag}” trong câu hỏi. ${question.why}`;
      }
    }

    // Layer 2: Side-by-side comparison
    const wrongMeaning = chosenOpt && !isCorrect
      ? (wrongSourceQ
          ? `Đáp án này thực chất trả lời cho <strong>Câu ${wrongSourceQ.id}</strong> (${wrongSourceQ.tag}): ${wrongSourceQ.why}`
          : (wrongHint
              ? `<strong>${wrongHint.label}:</strong> ${wrongHint.meaning}`
              : (neg
                  ? 'Là nội dung đúng/không khớp điều kiện loại trừ của câu hỏi phủ định này.'
                  : 'Không khớp với từ khóa và bản chất mà câu hỏi đang kiểm tra.')))
      : '';

    const rightMeaning = rightHint
      ? `<strong>${rightHint.label}:</strong> ${question.why}`
      : question.why;

    const pairRule = chosenOpt && !isCorrect ? findPairRule(chosenOpt.text, correctOpt.text) : null;
    const rule = pairRule || topic.tip || 'Hãy đối chiếu từ khóa chính trong câu hỏi với bảng so sánh của chuyên đề.';

    // Layer 3: Related study content
    const relatedQs = allQuestions
      .filter(x => x.t === question.t && x.id !== question.id)
      .slice(0, 5)
      .map(x => ({ id: x.id, tag: x.tag }));

    const snippet = topic.points && topic.points.length
      ? topic.points[0] + (topic.points[1] ? ' ' + topic.points[1] : '')
      : '';

    return {
      isCorrect,
      isUnanswered: !chosenOpt,
      whyWrong,
      comparison: {
        wrongText: chosenOpt ? chosenOpt.text : '(Bỏ trống)',
        wrongMeaning,
        wrongSourceId: wrongSourceQ ? wrongSourceQ.id : null,
        rightText: correctOpt.text,
        rightMeaning,
        rule
      },
      related: {
        topicId: topic.id,
        topicCode: topic.code,
        topicTitle: topic.title,
        snippet,
        tip: topic.tip,
        relatedQs
      },
      location: {
        chapterId: chapter.id,
        chapterShort: chapter.shortTitle,
        topicId: topic.id,
        topicCode: topic.code,
        topicTitle: topic.title,
        questionId: question.id
      }
    };
  }

  return {
    shuffle,
    buildOptions,
    analyzeAnswer
  };
})();
