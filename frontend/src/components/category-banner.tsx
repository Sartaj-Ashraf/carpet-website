import Link from "next/link"

interface CategoryBannerProps {
  title: string
  image: string
  description?: string
  category: string
}

export function CategoryBanner({ title, image, description, category }: CategoryBannerProps) {
  // Create URL with query parameters
  const categoryUrl = `/gallery?page=1&limit=12&type=${encodeURIComponent(category)}`;
  
  return (
    <Link href={categoryUrl}>
      <div className="relative h-[300px] md:h-[400px] overflow-hidden rounded-2xl bg-secondary/20 cursor-pointer group">
        <img 
          src={image || "/placeholder.svg"} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/70 via-foreground/40 to-transparent" />
        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold text-background mb-4 max-w-2xl text-balance">
              {title}
            </h2>
            {description && (
              <p className="text-lg text-background/90 max-w-xl leading-relaxed text-pretty">
                {description}
              </p>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}