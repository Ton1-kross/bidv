// ============================================================
//  data.js – Toàn bộ nội dung 6 module BIDV QHKH
// ============================================================

const MODULES = [

  // ===================== MODULE 1 =====================
  {
    id: 1,
    title: "Pháp lý Ngân hàng",
    icon: "⚖️",
    iconBg: "linear-gradient(135deg,#4f46e5,#818cf8)",
    accentColor: "#4f46e5",
    overview: "Luật TCTD 2024, Phân loại nợ & Trích lập dự phòng rủi ro, Giới hạn an toàn trong hoạt động ngân hàng.",
    meta: ["3 chuyên đề","31 video bài giảng","8 bài tập thực hành","5 học liệu bổ trợ"],
    sections: [
      {
        title: "Chuyên đề 1: Luật Các Tổ chức Tín dụng (Luật TCTD 2024)",
        lessons: [
          {
            title: "Bài 1: Giới thiệu chung",
            items: [
              { icon:"🎬", text:"Video: Giới thiệu bài học & Mục tiêu học tập (5:23)" },
              { icon:"🎬", text:"Video: Văn bản pháp luật sử dụng (6:24)" },
              { icon:"📄", text:"PDF: Tài liệu học tập – Luật TCTD 2024" },
              { icon:"📄", text:"PDF: Toàn văn Luật TCTD 2024" },
            ]
          },
          {
            title: "Bài 2: Khái niệm và phân loại tổ chức tín dụng",
            items: [
              { icon:"🎬", text:"Video: Khái niệm tổ chức tín dụng (5:06)" },
              { icon:"🎬", text:"Video: Phân loại tổ chức tín dụng (6:05)" },
              { icon:"🎬", text:"Video: Các khái niệm cơ bản về tín dụng (3:47)" },
              { icon:"🎬", text:"Video: Các khái niệm liên quan (10:25)" },
              { icon:"✏️", text:"Bài tập: Quiz #1 (10 câu hỏi)" },
              { icon:"🎬", text:"Video: Giải đề Quiz #1 (14:14)" },
            ]
          },
          {
            title: "Bài 3: Hoạt động của tổ chức tín dụng",
            items: [
              { icon:"🎬", text:"Video: Quy định chung trong hoạt động (8:04)" },
              { icon:"🎬", text:"Video: Hoạt động ngân hàng của ngân hàng thương mại (2:48)" },
            ]
          },
          {
            title: "Bài 4: Hạn chế an toàn trong hoạt động",
            items: [
              { icon:"🎬", text:"Video: Các trường hợp cấm cấp tín dụng (4:54)" },
              { icon:"🎬", text:"Video: Hạn chế cấp tín dụng (3:37)" },
              { icon:"🎬", text:"Video: Giới hạn cấp tín dụng (4:31)" },
              { icon:"✏️", text:"Bài tập: Quiz #2 (10 câu hỏi)" },
              { icon:"🎬", text:"Video: Giải đề Quiz #2 (12:30)" },
            ]
          },
          {
            title: "Bài 5: Tổng hợp kiến thức",
            items: [
              { icon:"🎬", text:"Video: Hệ thống kiến thức trọng tâm (1:27)" },
              { icon:"✏️", text:"Bài tập: Ôn tập tổng hợp (15 câu hỏi)" },
            ]
          },
        ]
      },
      {
        title: "Chuyên đề 2: Phân loại nợ & Trích lập dự phòng rủi ro (Thông tư 11/2021/TT-NHNN)",
        lessons: [
          {
            title: "Bài 1: Giới thiệu",
            items: [
              { icon:"🎬", text:"Video: Giới thiệu bài học & Mục tiêu (3:06)" },
              { icon:"📄", text:"PDF: Tài liệu học tập" },
            ]
          },
          {
            title: "Bài 2: Văn bản pháp luật",
            items: [
              { icon:"🎬", text:"Video: Các văn bản pháp luật sử dụng (3:15)" },
              { icon:"📄", text:"PDF: Văn bản pháp luật" },
            ]
          },
          {
            title: "Bài 3: Quy định chung về phân loại nợ",
            items: [
              { icon:"🎬", text:"Video: Phạm vi điều chỉnh (1:45)" },
              { icon:"🎬", text:"Video: Định nghĩa và giải thích từ ngữ (3:07)" },
              { icon:"🎬", text:"Video: Quy định về phân loại nhóm nợ (9:11)" },
              { icon:"🎬", text:"Video: Nguyên tắc phân loại nhóm nợ (3:02)" },
              { icon:"✏️", text:"Bài tập: Quiz #1 (10 câu hỏi)" },
              { icon:"🎬", text:"Video: Giải đề Quiz #1 (7:09)" },
              { icon:"🎬", text:"Video: Thời gian và thủ tục phân loại và trích lập (3:08)" },
              { icon:"🎬", text:"Video: Các trường hợp phân loại nợ vào nhóm rủi ro thấp hơn (3:09)" },
              { icon:"🎬", text:"Video: Các trường hợp phân loại nợ vào nhóm rủi ro cao hơn (1:35)" },
            ]
          },
          {
            title: "Bài 4: Quy định về trích lập dự phòng rủi ro",
            items: [
              { icon:"🎬", text:"Video: Khái niệm dự phòng rủi ro (1:26)" },
              { icon:"🎬", text:"Video: Tỷ lệ trích lập dự phòng cụ thể (2:13)" },
              { icon:"🎬", text:"Video: Tỷ lệ khấu trừ tối đa của tài sản bảo đảm (2:16)" },
              { icon:"🎬", text:"Video: Tỷ lệ trích lập dự phòng chung (2:14)" },
              { icon:"🎬", text:"Video: Nguyên tắc xử lý rủi ro (4:01)" },
              { icon:"✏️", text:"Bài tập: Quiz #2 (10 câu hỏi)" },
              { icon:"🎬", text:"Video: Giải đề Quiz #2 (4:35)" },
            ]
          },
          {
            title: "Bài 5: Tổng hợp kiến thức",
            items: [
              { icon:"🎬", text:"Video: Hệ thống kiến thức trọng tâm (4:18)" },
              { icon:"✏️", text:"Bài tập: Ôn tập tổng hợp (15 câu hỏi)" },
            ]
          },
        ]
      },
      {
        title: "Chuyên đề 3: Giới hạn an toàn trong hoạt động (Thông tư 22/2019 & Thông tư 13/2018)",
        lessons: [
          {
            title: "Bài 1: Giới thiệu văn bản pháp luật",
            items: [
              { icon:"📄", text:"PDF: Danh sách văn bản pháp luật" },
              { icon:"✏️", text:"Bài tập: Quiz (10 câu hỏi)" },
              { icon:"✏️", text:"Bài tập: Ôn tập tổng hợp (15 câu hỏi)" },
            ]
          }
        ]
      },
    ]
  },

  // ===================== MODULE 2 =====================
  {
    id: 2,
    title: "Kiến thức Chung – BIDV",
    icon: "🏛️",
    iconBg: "linear-gradient(135deg,#0891b2,#38bdf8)",
    accentColor: "#0891b2",
    overview: "IQ & Toán logic, Kinh tế xã hội, Thuế, Quản trị rủi ro, Các văn bản pháp luật khác & Hiểu biết chung về BIDV.",
    meta: ["6 học phần","21 video bài giảng","13 bài tập thực hành","19 tài liệu bổ trợ"],
    sections: [
      {
        title: "Học phần 1: IQ & Toán Logic",
        lessons: [
          {
            title: "Bài 1: Giới thiệu chung",
            items: [
              { icon:"🎬", text:"Video: Giới thiệu bài học (02:11)" },
              { icon:"🎬", text:"Video: Kết cấu bài học (01:28)" },
              { icon:"📄", text:"PDF: Tài liệu học tập" },
            ]
          },
          {
            title: "Bài 2: IQ hình ảnh",
            items: [
              { icon:"🎬", text:"Video: IQ hình ảnh (25:31)" },
              { icon:"✏️", text:"Bài tập: IQ hình ảnh (trắc nghiệm)" },
              { icon:"📄", text:"PDF: Tài liệu học tập" },
            ]
          },
          {
            title: "Bài 3: IQ số",
            items: [
              { icon:"🎬", text:"Video: IQ số (18:31)" },
              { icon:"✏️", text:"Bài tập: IQ số (trắc nghiệm)" },
              { icon:"📄", text:"PDF: Tài liệu học tập" },
            ]
          },
          {
            title: "Bài 4: IQ chữ",
            items: [
              { icon:"🎬", text:"Video: IQ chữ (11:27)" },
              { icon:"✏️", text:"Bài tập: IQ chữ (trắc nghiệm)" },
              { icon:"📄", text:"PDF: Tài liệu học tập" },
            ]
          },
          {
            title: "Bài 5: Toán logic",
            items: [
              { icon:"🎬", text:"Video: Toán logic (11:03)" },
              { icon:"✏️", text:"Bài tập: Toán logic (trắc nghiệm)" },
              { icon:"📄", text:"PDF: Tài liệu học tập" },
            ]
          },
          {
            title: "Bài 6: Hệ thống kiến thức",
            items: [
              { icon:"🎬", text:"Video: Giải đề thi thật (25:12)" },
            ]
          },
        ]
      },
      {
        title: "Học phần 2: Kinh tế – Xã hội",
        lessons: [
          {
            title: "Bài 1: Kiến thức kinh tế – xã hội",
            items: [
              { icon:"📄", text:"PDF: Tài liệu học tập" },
              { icon:"✏️", text:"Bài tập: Câu hỏi trắc nghiệm (20 câu)" },
            ]
          }
        ]
      },
      {
        title: "Học phần 3: Thuế",
        lessons: [
          {
            title: "Bài 1: Luật Thuế Giá trị gia tăng (VAT)",
            items: [
              { icon:"📄", text:"PDF: Tóm tắt luật thuế GTGT" },
              { icon:"📄", text:"PDF: Tóm tắt sửa đổi" },
              { icon:"📄", text:"PDF: So sánh thay đổi luật thuế 2026" },
              { icon:"✏️", text:"Bài tập: Câu hỏi trắc nghiệm 02 (26 câu)" },
              { icon:"✏️", text:"Bài tập: Bộ câu hỏi tổng hợp (51 câu)" },
            ]
          },
          {
            title: "Bài 2: Luật Thuế Thu nhập Doanh nghiệp (CIT)",
            items: [
              { icon:"📄", text:"PDF: Tóm tắt" },
              { icon:"📄", text:"PDF: Sửa đổi" },
              { icon:"📄", text:"PDF: So sánh thay đổi 2026" },
              { icon:"✏️", text:"Bài tập: Câu hỏi trắc nghiệm (28 câu)" },
            ]
          },
          {
            title: "Bài 3: Luật Thuế Thu nhập Cá nhân (PIT)",
            items: [
              { icon:"📄", text:"PDF: Tóm tắt" },
              { icon:"📄", text:"PDF: Sửa đổi" },
              { icon:"✏️", text:"Bài tập: Câu hỏi trắc nghiệm (10 câu)" },
              { icon:"✏️", text:"Bài tập: Bài tập tổng hợp (10 câu)" },
            ]
          },
        ]
      },
      {
        title: "Học phần 4: Quản trị Rủi ro",
        lessons: [
          {
            title: "Bài tổng hợp",
            items: [
              { icon:"✏️", text:"Bài tập: Câu hỏi trắc nghiệm về Quản trị rủi ro (19 câu)" },
            ]
          }
        ]
      },
      {
        title: "Học phần 5: Các Văn bản Pháp luật Khác",
        lessons: [
          {
            title: "Bài 1: Luật Đầu tư",
            items: [
              { icon:"📄", text:"PDF: Văn bản pháp luật" },
              { icon:"📄", text:"PDF: Mục lục tra cứu" },
              { icon:"📄", text:"PDF: Điểm trọng tâm và lưu ý" },
            ]
          },
          {
            title: "Bài 2: Luật Kinh doanh Bất động sản",
            items: [
              { icon:"📄", text:"PDF: Văn bản pháp luật" },
              { icon:"📄", text:"PDF: Mục lục tra cứu" },
              { icon:"📄", text:"PDF: Điểm trọng tâm và lưu ý" },
            ]
          },
          {
            title: "Bài 3: Luật Đấu thầu",
            items: [
              { icon:"📄", text:"PDF: Văn bản pháp luật" },
              { icon:"📄", text:"PDF: Mục lục tra cứu" },
              { icon:"📄", text:"PDF: Điểm trọng tâm và lưu ý" },
            ]
          },
        ]
      },
      {
        title: "Học phần 6: Hiểu biết Chung về BIDV",
        lessons: [
          {
            title: "Bài tổng hợp",
            items: [
              { icon:"📄", text:"PDF: Hệ thống văn bản kiến thức chung BIDV" },
              { icon:"✏️", text:"Bài tập: Câu hỏi trắc nghiệm tổng hợp (48 câu)" },
            ]
          }
        ]
      },
    ]
  },

  // ===================== MODULE 3 =====================
  {
    id: 3,
    title: "Tài chính Doanh nghiệp – BIDV",
    icon: "📊",
    iconBg: "linear-gradient(135deg,#059669,#34d399)",
    accentColor: "#059669",
    overview: "10 chuyên đề chuyên sâu về BCTC, Phân tích chỉ số tài chính, Đánh giá dự án đầu tư, Lãi suất & Giá trị thời gian của tiền.",
    meta: ["10 chuyên đề","54 học phần","197 bài giảng video","39 bài tập thực hành","16 học liệu bổ trợ"],
    sections: [
      {
        title: "Chuyên đề 1: Báo cáo Tài chính – Bảng Cân đối Kế toán",
        lessons: [
          { title:"Bài 1: Giới thiệu chung", items:[{icon:"🎬",text:"Video giới thiệu bài học & mục tiêu"},{icon:"📄",text:"PDF: Tài liệu học tập"}] },
          { title:"Bài 2: Hệ thống văn bản pháp luật liên quan đến kế toán/tài chính", items:[{icon:"📄",text:"PDF: Văn bản pháp luật về kế toán và tài chính"}] },
          { title:"Bài 3: Kết cấu và nội dung chi tiết của Bảng cân đối kế toán", items:[{icon:"🎬",text:"Video: Kết cấu Bảng cân đối kế toán"},{icon:"📄",text:"PDF: Tài liệu chi tiết BCĐKT"}] },
          { title:"Bài 4: Phân tích các khoản mục chi tiết (Tài sản, Nợ phải trả, Vốn chủ sở hữu)", items:[{icon:"🎬",text:"Video: Phân tích khoản mục tài sản"},{icon:"🎬",text:"Video: Phân tích nợ phải trả & vốn chủ sở hữu"}] },
          { title:"Bài 5: Các mối quan hệ đối ứng và tính cân đối trên BCTC", items:[{icon:"🎬",text:"Video: Mối quan hệ đối ứng trên BCTC"},{icon:"✏️",text:"Bài tập thực hành"}] },
          { title:"Bài 6: Tổng kết và hệ thống hóa kiến thức chuyên đề", items:[{icon:"🎬",text:"Video: Hệ thống hóa kiến thức"},{icon:"✏️",text:"Bài tập ôn tập tổng hợp"}] },
        ]
      },
      {
        title: "Chuyên đề 2: Báo cáo Kết quả Kinh doanh (KQKD)",
        lessons: [
          { title:"Bài 1: Giới thiệu chung", items:[{icon:"🎬",text:"Video giới thiệu"},{icon:"📄",text:"PDF: Tài liệu học tập"}] },
          { title:"Bài 2: Cấu trúc và các thành phần (Doanh thu, Chi phí, Lợi nhuận)", items:[{icon:"🎬",text:"Video: Cấu trúc Báo cáo KQKD"},{icon:"🎬",text:"Video: Phân tích Doanh thu – Chi phí – Lợi nhuận"}] },
          { title:"Bài 3: Các chỉ số cơ bản xác định kết quả hoạt động kinh doanh", items:[{icon:"🎬",text:"Video: Chỉ số đánh giá kết quả KD"},{icon:"📄",text:"PDF: Bảng tổng hợp chỉ số"}] },
          { title:"Bài 4: Tổng kết và hệ thống hóa kiến thức", items:[{icon:"🎬",text:"Video: Hệ thống hóa"},{icon:"✏️",text:"Bài tập tổng hợp"}] },
        ]
      },
      {
        title: "Chuyên đề 3: Báo cáo Lưu chuyển Tiền tệ",
        lessons: [
          { title:"Bài 1: Giới thiệu chung", items:[{icon:"🎬",text:"Video giới thiệu"},{icon:"📄",text:"PDF: Tài liệu học tập"}] },
          { title:"Bài 2: Các dòng tiền (Kinh doanh, Đầu tư, Tài chính)", items:[{icon:"🎬",text:"Video: Dòng tiền từ hoạt động kinh doanh"},{icon:"🎬",text:"Video: Dòng tiền từ hoạt động đầu tư"},{icon:"🎬",text:"Video: Dòng tiền từ hoạt động tài chính"}] },
          { title:"Bài 3: Đặc điểm & vai trò của dòng tiền đối với sức khỏe tài chính DN", items:[{icon:"🎬",text:"Video: Vai trò của dòng tiền"}] },
          { title:"Bài 4: Hệ thống hóa kiến thức và bài tập thực hành", items:[{icon:"🎬",text:"Video: Hệ thống hóa"},{icon:"✏️",text:"Bài tập thực hành"}] },
        ]
      },
      {
        title: "Chuyên đề 4: Phân tích các Chỉ số Tài chính ⭐ (Quan trọng)",
        lessons: [
          { title:"Bài 1: Giới thiệu ý nghĩa của phân tích chỉ số", items:[{icon:"🎬",text:"Video giới thiệu"},{icon:"📄",text:"PDF: Tài liệu học tập"}] },
          { title:"Bài 2: Tổng quan các nhóm chỉ số tài chính trọng yếu", items:[{icon:"🎬",text:"Video: Tổng quan nhóm chỉ số"}] },
          { title:"Bài 3: Nhóm chỉ số năng lực hoạt động của tài sản", items:[{icon:"🎬",text:"Video: Chỉ số vòng quay tài sản"},{icon:"✏️",text:"Bài tập tính toán"}] },
          { title:"Bài 4: Khả năng thanh toán ngắn hạn (Khả năng chi trả)", items:[{icon:"🎬",text:"Video: Chỉ số thanh toán hiện hành"},{icon:"🎬",text:"Video: Chỉ số thanh toán nhanh"}] },
          { title:"Bài 5: Cơ cấu tài chính và đòn bẩy của doanh nghiệp", items:[{icon:"🎬",text:"Video: Đòn bẩy tài chính"},{icon:"✏️",text:"Bài tập thực hành"}] },
          { title:"Bài 6: Khả năng sinh lời (ROE, ROA, ROS...)", items:[{icon:"🎬",text:"Video: ROE – ROA – ROS"},{icon:"✏️",text:"Bài tập tính chỉ số sinh lời"}] },
          { title:"Bài 7: Tổng kết và hệ thống hóa ma trận chỉ số tài chính", items:[{icon:"🎬",text:"Video: Ma trận chỉ số tài chính"},{icon:"✏️",text:"Ôn tập tổng hợp"}] },
        ]
      },
      {
        title: "Chuyên đề 5: Đánh giá Năng lực Dự án & Thẩm định Đầu tư",
        lessons: [
          { title:"Bài 1: Giới thiệu chung", items:[{icon:"🎬",text:"Video giới thiệu"}] },
          { title:"Bài 2: Các chỉ số đánh giá năng lực và tính khả thi của dự án", items:[{icon:"🎬",text:"Video: NPV, IRR, Thời gian hoàn vốn"}] },
          { title:"Bài 3: Phương pháp xác định và tính toán dòng tiền dự án", items:[{icon:"🎬",text:"Video: Xác định dòng tiền dự án"},{icon:"✏️",text:"Bài tập tính dòng tiền"}] },
          { title:"Bài 4: Tiêu chuẩn và tiêu chí thẩm định dự án đầu tư của ngân hàng", items:[{icon:"🎬",text:"Video: Tiêu chí thẩm định ngân hàng"},{icon:"📄",text:"PDF: Checklist thẩm định"}] },
          { title:"Bài 5: Hệ thống hóa kiến thức thẩm định", items:[{icon:"🎬",text:"Video: Tổng kết"},{icon:"✏️",text:"Bài tập tổng hợp"}] },
        ]
      },
      {
        title: "Chuyên đề 6: Quản lý Tài sản Cố định & Khấu hao",
        lessons: [
          { title:"Bài 1: Giới thiệu chung", items:[{icon:"🎬",text:"Video giới thiệu"}] },
          { title:"Bài 2: Văn bản pháp luật quy định về quản lý TSCĐ", items:[{icon:"📄",text:"PDF: Văn bản pháp luật TSCĐ"}] },
          { title:"Bài 3: Tiêu chuẩn nhận biết TSCĐ", items:[{icon:"🎬",text:"Video: Tiêu chuẩn nhận biết TSCĐ"}] },
          { title:"Bài 4: Nghiệp vụ quản lý và sử dụng Tài sản cố định", items:[{icon:"🎬",text:"Video: Quản lý & sử dụng TSCĐ"}] },
          { title:"Bài 5: Các phương pháp và quy định về trích khấu hao (Đường thẳng, nhanh...)", items:[{icon:"🎬",text:"Video: Khấu hao đường thẳng"},{icon:"🎬",text:"Video: Khấu hao nhanh"},{icon:"✏️",text:"Bài tập tính khấu hao"}] },
          { title:"Bài 6: Hệ thống hóa kiến thức", items:[{icon:"🎬",text:"Video: Tổng kết"},{icon:"✏️",text:"Ôn tập"}] },
        ]
      },
      {
        title: "Chuyên đề 7: Luật Doanh nghiệp & Các loại hình Doanh nghiệp",
        lessons: [
          { title:"Bài 1: Giới thiệu chung", items:[{icon:"🎬",text:"Video giới thiệu"}] },
          { title:"Bài 2: Hệ thống văn bản pháp luật về Luật Doanh nghiệp mới nhất", items:[{icon:"📄",text:"PDF: Văn bản pháp luật Luật DN"}] },
          { title:"Bài 3: Quy định chung về thành lập và vận hành doanh nghiệp", items:[{icon:"🎬",text:"Video: Quy định chung Luật DN"}] },
          { title:"Bài 4: Công ty TNHH 2 thành viên trở lên", items:[{icon:"🎬",text:"Video: Công ty TNHH 2 TV+"}] },
          { title:"Bài 5: Công ty TNHH 1 thành viên", items:[{icon:"🎬",text:"Video: Công ty TNHH 1 TV"}] },
          { title:"Bài 6: Công ty Cổ phần (Cấu trúc vốn, quản trị)", items:[{icon:"🎬",text:"Video: Công ty Cổ phần – Cơ cấu vốn"},{icon:"🎬",text:"Video: Quản trị Công ty CP"}] },
          { title:"Bài 7: Doanh nghiệp tư nhân", items:[{icon:"🎬",text:"Video: Doanh nghiệp tư nhân"}] },
          { title:"Bài 8: Công ty hợp danh & Nhóm công ty", items:[{icon:"🎬",text:"Video: Công ty hợp danh & Nhóm công ty"}] },
          { title:"Bài 9: Tổng kết kiến thức pháp lý về chủ thể kinh doanh", items:[{icon:"🎬",text:"Video: Tổng kết"},{icon:"✏️",text:"Ôn tập tổng hợp"}] },
        ]
      },
      {
        title: "Chuyên đề 8: Lãi suất & Giá trị Thời gian của Tiền",
        lessons: [
          { title:"Bài 1: Giới thiệu chung", items:[{icon:"🎬",text:"Video giới thiệu"}] },
          { title:"Bài 2: Phân loại các loại lãi suất (Lãi đơn, lãi kép, lãi suất thực...)", items:[{icon:"🎬",text:"Video: Lãi đơn"},{icon:"🎬",text:"Video: Lãi kép"},{icon:"🎬",text:"Video: Lãi suất thực & danh nghĩa"}] },
          { title:"Bài 3: Giá trị hiện tại (PV) và giá trị tương lai (FV)", items:[{icon:"🎬",text:"Video: PV – Giá trị hiện tại"},{icon:"🎬",text:"Video: FV – Giá trị tương lai"},{icon:"✏️",text:"Bài tập tính PV/FV"}] },
          { title:"Bài 4: Hệ thống hóa và bài tập ứng dụng", items:[{icon:"🎬",text:"Video: Tổng kết"},{icon:"✏️",text:"Bài tập ứng dụng"}] },
        ]
      },
      {
        title: "Chuyên đề 9: Dòng tiền & Tài trợ Dự án",
        lessons: [
          { title:"Bài 1: Giới thiệu chung", items:[{icon:"🎬",text:"Video giới thiệu"}] },
          { title:"Bài 2: Các yếu tố tác động trực tiếp đến dòng tiền của dự án", items:[{icon:"🎬",text:"Video: Các yếu tố tác động dòng tiền"}] },
          { title:"Bài 3: Kỹ thuật lập bảng kế hoạch dòng tiền", items:[{icon:"🎬",text:"Video: Lập bảng kế hoạch dòng tiền"},{icon:"📄",text:"PDF: Mẫu bảng kế hoạch"}] },
          { title:"Bài 4: Các chỉ số đánh giá khả năng tài trợ và trả nợ của dự án", items:[{icon:"🎬",text:"Video: DSCR và các chỉ số trả nợ"},{icon:"✏️",text:"Bài tập tính toán"}] },
          { title:"Bài 5: Hệ thống hóa kiến thức", items:[{icon:"🎬",text:"Video: Tổng kết"},{icon:"✏️",text:"Ôn tập"}] },
        ]
      },
      {
        title: "Chuyên đề 10: Tuyển tập Bài tập Tổng quát",
        lessons: [
          { title:"Bài 1: Giới thiệu phương pháp giải bài tập thi tuyển BIDV", items:[{icon:"🎬",text:"Video: Phương pháp giải bài thi BIDV"}] },
          { title:"Bài 2: Bài tập tổng hợp về Báo cáo tài chính", items:[{icon:"✏️",text:"Bài tập tổng hợp BCTC"}] },
          { title:"Bài 3: Bài tập tính toán Chi phí sử dụng vốn (WACC)", items:[{icon:"✏️",text:"Bài tập WACC"},{icon:"🎬",text:"Video: Hướng dẫn tính WACC"}] },
          { title:"Bài 4: Tổng quát kiến thức và lưu ý khi làm bài thi", items:[{icon:"🎬",text:"Video: Lưu ý khi làm bài thi"},{icon:"📄",text:"PDF: Tóm tắt kiến thức trọng tâm"}] },
        ]
      },
    ]
  },

  // ===================== MODULE 4 =====================
  {
    id: 4,
    title: "Nghiệp vụ Tín dụng – BIDV",
    icon: "💳",
    iconBg: "linear-gradient(135deg,#dc2626,#f87171)",
    accentColor: "#dc2626",
    overview: "Toàn bộ nghiệp vụ tín dụng: Cho vay, Bảo lãnh, Bảo đảm tín dụng, Quy trình & Thẩm định tín dụng, các phương thức cấp tín dụng và bài tập tính lãi vay.",
    meta: ["10 học phần","Đa dạng bài học & bài tập"],
    sections: [
      {
        title: "Học phần 1: Nghiệp vụ Cho vay",
        lessons: [
          { title:"Bài học 1: Giới thiệu chung", items:[] },
          {
            title:"Bài học 2: Văn bản pháp luật",
            items:[
              { icon:"📄", text:"Giới thiệu các văn bản pháp luật" },
              { icon:"📄", text:"Thông tư 39/2016/TT-NHNN – Tài liệu học tập PDF" },
              { icon:"📄", text:"Thông tư 12/2024/TT-NHNN (ban hành 28/06/2024) – Tài liệu học tập PDF" },
              { icon:"📄", text:"Thông tư 06/2023/TT-NHNN (ban hành 28/06/2023) – Tài liệu học tập PDF" },
              { icon:"📄", text:"Thông tư 10/2023/TT-NHNN (ban hành 23/08/2023) – Tài liệu học tập PDF" },
            ]
          },
          {
            title:"Bài học 3: Giải thích từ ngữ",
            items:[
              { icon:"📝", text:"Mục tiêu bài học" },
              { icon:"📝", text:"Tổng quan về cho vay" },
              { icon:"📝", text:"Thời hạn cho vay" },
              { icon:"📄", text:"Văn bản luật tham khảo – Tài liệu học tập PDF" },
              { icon:"📝", text:"Cơ cấu lại thời hạn trả nợ" },
              { icon:"📝", text:"Ân hạn nợ" },
            ]
          },
          {
            title:"Bài học 4: Quy định chung về hoạt động cho vay",
            items:[
              { icon:"📝", text:"Điều kiện vay vốn: Các tiêu chuẩn khách hàng cần đáp ứng" },
              { icon:"⭐", text:"Nguyên tắc thẩm định 5C: Character, Capacity, Capital, Collateral, Conditions" },
              { icon:"📝", text:"Nhu cầu không được cho vay: Các trường hợp bị cấm hoặc hạn chế cấp tín dụng" },
              { icon:"📝", text:"Loại hình cho vay: Phân loại các hình thức cho vay phổ biến" },
              { icon:"📝", text:"Nợ quá hạn: Quy định về quản lý và xử lý khi khách hàng chậm thanh toán" },
              { icon:"📝", text:"Lãi suất cho vay: Quy định về khung lãi suất và phương pháp tính" },
            ]
          },
          {
            title:"Bài học 5: Phương thức cho vay",
            items:[
              { icon:"📝", text:"Mục tiêu bài học" },
              { icon:"💡", text:"Cho vay từng lần" },
              { icon:"💡", text:"Cho vay theo Hạn mức tín dụng" },
              { icon:"💡", text:"Cho vay thấu chi" },
              { icon:"💡", text:"Cho vay hợp vốn" },
              { icon:"💡", text:"Cho vay ngoại tệ" },
              { icon:"📄", text:"Case-study: Nghiên cứu tình huống" },
              { icon:"📄", text:"Văn bản pháp luật tham khảo" },
            ]
          },
          { title:"Bài học 6: Hệ thống kiến thức", items:[] },
        ]
      },
      {
        title: "Học phần 2: Nghiệp vụ Bảo lãnh",
        lessons: [
          { title:"Bài học 1: Giới thiệu chung", items:[] },
          { title:"Bài học 2: Văn bản pháp luật", items:[{ icon:"📄", text:"PDF: Văn bản pháp luật về bảo lãnh ngân hàng" }] },
          {
            title:"Bài học 3: Quy định chung về hoạt động bảo lãnh",
            items:[
              { icon:"📝", text:"Khái niệm và bản chất của Bảo lãnh" },
              { icon:"📝", text:"Các bên tham gia phát hành bảo lãnh" },
              { icon:"📝", text:"Quy trình phát hành bảo lãnh" },
              { icon:"📝", text:"Trường hợp không được bảo lãnh, hạn chế bảo lãnh" },
            ]
          },
          {
            title:"Bài học 4: Phân loại Bảo lãnh",
            items:[
              { icon:"📝", text:"Phân loại Bảo lãnh theo mục đích" },
              { icon:"📝", text:"Phân loại Bảo lãnh theo khu vực" },
              { icon:"📝", text:"Phân loại Bảo lãnh theo hình thức phát hành" },
              { icon:"📝", text:"Phân biệt Bảo lãnh đối ứng & Xác nhận bảo lãnh" },
            ]
          },
          {
            title:"Bài học 5: Quy định cụ thể về Bảo lãnh",
            items:[
              { icon:"📝", text:"Thời hạn hiệu lực" },
              { icon:"📝", text:"Thực hiện nghĩa vụ bảo lãnh" },
              { icon:"📝", text:"Chấm dứt nghĩa vụ bảo lãnh" },
            ]
          },
          { title:"Bài học 6: Hệ thống kiến thức", items:[] },
        ]
      },
      {
        title: "Học phần 3: Bảo đảm tín dụng",
        lessons: [
          { title:"Bài học 1: Giới thiệu chung", items:[] },
          { title:"Bài học 2: Văn bản pháp luật", items:[{ icon:"📄", text:"PDF: Văn bản pháp luật về bảo đảm" }] },
          {
            title:"Bài học 3: Giải thích từ ngữ",
            items:[
              { icon:"📝", text:"Mục tiêu bài học" },
              { icon:"📝", text:"Khái niệm Biện pháp bảo đảm" },
              { icon:"📝", text:"Các bên tham gia bảo đảm tín dụng" },
              { icon:"💬", text:"Câu hỏi thảo luận" },
              { icon:"📝", text:"Hợp đồng bảo đảm" },
              { icon:"📝", text:"Khái niệm Tài sản bảo đảm" },
              { icon:"📝", text:"Một tài sản dùng để bảo đảm thực hiện nhiều nghĩa vụ" },
            ]
          },
          {
            title:"Bài học 4: Quy định chung về bảo đảm thực hiện nghĩa vụ",
            items:[
              { icon:"📝", text:"Mục tiêu bài học" },
              { icon:"📝", text:"Phân loại biện pháp bảo đảm thực hiện nghĩa vụ" },
              { icon:"📝", text:"Phạm vi nghĩa vụ được bảo đảm" },
              { icon:"📝", text:"Bảo đảm thực hiện nghĩa vụ bằng nhiều biện pháp bảo đảm, bằng nhiều tài sản" },
            ]
          },
          {
            title:"Bài học 5: Quy định về Thế chấp và Cầm cố",
            items:[
              { icon:"📝", text:"Quy định về thế chấp" },
              { icon:"📝", text:"Quy định về cầm cố" },
            ]
          },
          {
            title:"Bài học 6: Xử lý tài sản bảo đảm",
            items:[
              { icon:"📝", text:"Mục tiêu bài học" },
              { icon:"📝", text:"Các trường hợp xử lý tài sản bảo đảm" },
              { icon:"📝", text:"Phương thức xử lý tài sản cầm cố, thế chấp" },
              { icon:"📝", text:"Thứ tự ưu tiên thanh toán giữa các bên cùng nhận tài sản bảo đảm" },
            ]
          },
          {
            title:"Bài học 7: Đăng ký biện pháp bảo đảm",
            items:[
              { icon:"📝", text:"Mục tiêu bài học" },
              { icon:"📝", text:"Khái niệm đăng ký biện pháp bảo đảm" },
              { icon:"📝", text:"Các trường hợp phải đăng ký biện pháp bảo đảm" },
              { icon:"📝", text:"Thủ tục đăng ký biện pháp bảo đảm" },
              { icon:"📝", text:"Cơ quan đăng ký cung cấp thông tin về biện pháp bảo đảm" },
            ]
          },
          { title:"Bài học 8: Hệ thống kiến thức", items:[] },
        ]
      },
      {
        title: "Học phần 4: Phương thức cấp tín dụng",
        lessons: [
          { title:"Bài học 1: Giới thiệu chung", items:[] },
          { title:"Bài học 2: Văn bản pháp luật", items:[{ icon:"📄", text:"PDF: Văn bản pháp luật" }] },
          { title:"Bài học 3: Chiết khấu công cụ chuyển nhượng, giấy tờ có giá", items:[{icon:"🎬",text:"Video: Chiết khấu CCCN & GTCG"}] },
          { title:"Bài học 4: Cho thuê tài chính", items:[{icon:"🎬",text:"Video: Cho thuê tài chính (Financial Leasing)"}] },
          { title:"Bài học 5: Bao thanh toán", items:[{icon:"🎬",text:"Video: Bao thanh toán (Factoring)"}] },
          { title:"Bài học 6: Hệ thống kiến thức", items:[] },
        ]
      },
      {
        title: "Học phần 5: Quy trình cấp tín dụng",
        lessons: [
          { title:"Bài học 1: Giới thiệu chung", items:[] },
          { title:"Bài học 2: Tổng quan về Chính sách cấp tín dụng", items:[{icon:"🎬",text:"Video: Tổng quan chính sách"}] },
          { title:"Bài học 3: Nội dung chính sách cấp tín dụng", items:[{icon:"🎬",text:"Video: Nội dung chi tiết chính sách cấp tín dụng"}] },
          { title:"Bài học 4: Quy trình cấp tín dụng", items:[{icon:"🎬",text:"Video: Quy trình cấp tín dụng từng bước"},{icon:"📄",text:"PDF: Sơ đồ quy trình"}] },
          { title:"Bài học 5: Hệ thống kiến thức", items:[] },
        ]
      },
      {
        title: "Học phần 6: Thẩm định tín dụng",
        lessons: [
          { title:"Bài học 1: Giới thiệu chung", items:[] },
          { title:"Bài học 2: Khái quát về Phân tích tín dụng", items:[{icon:"🎬",text:"Video: Khái quát phân tích tín dụng"}] },
          { title:"Bài học 3: Phân tích tín dụng khách hàng doanh nghiệp", items:[{icon:"🎬",text:"Video: Thẩm định KH doanh nghiệp"},{icon:"📄",text:"PDF: Checklist thẩm định DN"}] },
          { title:"Bài học 4: Phân tích tín dụng khách hàng cá nhân", items:[{icon:"🎬",text:"Video: Thẩm định KH cá nhân"},{icon:"📄",text:"PDF: Checklist thẩm định cá nhân"}] },
          { title:"Bài học 5: Hệ thống kiến thức", items:[] },
        ]
      },
      {
        title: "Học phần 7: Bài tập Tính lãi vay",
        lessons: [
          { title:"Bài học 1: Giới thiệu chung", items:[] },
          { title:"Bài học 2: Văn bản pháp luật", items:[{icon:"📄",text:"PDF: Quy định về lãi suất cho vay"}] },
          { title:"Bài học 3: Quy định chung", items:[{icon:"🎬",text:"Video: Quy định chung về tính lãi"}] },
          { title:"Bài học 4: Phương pháp tính lãi tiền vay", items:[{icon:"🎬",text:"Video: Phương pháp tính lãi thực tế"},{icon:"🎬",text:"Video: Phương pháp tính lãi dư nợ giảm dần"},{icon:"✏️",text:"Bài tập tính lãi"}] },
          { title:"Bài học 5: Hệ thống kiến thức", items:[] },
        ]
      },
      {
        title: "Học phần 8: Bài tập Cho vay từng lần",
        lessons: [
          { title:"Bài học 1: Giới thiệu chung", items:[] },
          { title:"Bài học 2: Bài tập tổng quát", items:[{icon:"✏️",text:"Bài tập cho vay từng lần tổng quát"}] },
          { title:"Bài học 3: Bài tập xác định Thời gian cho vay", items:[{icon:"✏️",text:"Bài tập xác định thời gian cho vay"}] },
          { title:"Bài học 4: Bài tập về lãi định mức", items:[{icon:"✏️",text:"Bài tập tính lãi định mức"}] },
          { title:"Bài học 5: Bài tập về khả năng trả nợ", items:[{icon:"✏️",text:"Bài tập đánh giá khả năng trả nợ"}] },
          { title:"Bài học 6: Hệ thống kiến thức", items:[] },
        ]
      },
      {
        title: "Học phần 9: Bài tập Cho vay Hạn mức tín dụng",
        lessons: [
          { title:"Bài học 1: Giới thiệu chung", items:[] },
          { title:"Bài học 2: Bài tập tổng quát", items:[{icon:"✏️",text:"Bài tập tổng quát về hạn mức tín dụng"}] },
          { title:"Bài học 3: Bài tập Vòng quay Vốn tín dụng", items:[{icon:"✏️",text:"Bài tập tính vòng quay vốn tín dụng"}] },
          { title:"Bài học 4: Bài tập Chu kỳ hoạt động", items:[{icon:"✏️",text:"Bài tập xác định chu kỳ hoạt động"}] },
          { title:"Bài học 5: Bài tập xác định hạn mức qua lưu chuyển tiền tệ", items:[{icon:"✏️",text:"Bài tập xác định hạn mức qua LCTT"}] },
          { title:"Bài học 6: Hệ thống kiến thức", items:[] },
        ]
      },
      {
        title: "Học phần 10: Bài tập Chiết khấu",
        lessons: [
          { title:"Bài học 1: Giới thiệu chung", items:[] },
          { title:"Bài học 2: Văn bản pháp luật", items:[{icon:"📄",text:"PDF: Quy định về chiết khấu"}] },
          { title:"Bài học 3: Quy định về công cụ chuyển nhượng", items:[{icon:"🎬",text:"Video: Công cụ chuyển nhượng"}] },
          { title:"Bài học 4: Quy định về giấy tờ có giá", items:[{icon:"🎬",text:"Video: Giấy tờ có giá"}] },
          { title:"Bài học 5: Xác định mức chiết khấu", items:[{icon:"🎬",text:"Video: Xác định mức chiết khấu"},{icon:"✏️",text:"Bài tập chiết khấu"}] },
          { title:"Bài học 6: Hệ thống kiến thức", items:[] },
        ]
      },
    ]
  },

  // ===================== MODULE 5 =====================
  {
    id: 5,
    title: "Tiếng Anh Ngân hàng",
    icon: "🌐",
    iconBg: "linear-gradient(135deg,#d97706,#fbbf24)",
    accentColor: "#d97706",
    overview: "Từ vựng chuyên ngành tín dụng, bảo lãnh, phương thức thanh toán, kinh tế vĩ mô và kỹ năng giao tiếp chuyên nghiệp dành cho vị trí RM/QHKH.",
    meta: ["4 chủ đề","Từ vựng chuyên sâu","Kỹ năng giao tiếp"],
    type: "vocab",
    vocabGroups: [
      {
        title: "1. Tín dụng & Bảo lãnh (Credit & Guarantee)",
        icon: "💳",
        note: "Nhóm từ vựng \"sống còn\" cho vị trí RM",
        items: [
          { en:"Credit Assessment / Underwriting", vi:"Thẩm định tín dụng" },
          { en:"Collateral / Security", vi:"Tài sản bảo đảm", note:"Thế chấp: Mortgage | Cầm cố: Pledge" },
          { en:"Bank Guarantee", vi:"Bảo lãnh ngân hàng" },
          { en:"Letter of Guarantee (L/G)", vi:"Thư bảo lãnh" },
          { en:"Counter-guarantee", vi:"Bảo lãnh đối ứng" },
          { en:"Credit Limit / Facility", vi:"Hạn mức tín dụng" },
          { en:"Non-Performing Loan (NPL)", vi:"Nợ xấu" },
        ]
      },
      {
        title: "2. Phương thức cấp tín dụng & Thanh toán",
        icon: "💱",
        note: "Liên quan đến Học phần 4 và 10",
        items: [
          { en:"Factoring", vi:"Bao thanh toán" },
          { en:"Financial Leasing", vi:"Cho thuê tài chính" },
          { en:"Discounting of Negotiable Instruments", vi:"Chiết khấu công cụ chuyển nhượng" },
          { en:"Trade Finance", vi:"Tài trợ thương mại", note:"Rất quan trọng cho RM mảng doanh nghiệp" },
          { en:"Letter of Credit (L/C)", vi:"Thư tín dụng" },
          { en:"Collection", vi:"Nhờ thu" },
        ]
      },
      {
        title: "3. Kinh tế vĩ mô & Chính sách (Macroeconomics)",
        icon: "📈",
        note: "Thảo luận với khách hàng về biến động thị trường",
        items: [
          { en:"Monetary Policy", vi:"Chính sách tiền tệ", note:"Nới lỏng: Expansionary | Thắt chặt: Contractionary" },
          { en:"Fiscal Policy", vi:"Chính sách tài khóa" },
          { en:"Exchange Rate Volatility", vi:"Sự biến động tỷ giá hối đoái" },
          { en:"Inflationary Pressures", vi:"Áp lực lạm phát" },
          { en:"GDP Growth Rate", vi:"Tốc độ tăng trưởng GDP" },
        ]
      },
      {
        title: "4. Kỹ năng giao tiếp chuyên nghiệp (Soft Skills for RM)",
        icon: "🤝",
        note: "Kỹ năng mềm thiết yếu cho vị trí QHKH",
        items: [
          { en:"Client Relationship Management", vi:"Quản trị quan hệ khách hàng" },
          { en:"Pitching & Negotiation", vi:"Thuyết trình giải pháp tài chính và Đàm phán" },
          { en:"Cross-selling", vi:"Bán chéo sản phẩm", note:"Ví dụ: tư vấn thêm bảo hiểm, thẻ, dịch vụ số" },
          { en:"KYC (Know Your Customer)", vi:"Quy trình thấu hiểu khách hàng để phòng chống rửa tiền" },
        ]
      },
    ]
  },

  // ===================== MODULE 6 =====================
  {
    id: 6,
    title: "Kinh tế học",
    icon: "📈",
    iconBg: "linear-gradient(135deg,#7c3aed,#c084fc)",
    accentColor: "#7c3aed",
    overview: "Kinh tế vĩ mô toàn diện: Sản lượng quốc gia, Tổng cung & Tổng cầu, Chính sách tài khóa, Chính sách tiền tệ, Thị trường ngoại hối và Lạm phát – Thất nghiệp.",
    meta: ["6 học phần","Kinh tế vĩ mô"],
    sections: [
      {
        title: "Học phần 1: Sản lượng quốc gia",
        lessons: [
          { title:"Bài học 1: Giới thiệu chung", items:[] },
          { title:"Bài học 2: Các khái niệm cơ bản", items:[{icon:"📝",text:"GDP, GNP, GNI, NDP và các khái niệm cốt lõi"}] },
          { title:"Bài học 3: Lý thuyết về sản lượng quốc gia", items:[{icon:"🎬",text:"Video: Lý thuyết sản lượng quốc gia"}] },
          { title:"Bài học 4: Phương pháp tính GDP", items:[{icon:"🎬",text:"Video: Phương pháp chi tiêu"},{icon:"🎬",text:"Video: Phương pháp thu nhập"},{icon:"🎬",text:"Video: Phương pháp giá trị gia tăng"},{icon:"✏️",text:"Bài tập tính GDP"}] },
          { title:"Bài học 5: Đo lường sản lượng và mức giá", items:[{icon:"🎬",text:"Video: GDP danh nghĩa vs GDP thực tế"},{icon:"🎬",text:"Video: Chỉ số giá GDP (Deflator)"}] },
          { title:"Bài học 6: Hệ thống kiến thức", items:[] },
        ]
      },
      {
        title: "Học phần 2: Tổng cung, Tổng cầu",
        lessons: [
          { title:"Bài học 1: Giới thiệu chung", items:[] },
          { title:"Bài học 2: Tổng cầu", items:[{icon:"🎬",text:"Video: Khái niệm và các thành phần tổng cầu (AD)"},{icon:"🎬",text:"Video: Các yếu tố dịch chuyển đường AD"}] },
          { title:"Bài học 3: Tổng cung", items:[{icon:"🎬",text:"Video: Tổng cung ngắn hạn (SRAS) và dài hạn (LRAS)"},{icon:"🎬",text:"Video: Các yếu tố dịch chuyển đường AS"}] },
          { title:"Bài học 4: Tác động của Tổng cung & Tổng cầu đến nền kinh tế", items:[{icon:"🎬",text:"Video: Trạng thái cân bằng AD-AS"},{icon:"✏️",text:"Bài tập phân tích AD-AS"}] },
          { title:"Bài học 5: Hệ thống kiến thức", items:[] },
        ]
      },
      {
        title: "Học phần 3: Chính sách tài khóa",
        lessons: [
          { title:"Bài học 1: Giới thiệu chung", items:[] },
          { title:"Bài học 2: Khái quát về đường tổng chi tiêu", items:[{icon:"🎬",text:"Video: Đường tổng chi tiêu (AE)"}] },
          { title:"Bài học 3: Sự biến động của đường tổng chi tiêu", items:[{icon:"🎬",text:"Video: Biến động đường AE và số nhân chi tiêu"}] },
          { title:"Bài học 4: Chính sách tài khóa", items:[{icon:"🎬",text:"Video: Chính sách tài khóa mở rộng"},{icon:"🎬",text:"Video: Chính sách tài khóa thu hẹp"},{icon:"✏️",text:"Bài tập số nhân tài khóa"}] },
          { title:"Bài học 5: Hệ thống kiến thức", items:[] },
        ]
      },
      {
        title: "Học phần 4: Chính sách tiền tệ",
        lessons: [
          { title:"Bài học 1: Giới thiệu chung", items:[] },
          { title:"Bài học 2: Thị trường tiền tệ", items:[{icon:"🎬",text:"Video: Tổng quan thị trường tiền tệ"}] },
          { title:"Bài học 3: Cung tiền", items:[{icon:"🎬",text:"Video: Cung tiền & Hệ số tạo tiền gửi"},{icon:"✏️",text:"Bài tập tính cung tiền"}] },
          { title:"Bài học 4: Cầu tiền tệ", items:[{icon:"🎬",text:"Video: Cầu tiền tệ – Các lý thuyết"}] },
          { title:"Bài học 5: Chính sách tiền tệ", items:[{icon:"🎬",text:"Video: Công cụ CSTT (Lãi suất, Dự trữ bắt buộc, OMO)"},{icon:"✏️",text:"Bài tập phân tích CSTT"}] },
          { title:"Bài học 6: Hệ thống kiến thức", items:[] },
        ]
      },
      {
        title: "Học phần 5: Thị trường ngoại hối",
        lessons: [
          { title:"Bài học 1: Giới thiệu chung", items:[] },
          { title:"Bài học 2: Tỷ giá hối đoái", items:[{icon:"🎬",text:"Video: Khái niệm và phân loại tỷ giá"},{icon:"🎬",text:"Video: Tỷ giá danh nghĩa vs tỷ giá thực"}] },
          { title:"Bài học 3: Thị trường ngoại hối", items:[{icon:"🎬",text:"Video: Cơ chế hoạt động thị trường ngoại hối"}] },
          { title:"Bài học 4: Ảnh hưởng của tỷ giá hối đoái đến nền kinh tế", items:[{icon:"🎬",text:"Video: Tác động tỷ giá đến XNK, lạm phát, GDP"}] },
          { title:"Bài học 5: Cán cân thanh toán quốc tế", items:[{icon:"🎬",text:"Video: Cán cân thanh toán (BOP)"},{icon:"✏️",text:"Bài tập phân tích BOP"}] },
          { title:"Bài học 6: Hệ thống kiến thức", items:[] },
        ]
      },
      {
        title: "Học phần 6: Lạm phát & Thất nghiệp",
        lessons: [
          { title:"Bài học 1: Giới thiệu chung", items:[] },
          { title:"Bài học 2: Khái niệm về Lạm phát", items:[{icon:"🎬",text:"Video: Định nghĩa, phân loại và đo lường lạm phát (CPI)"}] },
          { title:"Bài học 3: Tác động của Lạm phát", items:[{icon:"🎬",text:"Video: Tác động lạm phát đến nền kinh tế và người dân"}] },
          { title:"Bài học 4: Thất nghiệp", items:[{icon:"🎬",text:"Video: Phân loại thất nghiệp"},{icon:"🎬",text:"Video: Đường Phillips – Quan hệ lạm phát & thất nghiệp"},{icon:"✏️",text:"Bài tập phân tích"}] },
          { title:"Bài học 5: Hệ thống kiến thức", items:[] },
        ]
      },
    ]
  },

];
