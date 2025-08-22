"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { ContentsItem } from "../types/content";

export default function NewsPage() {
  const [newsItems, setNewsItems] = useState<ContentsItem[]>([]);

  useEffect(() => {
    fetch("/api/contents")
      .then((res) => res.json())
      .then((data: ContentsItem[]) => setNewsItems(Array.isArray(data) ? data : []))
      .catch(() => setNewsItems([]));
  }, []);

  const news = newsItems.filter((item) => item.type === "NEWS").slice(0, 2);
  return (
    <div className="p-8 space-y-10">
      {news.map((item) => (
        <div
          key={item.id}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center"
        >
          {/* Image */}
          <div className="relative w-full h-64 md:h-72 rounded-lg overflow-hidden shadow-md">
            <Image
              src={item.url}
              alt={item.title}
              fill
              className="object-cover hover:scale-105 transition-transform"
            />
          </div>

          {/* Content */}
          <div>
            <Link
              href=""
              className="text-blue-700 font-semibold hover:underline text-lg"
            >
              {item.title}
            </Link>
            <p className="mt-2 text-gray-700 leading-relaxed">
              {item.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
