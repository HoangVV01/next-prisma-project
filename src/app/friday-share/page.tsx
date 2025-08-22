"use client"
import { useEffect, useState } from "react";
import type { ContentsItem } from "../types/content";

export default function FridaySharePage() {
  const [newsItems, setNewsItems] = useState<ContentsItem[]>([]);

  useEffect(() => {
    fetch("/api/contents")
      .then((res) => res.json())
      .then((data: ContentsItem[]) => setNewsItems(Array.isArray(data) ? data : []))
      .catch(() => setNewsItems([]));
  }, []);

  return (
    <div className="w-full">
      {/* Banner */}
      <section className="bg-gray-800 text-white p-8 text-center">
        <h2 className="text-lg font-bold">
          Chuyên mục <span className="italic">Friday Share</span>{" "}
          do phòng Nhân sự sản xuất
        </h2>
        <p className="mt-2 max-w-3xl mx-auto">
          Lần đầu ra mắt tại <span className="font-bold">VNPAY</span> với mục
          tiêu trở thành kênh chia sẻ các kiến thức, những tips hay giúp cải
          thiện kỹ năng, góp phần nâng cao năng suất làm việc. Mời VNPAYers cùng
          đón đọc các số <span className="font-bold">Friday Share</span> tại đây
          nhé!
        </p>
      </section>

      {/* Links Section */}
      <section className="p-8 space-y-2">
      {newsItems.filter((item) => item.type == 'FRIDAYSHARE').map((item, i) => (
        <a
          key={i}
          className="block underline hover:text-blue-600"
        >
          {item.title}
        </a>
      ))}
      </section>
    </div>
  );
}
