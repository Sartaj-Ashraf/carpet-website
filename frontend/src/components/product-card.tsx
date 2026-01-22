import { ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface ProductCardProps {
  name: string
  image: string
  category: string
  href?: string
}

export function ProductCard({ name, image, category, href }: ProductCardProps) {
  return (
    <Link href={href || ""}>
    <div className="group">
      <div className="relative aspect-square overflow-hidden rounded-lg bg-secondary/20 mb-4">
        <img
          src={image || "/placeholder.svg"}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* <Button
          size="icon"
          className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity rounded-full"
        >
          <ShoppingCart className="h-4 w-4" />
        </Button> */}
      </div>
      <div>
        <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">{category}</p>
        <h3 className="font-medium text-foreground mb-2 text-pretty">{name}</h3>
      </div>
    </div>
    </Link>
  )
}
