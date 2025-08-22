"use client";
import Image from "next/image";
import Link from "next/link";

const trainings = [
  {
    id: 1,
    title: "Hướng dẫn sử dụng Gen AI hiệu quả",
    image: "",
    description:
      "Nội dung khóa đào tạo Hướng dẫn sử dụng Gen AI hiệu quả bao gồm các phần sau:",
    points: [
      "Lợi ích của việc sử dụng Generative AI trong công việc",
      "Biện pháp phòng tránh rò rỉ thông tin khi sử dụng Generative AI",
      "Hướng dẫn sử dụng Generative AI hiệu quả",
    ],
    link: "/training/1",
  },
  {
    id: 2,
    title: "Hướng dẫn sử dụng ChatGPT Plus và Team",
    image: "",
    description:
      "Nội dung khóa đào tạo Hướng dẫn sử dụng ChatGPT Plus và Team bao gồm các phần sau:",
    points: [
      "Biện pháp phòng tránh rò rỉ thông tin khi sử dụng ChatGPT Plus và Team",
      "Hướng dẫn sử dụng tài khoản ChatGPT Plus và Team hiệu quả",
      "Hướng dẫn xuất và nộp hóa đơn về Phòng Hành chính hằng tháng",
    ],
    link: "/training/2",
  },
];

export default function TrainingPage() {
  return (
    <div className="p-8 space-y-12">
      {trainings.map((item) => (
        <div key={item.id} className="border-b pb-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          {/* Image */}
          <div className="relative w-full h-64 md:h-72 rounded-lg overflow-hidden shadow-md">
            <Image
              src={item.image}
              alt={item.title}
              fill
              className="object-cover"
            />
          </div>

          {/* Content */}
          <div>
            <Link
              href={item.link}
              className="text-blue-700 font-semibold hover:underline text-lg"
            >
              {item.title}
            </Link>
            <p className="mt-2 text-gray-700">{item.description}</p>
            <ul className="list-disc pl-5 mt-2 text-gray-600 space-y-1">
              {item.points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}
