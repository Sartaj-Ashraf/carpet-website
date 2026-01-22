export const metadata = {
    title:
      "Gallery | Aijaz Furnishers - Home Furnishing Store | Curtains, Carpets, Bedding & Decor",
    description:
      "Discover premium home furnishing solutions at Aijaz Furnishers. Explore a wide range of carpets, curtains, bedding, cushions, blinds, and decor essentials. Bring comfort, style, and quality craftsmanship to your living spaces with our curated furnishing collection.",
    keywords: [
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
    ],
    openGraph: {
      title:
        "Aijaz Furnishers - Premium Home Furnishing Store | Curtains, Carpets & Bedding",
      description:
        "Transform your home with Aijaz Furnishers. From luxurious carpets and elegant curtains to cozy bedding and custom furnishings — find everything you need to style your space beautifully.",
      type: "website",
      locale: "en_US",
    },
    twitter: {
      title:
        "Aijaz Furnishers - Premium Curtains, Carpets & Home Decor Store",
      description:
        "Upgrade your home with Aijaz Furnishers. Explore stylish curtains, carpets, cushions, and custom furnishings crafted with quality and care for your living spaces.",
      card: "summary_large_image",
    },
  };
  

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
      >
        <div className="">
          <main className="">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
