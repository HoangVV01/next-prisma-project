'use client'

import Image from "next/image"
import { ChevronDown, Search } from "lucide-react"
import { useRouter } from "next/navigation";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export function Header() {
  const router = useRouter();

  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <Image src="vnpay_logo.svg" alt='' className="h-8 w-auto" width={32} height={32} />
            <span className="text-xl text-gray-900">VNPAY Training</span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <a onClick={() => router.push("/")} className="text-gray-700 text-sm pt-0 hover:text-blue-600">
              Trang chủ
            </a>
            <div className="relative">
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 cursor-pointer text-sm">
                  <span onClick={() => router.push("/training-news")}>Bản tin đào tạo tháng</span>
                  <ChevronDown className="h-4 w-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-48">
                  <DropdownMenuItem onClick={() => router.push("/training-news/option1")}>Option 1</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.push("/training-news/option2")}>Option 2</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 cursor-pointer text-sm">
                <span onClick={() => router.push("/one-minute-skills")}>1-Minute Skills</span>
                <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-48">
                <DropdownMenuItem onClick={() => router.push("/one-minute-skills/option1")}>Option 1</DropdownMenuItem>
                <DropdownMenuItem onClick={() => router.push("/one-minute-skills/option2")}>Option 2</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 cursor-pointer text-sm">
                <span onClick={() => router.push("/friday-share")}>Friday Share</span>
                <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-48">
                <DropdownMenuItem onClick={() => router.push("/friday-share/option1")}>Option 1</DropdownMenuItem>
                <DropdownMenuItem onClick={() => router.push("/friday-share/option2")}>Option 2</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 cursor-pointer text-sm">
                <span onClick={() => router.push("/ub-highlight")}>UB Highlight</span>
                <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-48">
                <DropdownMenuItem onClick={() => router.push("/ub-highlight/option1")}>Option 1</DropdownMenuItem>
                <DropdownMenuItem onClick={() => router.push("/ub-highlight/option2")}>Option 2</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <a onClick={() => router.push("/monthly-books")} className="text-gray-700 hover:text-blue-600 text-sm">
              Sách hay trong tháng
            </a>
            <div className="relative">
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 cursor-pointer text-sm">
                  <span>Thêm</span>
                  <ChevronDown className="h-4 w-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-48">
                  <DropdownMenuItem onClick={() => router.push("/news")}>Tin tức - Sự kiện</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.push("/courses")}>Khóa học</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </nav>

          {/* Search */}
          <div className="flex items-center">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
        </div>
      </div>
    </header>
  )
}
