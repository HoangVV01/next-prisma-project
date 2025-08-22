interface ArticleCardProps {
  title: string
  image: string
  alt: string
}

export function ArticleCard({ title, image, alt }: ArticleCardProps) {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <div className="aspect-video relative">
        <img src={image || "/placeholder.svg"} alt={alt} className="w-full h-full object-cover" />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-medium text-blue-600 hover:text-blue-800 cursor-pointer line-clamp-2">{title}</h3>
      </div>
    </div>
  )
}
