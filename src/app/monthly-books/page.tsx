// app/books/page.tsx
import Image from "next/image";
import Link from "next/link";

const books = [
  {
    id: 1,
    title: "Những Điều Chỉ Khi Chậm Lại Bạn Mới Thấy",
    image: "/books/book1.jpg",
    link: "/books/1",
  },
  {
    id: 2,
    title: "Bắt đầu với câu hỏi Tại sao",
    image: "/books/book2.jpg",
    link: "/books/2",
  },
  {
    id: 3,
    title: "Đừng Lựa Chọn An Nhàn Khi Còn Trẻ",
    image: "/books/book3.jpg",
    link: "/books/3",
  },
  {
    id: 4,
    title: "The Power of Positive Thinking",
    image: "/books/book4.jpg",
    link: "/books/4",
  },
];

export default function BooksPage() {
  return (
    <div className="p-8">
      {/* Header */}
      <h1 className="text-center text-xl md:text-2xl font-bold mb-8 text-gray-800">
        Nơi giới thiệu và review những cuốn sách hay trong tháng
      </h1>

      {/* Book Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {books.map((book) => (
          <div key={book.id} className="flex flex-col items-center text-center">
            {/* Book Image */}
            <div className="relative w-full h-64 md:h-80 overflow-hidden rounded-lg shadow-md">
              <Image
                src={book.image}
                alt={book.title}
                fill
                className="object-cover hover:scale-105 transition-transform"
              />
            </div>

            {/* Title */}
            <Link
              href={book.link}
              className="mt-4 text-blue-700 font-semibold hover:underline"
            >
              {book.title}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
