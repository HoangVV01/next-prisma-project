import { Button } from "@/components/ui/button"

interface SectionHeaderProps {
  title: string
  showViewMore?: boolean
  redirectTo?: string 
}

export function SectionHeader({ title, showViewMore = true, redirectTo }: SectionHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-6">
      <h2 className="text-xl font-semibold text-sky-700">{title}</h2>
      {showViewMore && redirectTo && (
        <Button
          variant="outline"
          className="text-sky-700 border-sky-700 hover:bg-sky-50 bg-transparent"
          onClick={() => window.location.href = redirectTo} 
        >
          Xem thêm
        </Button>
      )}
    </div>
  )
}
