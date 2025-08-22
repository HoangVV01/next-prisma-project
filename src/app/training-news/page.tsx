"use client"
import Image from "next/image"
import Link from "next/link"
import {useEffect, useState} from "react";
import type { ContentsItem } from "../types/content"; 

export default function TrainingNewsPage() {
  const [newsItems, setNewsItems] = useState<ContentsItem[]>([]);

  useEffect(() => {
    fetch("/api/contents")
      .then((res) => res.json())
      .then((data: ContentsItem[]) => setNewsItems(Array.isArray(data) ? data : []))
      .catch(() => setNewsItems([]));
  }, []);

  return (
    <div>
      {/* Top Rectangle Banner */}
      <div className="w-full bg-gray-800 text-white py-6 text-center text-lg font-semibold">
        Bản tin đào tạo, nơi tổng hợp các chương trình đào tạo đã, đang và sắp
        triển khai tại VNPAY
      </div>

      {/* Grid of Items */}
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {newsItems.filter((item) => item.type == 'TRAINING').map((item) => (
            <div key={item.id} className="flex flex-col items-center">
              <Link href={`/training-news/${item.id}`} className="block">
                <Image
                  src={item.url}
                  alt={item.title}
                  width={300}
                  height={300}
                  className="rounded-lg shadow-md"
                />
              </Link>
              <p className="mt-2 text-sm text-gray-700">{item.title}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}