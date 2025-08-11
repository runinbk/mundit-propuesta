import Link from "next/link";
import { ToyBrick, Twitter, Facebook, Instagram } from "lucide-react";

export function AppFooter() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2">
              <ToyBrick className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold font-headline">Munditoys</span>
            </Link>
            <p className="text-sm text-secondary-foreground/80">
              Your world of fun and imagination.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/products" className="text-sm hover:text-primary transition-colors">Products</Link></li>
              <li><Link href="/stores" className="text-sm hover:text-primary transition-colors">Store Locator</Link></li>
              <li><Link href="#" className="text-sm hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="#" className="text-sm hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Customer Service</h3>
            <ul className="space-y-2">
              <li><Link href="#" className="text-sm hover:text-primary transition-colors">FAQ</Link></li>
              <li><Link href="#" className="text-sm hover:text-primary transition-colors">Shipping & Returns</Link></li>
              <li><Link href="#" className="text-sm hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="text-sm hover:text-primary transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Follow Us</h3>
            <div className="flex items-center gap-4">
              <Link href="#" aria-label="Twitter"><Twitter className="h-6 w-6 hover:text-primary transition-colors" /></Link>
              <Link href="#" aria-label="Facebook"><Facebook className="h-6 w-6 hover:text-primary transition-colors" /></Link>
              <Link href="#" aria-label="Instagram"><Instagram className="h-6 w-6 hover:text-primary transition-colors" /></Link>
            </div>
          </div>
        </div>
        <div className="border-t border-secondary-foreground/20 mt-8 pt-6 text-center text-sm text-secondary-foreground/60">
          <p>&copy; {new Date().getFullYear()} Munditoys. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
