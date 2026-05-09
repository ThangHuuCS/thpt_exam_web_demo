export const mockExams = [
  {
    id: "thpt-toan-2024",
    title: "Đề Thi Thử THPT Quốc Gia - Môn Toán 2024",
    subject: "Toán",
    duration: 90, // minutes
    questionsCount: 50,
    tags: ["Đề tham khảo", "Cấu trúc 2024"],
  },
  {
    id: "thpt-anh-2024",
    title: "Đề Thi Thử THPT Quốc Gia - Môn Tiếng Anh",
    subject: "Tiếng Anh",
    duration: 60,
    questionsCount: 50,
    tags: ["Sở Hà Nội", "Dễ"],
  }
];

export const mockQuestions = {
  "thpt-toan-2024": [
    {
      id: "q1",
      content: "Cho hàm số y = f(x) có đồ thị là đường cong trong hình bên. Hàm số đã cho nghịch biến trên khoảng nào dưới đây?",
      options: [
        { id: "A", text: "(-1; 1)" },
        { id: "B", text: "(-∞; -1)" },
        { id: "C", text: "(0; 1)" },
        { id: "D", text: "(1; +∞)" }
      ],
      correctAnswer: "C",
      explanation: "Dựa vào đồ thị, ta thấy trên khoảng (0; 1) đồ thị hàm số đi xuống (y' < 0). Do đó hàm số nghịch biến trên khoảng (0; 1)."
    },
    {
      id: "q2",
      content: "Thể tích V của khối chóp có diện tích đáy B và chiều cao h được tính theo công thức nào?",
      options: [
        { id: "A", text: "V = B.h" },
        { id: "B", text: "V = (1/3).B.h" },
        { id: "C", text: "V = 3.B.h" },
        { id: "D", text: "V = (1/2).B.h" }
      ],
      correctAnswer: "B",
      explanation: "Công thức tính thể tích khối chóp cơ bản luôn là V = (1/3) * Diện tích đáy * Chiều cao."
    },
    {
      id: "q3",
      content: "Nghiệm của phương trình log₂(x - 1) = 3 là:",
      options: [
        { id: "A", text: "x = 7" },
        { id: "B", text: "x = 8" },
        { id: "C", text: "x = 9" },
        { id: "D", text: "x = 10" }
      ],
      correctAnswer: "C",
      explanation: "Điều kiện: x - 1 > 0 <=> x > 1. Ta có: log₂(x - 1) = 3 <=> x - 1 = 2³ = 8 <=> x = 9 (thoả mãn)."
    },
    {
      id: "q4",
      content: "Trong không gian Oxyz, cho mặt cầu (S): (x-1)² + (y+2)² + z² = 16. Tâm của mặt cầu (S) có tọa độ là:",
      options: [
        { id: "A", text: "(1; -2; 0)" },
        { id: "B", text: "(-1; 2; 0)" },
        { id: "C", text: "(1; 2; 0)" },
        { id: "D", text: "(-1; -2; 0)" }
      ],
      correctAnswer: "A",
      explanation: "Phương trình mặt cầu dạng (x-a)² + (y-b)² + (z-c)² = R² có tâm I(a; b; c). Do đó, tâm I(1; -2; 0)."
    }
  ]
};
