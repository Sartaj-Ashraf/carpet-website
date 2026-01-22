import { CategoryCard } from "@/components/category-card";

export function CategorySection() {
  const categories = [
    {
      title: "Carpets",
      image: "/carpat-category-new-image.jpg",
      typeParam: "carpets",
    },
    {
      title: "Beddings",
      image: "/beddings_category_image.jpeg",
      typeParam: "bedding",
    },
    {
      title: "Cushions",
      image: "/cusion-category-card.avif",
      typeParam: "cushions",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 " data-aos="fade-up" data-aos-delay="300">
      {categories.map(({ title, image, typeParam }) => (
        <CategoryCard
          key={title}
          title={title}
          image={image}
          href={`/gallery?page=1&limit=12&type=${typeParam}`}
        />
      ))}
    </div>
  );
}
