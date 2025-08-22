"use client";
import { useEffect, useState } from "react";
import type { ContentsItem } from "../types/content";

export default function OneMinuteSkillsPage() {
  const [newsItems, setNewsItems] = useState<ContentsItem[]>([]);

  useEffect(() => {
    fetch("/api/contents")
      .then((res) => res.json())
      .then((data: ContentsItem[]) => setNewsItems(Array.isArray(data) ? data : []))
      .catch(() => setNewsItems([]));
  }, []);

  return (
    <div className="w-full">
      {/* Top Section */}
      <section className="bg-gray-800 text-white p-8">
        <h2 className="text-lg font-bold mb-2">
          Chuyên mục <span className="italic">1-Minute Skills</span> - Học 1 Phút, Cải Thiện Tức Thì
        </h2>
        <p className="mb-4">do Bộ phận Đào tạo - Phòng Nhân sự sản xuất có gì đặc biệt?</p>

        <ul className="space-y-2 text-base">
          <li className="flex items-start">
            <span className="text-purple-400 mr-2">✔</span>
            Kiến thức cô đọng, dễ hiểu – Không lan man, đi thẳng vào vấn đề!
          </li>
          <li className="flex items-start">
            <span className="text-purple-400 mr-2">✔</span>
            Tiết kiệm thời gian – Chỉ 1 phút để học, nhưng hiệu quả dài lâu.
          </li>
          <li className="flex items-start">
            <span className="text-purple-400 mr-2">✔</span>
            Ứng dụng ngay vào thực tế – Các kỹ năng, công cụ giúp công việc trở nên dễ dàng hơn
          </li>
          <li className="flex items-start">
            <span className="text-purple-400 mr-2">✔</span>
            Hình thành thói quen học tập liên tục – Một chút mỗi tuần, năng suất tăng dần theo thời gian
          </li>
        </ul>

        <p className="mt-4">VNPAYers cùng theo dõi tại đây nhé!</p>
      </section>

      {/* Content Section */}
      <section className="p-8">
        <h3 className="text-xl font-bold mb-4">Kỹ năng thuyết trình</h3>
        <ul className="space-y-2 text-gray-800">
          <ul className="space-y-2 text-gray-800">
            {newsItems.filter((item) => item.type == "MINUTE").map((item) => (
              <li key={item.id}>
                <a className="underline hover:text-blue-600">
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
        </ul>
      </section>
    </div>
  );
}
