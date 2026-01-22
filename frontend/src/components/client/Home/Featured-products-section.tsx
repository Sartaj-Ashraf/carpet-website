import { ProductCard } from "@/components/product-card";
import React from "react";

export function FeaturedProductsSection() {
  const featuredProducts = [
    {
      name: "Premium Cotton Double Bedsheet",
      image: "/carpet-featured-product.jpeg",
      category: "Carpets",
      href: "/gallery?page=1&limit=12&type=carpets",
    },
    {
      name: "Velvet Door Curtains",
      image: "/velvet-door-curtains-in-living-room.jpg",
      category: "Curtains",
      href: "/gallery?page=1&limit=12&type=curtains",
    },
    {
      name: "Filled Cushion Set",
      image: "/decorative-filled-cushions.jpg",
      category: "Cushions",
      href: "/gallery?page=1&limit=12&type=cushions",
    },
    {
      name: "Luxury Comforter",
      image: "/luxury-comforter-on-bed.jpg",
      category: "Bedding Sets",
      href: "/gallery?page=1&limit=12&type=bedding",
    },
  ];
  
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8"  data-aos="fade-up" data-aos-delay="300">
      {featuredProducts.map((product) => (
        <ProductCard key={product.name} {...product} />
      ))}
    </div>
  );
}