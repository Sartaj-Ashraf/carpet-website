import { Geist, Geist_Mono } from "next/font/google";
import "../../globals.css";
import { AdminHeader } from "@/components/admin/admin-header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Ajaz furnishers Admin Portal",
  description: "Admin dashboard for Ajaz furnishers management",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div className="relative flex">
          <div className="h-[100vh] sticky top-0 z-50">
            <AdminHeader />
          </div>
          <div className="min-h-screen flex flex-col w-full">
            <main className="flex-1 p-4 container mx-auto">{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}
