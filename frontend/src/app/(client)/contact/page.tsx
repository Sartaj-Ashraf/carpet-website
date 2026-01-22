import { ContactPage } from "@/components/client/contact-page";
export const metadata = {
  title: "Ajaz furnishers - Premium Home Furnishing & Furniture 2025",
  description:
    "Discover Ajaz furnishers’s wide range of home furnishing, décor, and furniture collections. From curtains, cushions, and bedsheets to premium sofas, beds, and dining sets – style your home with elegance and comfort.",
  keywords: [
    "home furnishing",
    "furniture",
    "home décor",
    "curtains",
    "bedsheets",
    "cushion covers",
    "sofa sets",
    "dining tables",
    "wardrobes",
    "premium furniture",
    "home interior",
    "modern furniture",
    "Ajaz furnishers",
    "living room furniture",
    "bedroom furniture",
    "home textiles",
    "interior design accessories",
    "home furnishing store near me",
    "stylish furniture",
    "affordable furnishing",
  ],
  openGraph: {
    title: "Ajaz furnishers - Premium Home Furnishing & Furniture",
    description:
      "Explore Ajaz furnishers’s exclusive collection of furniture and home décor items. From modern to classic styles, upgrade your interiors with elegance and comfort.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    title: "Ajaz furnishers - Premium Home Furnishing & Furniture",
    description:
      "Shop from Ajaz furnishers’s wide range of home décor, textiles, and furniture. Create the perfect living space with our elegant and stylish designs.",
    card: "summary_large_image",
  },
};

export default async function ContactsPage() {
  return (
    <div className="">
      <ContactPage />
    </div>
  );
}
