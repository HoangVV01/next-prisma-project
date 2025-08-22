// app/ub-highlight/page.tsx
import Image from "next/image";

const highlights = [
  {
    id: 8,
    title: "REVIEW HOẠT ĐỘNG HỌC TẬP TRÊN UDEMY BUSINESS - SỐ 8",
    period: "Đợt 7 (11/06/2025 - 30/07/2025)",
    content: [
      "Tổng quan tình hình sử dụng tài khoản",
      "Learning Reminders",
      "Giới thiệu một số khóa học mới được cập nhật trên UB",
      "Tổng hợp các khóa học được quan tâm nhiều nhất trên nền tảng UB của VNPAY",
      "Review chi tiết khóa học UB",
      "Giới thiệu các khóa học tiếng Việt trên Udemy Business",
    ],
    image: "/ub-banner.png", // replace with actual image path
  },
  {
    id: 7,
    title: "REVIEW HOẠT ĐỘNG HỌC TẬP TRÊN UDEMY BUSINESS - SỐ 7",
    period: "Đợt 6 (09/05/2025 - 15/06/2025)",
    content: [
      "Tổng quan tình hình sử dụng tài khoản",
      "Udemy Role Play",
      "Giới thiệu một số khóa học mới được cập nhật trên UB",
      "Tổng hợp các khóa học được quan tâm nhiều nhất trên nền tảng UB của VNPAY",
      "Review chi tiết khóa học UB",
      "Giới thiệu các khóa học tiếng Việt trên Udemy Business",
    ],
    image: "/ub-banner.png",
  },
];

export default function UBHighlightPage() {
  return (
    <div className="p-8 space-y-12">
      {highlights.map((item) => (
        <div
          key={item.id}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start"
        >
          {/* Left Image */}
          <div className="relative h-48 md:h-60 w-full">
            <Image
              src={item.image}
              alt={item.title}
              fill
              className="object-contain"
            />
          </div>

          {/* Right Content */}
          <div className="md:col-span-2">
            <h2 className="text-blue-700 font-bold underline text-lg mb-2 hover:text-blue-900 cursor-pointer">
              {item.title}
            </h2>
            <p className="mb-2">
              Để hỗ trợ anh/chị chọn lựa khóa học phù hợp với nhu cầu cá nhân,
              Phòng Nhân sự giới thiệu chuyên mục{" "}
              <span className="font-bold italic">
                Review hoạt động học tập trên Udemy Business
              </span>{" "}
              với các nội dung:
            </p>
            <ul className="list-disc list-inside space-y-1">
              {item.content.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>
            <p className="italic text-gray-600 mt-2">{item.period}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
