import 'aos/dist/aos.css';
import { HeroCarousel } from "@/components/hero-carousel";
import { CategoryBanner } from "@/components/category-banner";
import { ProductCard } from "@/components/product-card";

import { ContactForm } from "@/components/shared/contact-form";
import { ContactInformation } from "@/components/shared/contact-information";
import { contact_background_image } from "@/assets";
import { CategorySection } from "@/components/client/Home/category-section";
import Link from "next/link";
import { FeaturedProductsSection } from "@/components/client/Home/Featured-products-section";

export default function HomePage() {
  return (
    <main>
      {/* Hero Carousel */}
      <div data-aos="fade-up">
        <HeroCarousel />
      </div>

      {/* Introduction */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24" data-aos="fade-up">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold primary-foreground mb-6 text-balance">
            Welcome to a new dimension of home décor
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
            Ajaz furnishers blends intricate design with premium materials to transform your home and awaken your senses. Discover comfort, variety, and affordability in every piece.
          </p>
        </div>
      </section>

      {/* Category Highlights */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-4" data-aos="fade-up">
        <div className="flex items-center justify-between mb-12" data-aos="fade-up" data-aos-delay="100">
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground">
            Top Categories
          </h2>
          <Link href="/gallery" className="text-[1rem]" data-aos="fade-up" data-aos-delay="200">
            View All
          </Link>
        </div>
        <div >
          <CategorySection />
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24" data-aos="fade-up">
        <div className="flex items-center justify-between mb-12" data-aos="fade-up" data-aos-delay="100">
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground">
            Featured Products
          </h2>
          <Link href="/gallery" className="text-[1rem]" data-aos="fade-up" data-aos-delay="200">
            View All
          </Link>
        </div>
        <div>
          <FeaturedProductsSection />
        </div>
      </section>

      <section
        id="carpets"
        className="container mx-auto px-4 sm:px-6 lg:px-8 py-12"
        data-aos="fade-up"
      >
        <CategoryBanner
          title="Carpets Collection"
          image="/carpet-category-banner-image.jpeg"
          description="Experience ultimate comfort with our premium capets, round carpets, and many more."
          category="carpets"
        />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mt-8">
          <ProductCard
            name="Premium Traditional Carpet"
            image="/carpet-product-image.jpeg"
            category="carpets"
            href="/gallery?page=1&limit=12&type=carpets"
            data-aos="fade-up"
            data-aos-delay="50"
          />
          <ProductCard
            name="Elegant Round Carpet with Classic Motifs"
            image="/round-carpet-product-image.jpeg"
            category="carpets"
            href="/gallery?page=1&limit=12&type=carpets"
            data-aos="fade-up"
            data-aos-delay="100"
          />
          <ProductCard
            name="Masjid Prayer Carpets with Arch Patterns"
            image="/masjid-carpets-product-image.jpeg"
            category="carpets"
            href="/gallery?page=1&limit=12&type=carpets"
            data-aos="fade-up"
            data-aos-delay="150"
          />
          <ProductCard
            name="Premium Decorative Carpet"
            image="/carpet-product-image-2.jpeg"
            category="carpets"
            href="/gallery?page=1&limit=12&type=carpets"
            data-aos="fade-up"
            data-aos-delay="200"
          />
        </div>
      </section>

      {/* Bedding Category Banner */}
      <section
        id="bedding"
        className="container mx-auto px-4 sm:px-6 lg:px-8 py-12"
        data-aos="fade-up"
      >
        <CategoryBanner
          title="Bedding Collection"
          image="/luxury-bedroom-with-premium-bedding.jpg"
          description="Experience ultimate comfort with our premium bedsheets, comforters, and bedding sets."
          category="Carpets"
        />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mt-8">
          <ProductCard
            name="Double Bedsheet Set"
            image="/double-bedsheet-with-pillows.jpg"
            category="Bedding"
            href="/gallery?page=1&limit=12&type=bedding"
            data-aos="fade-up"
            data-aos-delay="50"
          />
          <ProductCard
            name="Single Bedsheet"
            image="/single-bedsheet-colorful.jpg"
            category="Bedding"
            href="/gallery?page=1&limit=12&type=bedding"
            data-aos="fade-up"
            data-aos-delay="100"
          />
          <ProductCard
            name="Pillow Covers Set"
            image="/decorative-pillow-covers.jpg"
            category="Bedding"
            href="/gallery?page=1&limit=12&type=bedding"
            data-aos="fade-up"
            data-aos-delay="150"
          />
          <ProductCard
            name="Comforter Queen Size"
            image="/queen-size-comforter.jpg"
            category="Bedding"
            href="/gallery?page=1&limit=12&type=bedding"
            data-aos="fade-up"
            data-aos-delay="200"
          />
        </div>
      </section>

      {/* Curtains Category Banner */}
      <section
        id="curtains"
        className="container mx-auto px-4 sm:px-6 lg:px-8 py-12"
        data-aos="fade-up"
      >
        <CategoryBanner
          title="Curtains & Drapes"
          image="/Cushions-drapes.png"
          description="Frame your windows with style. Explore our collection of drapes and window curtains."
          category="curtains"
        />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mt-8">
          <ProductCard
            name="Multicolour Embroidered Curtain Set"
            image="/curtains-product-image.jpeg"
            category="curtains"
            href="/gallery?page=1&limit=12&type=curtains"
            data-aos="fade-up"
            data-aos-delay="50"
          />
          <ProductCard
            name="Floral Pattern Single Curtain"
            image="/curtains-product-image-3.jpeg"
            category="curtains"
            href="/gallery?page=1&limit=12&type=curtains"
            data-aos="fade-up"
            data-aos-delay="100"
          />
          <ProductCard
            name="Embroidered Curtain Panel"
            image="/curtains-product-image-4.jpeg"
            category="curtains"
            href="/gallery?page=1&limit=12&type=curtains"
            data-aos="fade-up"
            data-aos-delay="150"
          />
          <ProductCard
            name="Designer Comforter"
            image="/curtains-product-image-2.jpeg"
            category="curtains"
            href="/gallery?page=1&limit=12&type=curtains"
            data-aos="fade-up"
            data-aos-delay="200"
          />
        </div>
      </section>

      {/* Testimonial */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24" data-aos="fade-up">
        <div className="max-w-3xl mx-auto text-center">
          <p className="font-serif text-2xl md:text-3xl text-foreground mb-6 italic text-balance">
            "Playful, vibrant, and bizarrely compelling"
          </p>
          <p className="text-sm text-muted-foreground uppercase tracking-wide">
            - Ajaz furnishers
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <div
        className="relative inset-0 z-0 "
        style={{
          backgroundImage: `url(${contact_background_image.src})`,
          backgroundAttachment: "fixed",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
        data-aos="fade"
      >
        <div className="absolute inset-0 bg-black/10 z-3"> </div>
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 mb-16 relative z-50">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 relative z-50">
            {/* Contact Form */}
            <div className="bg-white/90 backdrop-blur-md shadow-lg rounded-2xl p-8" data-aos="fade-up">
              <ContactForm />
            </div>

            {/* Contact Information */}
            <div className="bg-white/90 backdrop-blur-md shadow-lg rounded-2xl p-8" data-aos="fade-up">
              <ContactInformation />
            </div>
          </div>
        </section>
      </div>

      {/* Interactive Map Placeholder */}
      <section className="mb-12 container mx-auto px-4 sm:px-6 lg:px-8 py-12" data-aos="fade-up">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-6" data-aos="fade-down">
          Find our store
        </h2>
        <div className="relative w-full  bg-gray-200 rounded-xl overflow-hidden shadow-md flex items-center justify-center text-gray-600 text-lg border border-gray-100" data-aos="zoom-in">
          <div className="mapouter">
            <div className="gmap_canvas">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d20295.908767298486!2d74.80694985307365!3d34.07810096992978!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38e1852d1844b891%3A0xde0b5274f900db3c!2sAijaz%20Furnishers!5e0!3m2!1sen!2sin!4v1760437472869!5m2!1sen!2sin"
                width="100%"
                height="400"
                allowFullScreen
                loading="lazy"
                title="Google map location of the shop"
              ></iframe>
            </div>
            <style>
              {`.mapouter{position:relative;text-align:right;width:100%;height:400px;}.gmap_canvas {overflow:hidden;background:none!important;width:100%;height:400px;}.gmap_iframe {height:400px!important;}`}
            </style>
          </div>
          <span className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 p-4 bg-white bg-opacity-80 rounded-md">
            Interactive Map
          </span>
        </div>
      </section>
    </main>
  );
}
