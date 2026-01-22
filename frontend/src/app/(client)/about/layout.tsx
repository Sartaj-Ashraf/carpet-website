export const metadata = {
    title:
      "About Ajaz Furnishers - Home Furnishing Store | Curtains, Carpets, Bedding & Decor ",
    description:
      "Discover premium home furnishing solutions at Aijaz Furnishers. Explore a wide range of carpets, curtains, bedding, cushions, blinds, and decor essentials. Bring comfort, style, and quality craftsmanship to your living spaces with our curated furnishing collection.",
    keywords: [
      "home furnishing store near me",
      "curtains and blinds",
      "carpets and rugs",
      "bedding and bedsheets",
      "furniture accessories",
      "interior decor store",
      "cushions and covers",
      "foam and mattresses",
      "window curtains",
      "roman blinds",
      "zebra blinds",
      "floor coverings",
      "rugs and runners",
      "soft furnishings",
      "hard furnishings",
      "wall hangings",
      "furnishing shop near me",
      "Aijaz Furnishers",
      "home decor Kashmir",
      "custom furnishing solutions",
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
