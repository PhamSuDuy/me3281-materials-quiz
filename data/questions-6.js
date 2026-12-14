window.QUESTIONS = (window.QUESTIONS || []).concat([
  // Chủ đề 7: Kim loại màu (phần 2: 431–449, 451–460, 462–463; bỏ 450, 461, 464–501)
  {
    id: 431,
    topic: "Kim loại màu",
    q: "Theo giản đồ pha Al–Cu (giới hạn hòa tan tối đa 5,65%Cu ở 548°C, ở nhiệt độ thường < 0,5%Cu, điểm cùng tinh 33%Cu), thành phần nào là không thể cải thiện cơ tính bằng nhiệt luyện?",
    options: ["< 0,5%Cu", "< 5,7%Cu", "> 33%Cu", "5,7–52%Cu"],
    answer: 0,
    explain: "Hợp kim có < 0,5%Cu luôn nằm trong vùng dung dịch rắn 1 pha α ở cả nhiệt độ cao lẫn nhiệt độ phòng nên không tạo được dung dịch rắn quá bão hòa để hóa già."
  },
  {
    id: 432,
    topic: "Kim loại màu",
    q: "Theo giản đồ pha Al–Cu (giới hạn hòa tan tối đa 5,65%Cu ở 548°C, điểm cùng tinh 33%Cu), những thành phần nào thuộc hợp kim nhôm đúc?",
    options: ["< 0,5%Cu", "< 5,7%Cu", "> 33%Cu", "5,7–52%Cu"],
    answer: 3,
    explain: "Thành phần vượt quá 5,65%Cu (tới vùng chứa cùng tinh α + CuAl₂ trước hoặc quanh 33%Cu) tạo tổ chức cùng tinh giúp tính đúc tốt, thuộc nhóm hợp kim nhôm đúc."
  },
  {
    id: 433,
    topic: "Kim loại màu",
    q: "Theo giản đồ pha Al–Cu (giới hạn hòa tan tối đa 5,65%Cu ở 548°C, điểm cùng tinh 33%Cu), những thành phần nào thuộc hợp kim nhôm biến dạng?",
    options: ["< 0,5%Cu", "< 5,7%Cu", "> 33%Cu", "5,7–52%Cu"],
    answer: 1,
    explain: "Hợp kim chứa < 5,65%Cu có thể nung lên vùng đơn pha α đồng nhất (dẻo, không có cùng tinh giòn) nên thuộc nhóm hợp kim nhôm biến dạng."
  },
  {
    id: 434,
    topic: "Kim loại màu",
    q: "Quá trình hóa già trong hợp kim Al–Cu xảy ra theo trình tự: α* → GP1 → GP2 → θ' → θ (CuAl₂). Cấu trúc tăng độ bền là:",
    options: ["GP1 và GP2", "GP1, GP2 và θ'", "θ' và θ", "θ"],
    answer: 1,
    explain: "Các cấu trúc tiền kết tủa còn liên kết liền mạng hoặc bán liền mạng với nền α (GP1, GP2 và θ') gây biến dạng mạng mạnh nên hóa bền tốt nhất; khi chuyển sang θ không liền mạng thì độ bền giảm (quá già)."
  },
  {
    id: 435,
    topic: "Kim loại màu",
    q: "Hợp kim nhôm đúc Silumin (hệ Al–Si) thường chứa từ 5 đến 20% Si. Vì sao người ta chọn thành phần này?",
    options: [
      "Vì có khoảng nhiệt độ đúc phù hợp",
      "Vì tạo ra các pha liên kim loại, tăng độ bền vật đúc",
      "Vì nó chứa điểm cùng tinh có nhiệt độ nóng chảy thấp nhất",
      "Vì tạo ra các pha có tác dụng làm giảm độ co vật đúc"
    ],
    answer: 2,
    explain: "Hệ Al–Si có điểm cùng tinh tại ~12,6%Si nóng chảy ở nhiệt độ thấp (577°C) và khoảng đông đặc hẹp, giúp độ chảy loãng cực cao và đúc rất dễ."
  },
  {
    id: 436,
    topic: "Kim loại màu",
    q: "Khối lượng riêng (g/cm³) của nhôm nguyên chất là:",
    options: ["2,5", "2,7", "2,9", "3,2"],
    answer: 1,
    explain: "Nhôm nguyên chất là kim loại nhẹ có khối lượng riêng 2,7 g/cm³ (nặng bằng khoảng 1/3 thép)."
  },
  {
    id: 437,
    topic: "Kim loại màu",
    q: "Những tính chất gì đáng lưu ý nhất đối với hợp kim Al–Mg với lượng chứa Mg dưới 6%?",
    options: [
      "Độ dẻo cao, chống ăn mòn khí quyển tốt, tính hàn tốt",
      "Độ bền cao, tính hàn tốt",
      "Độ bền cao, chống ăn mòn khí quyển tốt",
      "Độ bền cao, độ dẻo cao"
    ],
    answer: 0,
    explain: "Hợp kim Al–Mg (< 6%Mg, nhóm 5xxx) không hóa bền nhiệt luyện nhưng rất dẻo, hàn rất tốt và chống ăn mòn khí quyển, nước biển vượt trội."
  },
  {
    id: 438,
    topic: "Kim loại màu",
    q: "Đuya-ra là tên gọi hợp kim nhôm hệ:",
    options: ["Al–Mg", "Al–Cu", "Al–Cu–Mg", "Al–Zn–Mg"],
    answer: 2,
    explain: "Đuya-ra (Duralumin) là hợp kim nhôm biến dạng hóa bền nhiệt luyện kinh điển thuộc hệ 3 nguyên tố chính Al–Cu–Mg (kèm Mn)."
  },
  {
    id: 439,
    topic: "Kim loại màu",
    q: "Khi hóa già hợp kim đuya-ra, các cấu trúc có tác dụng hóa bền đáng kể nhất là:",
    options: [
      "Vùng GP",
      "Pha θ'",
      "Vùng GP, pha θ', và pha S'",
      "Pha θ' và pha S"
    ],
    answer: 2,
    explain: "Vì đuya-ra thuộc hệ Al–Cu–Mg nên ngoài vùng GP và pha trung gian θ' (của CuAl₂) còn tiết ra pha trung gian S' (của Al₂CuMg) cùng tham gia hóa bền mạnh."
  },
  {
    id: 440,
    topic: "Kim loại màu",
    q: "Nhược điểm đáng lưu ý nhất của hệ hợp kim Al–Cu và Al–Cu–Mg là:",
    options: [
      "Kém dẻo",
      "Chống ăn mòn kém và khó hàn",
      "Ăn mòn dạng lỗ",
      "Dễ nứt khi biến dạng"
    ],
    answer: 1,
    explain: "Sự có mặt của pha CuAl₂ làm tăng chênh lệch điện thế điện hóa nên đuya-ra chống ăn mòn kém (thường phải mạ/bọc lớp nhôm sạch) và rất khó hàn nóng chảy."
  },
  {
    id: 441,
    topic: "Kim loại màu",
    q: "Ưu điểm nổi bật nhất của hệ Al–Mg–Si so với các hệ hợp kim 3 cấu tử khác là:",
    options: [
      "Tính hàn và gia công nóng tốt",
      "Tính đúc tốt",
      "Dễ biến dạng dẻo",
      "Dễ nhiệt luyện"
    ],
    answer: 0,
    explain: "Hệ Al–Mg–Si (nhóm 6xxx, hợp kim rèn/ép đùn như 6061, AV) có tính dẻo nóng rất cao (dễ rèn dập, ép đùn thanh hình), tính hàn tốt và chống ăn mòn khá."
  },
  {
    id: 442,
    topic: "Kim loại màu",
    q: "Theo giản đồ pha Al–Cu (đường solvus ở 4%Cu khoảng 500°C, nhiệt độ cùng tinh 548°C), hãy chọn nhiệt độ tôi cho hợp kim chứa 4%Cu:",
    options: ["660°C", "600°C", "550°C", "400°C"],
    answer: 2,
    explain: "Nhiệt độ tôi hợp kim Al–4%Cu phải nằm trên đường solvus (~500°C) để hòa tan hết CuAl₂ vào pha α và không quá nhiệt chảy lỏng (gần 548°C); trong các giá trị cho sẵn, 550°C là phù hợp nhất (600°C bị chảy lỏng, 400°C chưa tan hết)."
  },
  {
    id: 443,
    topic: "Kim loại màu",
    q: "Theo giản đồ pha Al–Cu (giới hạn hòa tan Cu trong Al ở nhiệt độ thường khoảng 0,5%Cu), hãy chọn phương pháp hóa bền có hiệu quả cho hợp kim chứa 0,5%Cu:",
    options: ["Tôi", "Tôi + hóa già", "Biến dạng dẻo", "Thường hóa"],
    answer: 2,
    explain: "Với 0,5%Cu hợp kim hầu như không tạo dung dịch rắn quá bão hòa đáng kể để tôi + hóa già hiệu quả, nên chỉ hóa bền được bằng biến dạng dẻo nguội."
  },
  {
    id: 444,
    topic: "Kim loại màu",
    q: "Để tăng bền cho hợp kim AlMg2 người ta sử dụng công nghệ sau:",
    options: ["Tôi", "Tôi + hóa già", "Biến dạng dẻo", "Xử lý bề mặt"],
    answer: 2,
    explain: "Hàm lượng 2%Mg hòa tan hoàn toàn trong Al ở nhiệt độ phòng (hệ Al–Mg không hóa bền nhiệt luyện ở nồng độ thấp), nên tăng bền chủ yếu bằng biến dạng dẻo nguội."
  },
  {
    id: 445,
    topic: "Kim loại màu",
    q: "Chi tiết bằng hợp kim AlCu4Mg1 sau khi tôi và giữ lâu ở nhiệt độ trong phòng thì cơ tính thay đổi như thế nào?",
    options: [
      "Không đổi",
      "Độ bền tăng, độ dẻo giảm một ít",
      "Độ bền tăng, độ dẻo tăng đáng kể",
      "Độ bền giảm, độ dẻo tăng"
    ],
    answer: 1,
    explain: "AlCu4Mg1 (đuya-ra) có khả năng hóa già tự nhiên ở nhiệt độ phòng (sau 4–5 ngày tạo vùng GP): độ bền và độ cứng tăng mạnh trong khi độ dẻo giảm nhẹ."
  },
  {
    id: 446,
    topic: "Kim loại màu",
    q: "Trong các hợp kim đu-ra dưới đây, hợp kim nào có độ bền cao nhất?",
    options: [
      "AlCu4Mg",
      "AlCu4MgMn",
      "AlCu4Mg2Mn",
      "AlCu3Mg2"
    ],
    answer: 2,
    explain: "AlCu4Mg2Mn (tương đương mác D16/2024) có hàm lượng Mg (2%) và Cu (4%) cao nhất trong các mác đuya-ra trên nên đạt độ bền cao nhất sau tôi + hóa già."
  },
  {
    id: 447,
    topic: "Kim loại màu",
    q: "Nêu các ứng dụng chủ yếu của đồng đỏ (đồng nguyên chất):",
    options: [
      "Trang trí nội thất",
      "Các chi tiết dẫn điện và dẫn nhiệt",
      "Catút đạn",
      "Lò xo các loại"
    ],
    answer: 1,
    explain: "Đồng đỏ có độ dẫn điện và dẫn nhiệt cực cao (chỉ đứng sau bạc) nên ứng dụng chủ yếu làm dây dẫn điện, cuộn dây máy điện và bộ trao đổi nhiệt."
  },
  {
    id: 448,
    topic: "Kim loại màu",
    q: "Trong các mác latông LCuZn15, LCuZn20, LCuZn30, LCuZn40 mác nào thuộc loại latông 2 pha?",
    options: ["LCuZn15", "LCuZn20", "LCuZn30", "LCuZn40"],
    answer: 3,
    explain: "Giới hạn hòa tan Zn trong Cu tạo dung dịch rắn 1 pha α tối đa khoảng 35–39%; với 40%Zn (LCuZn40) tổ chức gồm 2 pha α + β."
  },
  {
    id: 449,
    topic: "Kim loại màu",
    q: "Những tính chất gì là đặc trưng nhất đối với đồng đỏ (đồng nguyên chất)?",
    options: [
      "Có độ bền cao, tính công nghệ tốt",
      "Có độ bền cao, chống ăn mòn tốt",
      "Rất dễ biến dạng, dẫn điện và dẫn nhiệt rất tốt",
      "Dễ hàn và dễ tạo hình"
    ],
    answer: 2,
    explain: "Đồng nguyên chất có mạng FCC rất dẻo (dễ kéo sợi, dát mỏng), dẫn điện và dẫn nhiệt rất tốt."
  },
  {
    id: 451,
    topic: "Kim loại màu",
    q: "Tên gọi chung của các hợp kim hệ Cu–Zn là gì?",
    options: ["Brông", "Latông", "Đồng đỏ", "Đồng bạch"],
    answer: 1,
    explain: "Hợp kim đồng có nguyên tố hợp kim chính là kẽm (Cu–Zn) được gọi là latông (đồng thau)."
  },
  {
    id: 452,
    topic: "Kim loại màu",
    q: "Tên gọi chung của các hợp kim của đồng với các nguyên tố khác (trừ hệ Cu–Zn) là gì?",
    options: ["Brông", "Latông", "Đồng đỏ", "Đồng bạch"],
    answer: 0,
    explain: "Hợp kim của đồng với các nguyên tố khác như Sn, Al, Be, Pb, Si... (trừ Zn làm nguyên tố chính) gọi là brông (đồng thanh)."
  },
  {
    id: 453,
    topic: "Kim loại màu",
    q: "Trong vùng tồn tại của latông 1 pha (pha α), khi tăng thành phần Zn thì cơ tính thay đổi thế nào?",
    options: [
      "Độ bền tăng, độ dẻo giảm",
      "Độ bền tăng, độ dẻo tăng",
      "Độ bền tăng, độ dẻo không đổi",
      "Độ bền giảm, độ dẻo tăng"
    ],
    answer: 1,
    explain: "Một tính chất đặc biệt của hệ Cu–Zn một pha α (đến ~30%Zn) là khi tăng hàm lượng Zn thì cả độ bền lẫn độ dẻo đều tăng lên."
  },
  {
    id: 454,
    topic: "Kim loại màu",
    q: "Pha β trong hợp kim latông (hệ Cu–Zn) về bản chất thuộc pha gì?",
    options: [
      "Hợp chất điện tử trật tự",
      "Hợp chất điện tử không trật tự",
      "Dung dịch rắn có trật tự",
      "Dung dịch rắn không có trật tự"
    ],
    answer: 0,
    explain: "Pha β trong hệ Cu–Zn là hợp chất điện tử (pha Hume-Rothery) ứng với công thức CuZn (nồng độ điện tử 3/2), ở nhiệt độ thường có cấu trúc sắp xếp trật tự (β').",
    doubtful: true
  },
  {
    id: 455,
    topic: "Kim loại màu",
    q: "Phạm vi hàm lượng Zn có trong các hợp kim latông 2 pha (α + β) là bao nhiêu?",
    options: ["35–45%", "25–35%", "15–25%", "10–15%"],
    answer: 0,
    explain: "Latông chứa dưới 35%Zn là 1 pha α, còn từ 35–45%Zn nằm trong vùng 2 pha (α + β) — độ bền cao nhưng kém dẻo nguội hơn, thường biến dạng nóng."
  },
  {
    id: 456,
    topic: "Kim loại màu",
    q: "Phạm vi hàm lượng Zn trong hợp kim latông thông dụng là bao nhiêu?",
    options: ["< 15%", "< 25%", "< 35%", "< 45%"],
    answer: 3,
    explain: "Latông kỹ thuật thông dụng chỉ chứa tối đa ~45%Zn (gồm cả nhóm 1 pha α và 2 pha α+β); trên 45%Zn xuất hiện pha β/γ quá giòn nên không dùng."
  },
  {
    id: 457,
    topic: "Kim loại màu",
    q: "Các nguyên tố hợp kim hóa làm tăng đáng kể khả năng chống ăn mòn trong nước biển của latông (hệ Cu–Zn) là:",
    options: ["Sn, Al", "Mn, Si", "Pb, As", "Fe, Cr"],
    answer: 0,
    explain: "Thêm khoảng 1% Sn (latông hải quân) hoặc 2% Al (latông nhôm) giúp tạo lớp màng bảo vệ bền vững, nâng cao rõ rệt khả năng chống ăn mòn nước biển."
  },
  {
    id: 458,
    topic: "Kim loại màu",
    q: "Các hợp kim brông thiếc công nghiệp có hàm lượng Sn trong phạm vi nào?",
    options: ["< 8%", "< 16%", "< 20%", "< 35%"],
    answer: 1,
    explain: "Brông thiếc công nghiệp thường chứa dưới ~15–16%Sn (biến dạng < 8%Sn, đúc khoảng 10–14%Sn; hàm lượng cao hơn làm tăng mạnh pha giòn δ)."
  },
  {
    id: 459,
    topic: "Kim loại màu",
    q: "Tính ưu việt nào đáng quan tâm nhất của brông so với latông?",
    options: [
      "Độ bền",
      "Độ cứng",
      "Chống ăn mòn nước biển",
      "Chống mài mòn"
    ],
    answer: 2,
    explain: "Brông (như brông thiếc, brông nhôm) nổi bật hơn hẳn latông về khả năng chống ăn mòn trong nước biển/khí quyển và khả năng chống mài mòn ổ trượt.",
    doubtful: true
  },
  {
    id: 460,
    topic: "Kim loại màu",
    q: "Tổ chức một pha α trong brông thiếc có thể nhận được với hàm lượng thiếc là bao nhiêu?",
    options: ["< 8%", "< 10%", "< 12%", "< 14%"],
    answer: 0,
    explain: "Mặc dù giới hạn hòa tan cân bằng tối đa của Sn trong Cu là ~15,8%, trong điều kiện đúc thực tế khuếch tán chậm nên chỉ giữ được tổ chức 1 pha α khi Sn < 8% (thường 4–6%)."
  },
  {
    id: 462,
    topic: "Kim loại màu",
    q: "Để đạt được tính đàn hồi tối đa, cần nhiệt luyện brông berili như thế nào?",
    options: ["Ủ", "Thường hóa", "Tôi", "Tôi + ram"],
    answer: 3,
    explain: "Brông berili (~2%Be) hóa bền tiết pha rất mạnh nhờ tôi từ ~780°C trong nước để tạo dung dịch rắn quá bão hòa, sau đó ram (hóa già) ở 310–350°C đạt giới hạn đàn hồi cực cao."
  },
  {
    id: 463,
    topic: "Kim loại màu",
    q: "Hãy chọn hợp kim đồng tốt nhất để chế tạo lò xo:",
    options: [
      "Latông 2 pha",
      "Latông chứa Be",
      "Brông berili",
      "Brông thiếc"
    ],
    answer: 2,
    explain: "Brông berili (Cu–2%Be) sau tôi + hóa già có giới hạn đàn hồi và độ bền mỏi rất cao, chống ăn mòn và không phát tia lửa điện, là hợp kim đồng tốt nhất làm lò xo."
  }
]);
