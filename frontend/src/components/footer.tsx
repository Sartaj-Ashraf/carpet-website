import Link from "next/link";
import { Instagram, Facebook, Twitter, UserPlus } from "lucide-react";
import { main_logo_transparent } from "@/assets";
import { contactOptions } from "@/utils/contants";

export function Footer() {
  return (
    <footer className="bg-secondary/20 border-t border-border ">
      <div className="container mx-auto px-6 py-2 md:py-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 md:gap-12">
          {/* Brand and Description */}
          <Link href="/" className="flex items-center gap-4 shrink-0">
            <img
              src={main_logo_transparent.src}
              alt="Ajaz furnishers Logo"
              width={150}
              height={150}
              className="object-contain"
            />
            <span className="sr-only">Ajaz furnishers Home</span>
          </Link>
          <p className="text-sm text-accent-foreground max-w-md leading-relaxed">
            We dream up products that seamlessly connect to the home. Transform
            your living spaces with comfort, variety, and affordability.
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-start md:items-center gap-4">

          <nav aria-label="Social media links" className="mr-10 flex items-center gap-2">
            <Link
              href={contactOptions.instagram_link}
              aria-label="Instagram"
              target="_blank"
              className="text-muted-foreground hover:text-foreground transition-colors duration-300"
            >
              <Instagram className="h-6 w-6" />
            </Link>
            <Link
              href={"/auth/login"}
              aria-label="Instagram"
              target="_blank"
              className="text-muted-foreground hover:text-foreground transition-colors duration-300"
            >
              <UserPlus className="h-6 w-6" />
            </Link>
          </nav>
          <p className="text-xs text-accent-foreground select-none">
            © 2025 Ajaz furnishers. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
