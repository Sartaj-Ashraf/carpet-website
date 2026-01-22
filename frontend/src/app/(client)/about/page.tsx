import { CategoryBanner } from "@/components/category-banner";

export default function AboutPage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground mb-6 text-balance">
            Dedicated to Comfort, Quality & Style
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
            Ajaz furnishers is a home décor destination where comfort meets
            creativity. We help homeowners find their voice through quality
            furnishings and design.
          </p>
        </div>
      </section>

      {/* Image Banner */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="relative h-[400px] md:h-[500px] overflow-hidden rounded-2xl">
          <img
            src="/about-us-banner-imagejpg.jpg"
            alt="Our Story"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Our Story */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-6">
              Our Story
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Founded with a passion for transforming houses into homes, Ajaz
                furnishers has been serving customers with premium quality home
                furnishing items that blend comfort, style, and affordability.
              </p>
              <p>
                We believe that every home deserves to be a sanctuary. That's
                why we carefully curate our collection to include only the
                finest materials and designs that stand the test of time.
              </p>
              <p>
                From luxurious bedsheets to elegant curtains, from plush
                cushions to stylish floor coverings, every product in our
                catalog is chosen with care to help you create the home of your
                dreams.
              </p>
            </div>
          </div>
          <div className="relative h-[400px] md:h-[500px] overflow-hidden rounded-2xl">
            <img
              src="/about-us-banner-page.jpg"
              alt="Our Products"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-secondary/30 py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-12 text-center">
            What We Stand For
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl text-primary-foreground">✦</span>
              </div>
              <h3 className="font-serif text-xl font-semibold text-foreground mb-4">
                Quality
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                We source only the finest materials to ensure every product
                meets our high standards of excellence.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl text-primary-foreground">✦</span>
              </div>
              <h3 className="font-serif text-xl font-semibold text-foreground mb-4">
                Variety
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                From traditional to contemporary, our diverse collection caters
                to every style and preference.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl text-primary-foreground">✦</span>
              </div>
              <h3 className="font-serif text-xl font-semibold text-foreground mb-4">
                Affordability
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Premium quality shouldn't break the bank. We offer competitive
                prices without compromising on quality.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Soft vs Hard Furnishing */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="container mx-auto py-12 px-6">
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-center mb-10 text-foreground">
            Our Furnishing Categories
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {[
              "Winter Namdas",
              "Quilts",
              "Wall Hangings",
              "Mattress",
              "Bed Covers",
              "Tea Sheets",
              "Dressing Tools",
              "Curtain Tracks",
              "Roman Blinds",
              "Zebra Blinds",
              "Blankets",
              "Floor Blankets",
              "Pillows",
              "Cushions",
              "Cushion Cover",
              "Bed Sheets",
              "Bedding",
              "Towels",
              "Rugs",
              "Foam",
              "Runners",
              "Rubber Matting",
              "PVC",
              "Curtains",
              "Carpets",
              "Carpet Rolls",
              "Wall to Wall",
              "Pray Carpets",
            ].map((category, index) => (
              <div
                key={index}
                className="bg-card hover:bg-background border border-border rounded-2xl p-4 text-center shadow-sm hover:shadow-md transition-all duration-300"
              >
                <p className="text-muted-foreground font-medium text-sm sm:text-base capitalize">
                  {category}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-sm text-muted-foreground">
               Aijaz Furnishers
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 mb-16">
        <CategoryBanner
          title="Ready to transform your home?"
          image="/queen-size-comforter.jpg"
          description="Explore our complete collection and discover the perfect pieces for your space."
          category="bedding"
        />
      </section>
    </main>
  );
}
