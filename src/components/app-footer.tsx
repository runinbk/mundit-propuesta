import Link from "next-intl/link";
import { ToyBrick, Twitter, Facebook, Instagram } from "lucide-react";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { useTranslations } from "next-intl";

export function AppFooter() {
  const t = useTranslations("AppFooter");
  const year = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2">
              <ToyBrick className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold font-headline">Munditoys</span>
            </Link>
            <p className="text-sm text-secondary-foreground/80">
              {t('tagline')}
            </p>
            <div className="flex items-center gap-4 mt-4">
              <Link href="#" aria-label="Twitter"><Twitter className="h-6 w-6 hover:text-primary transition-colors" /></Link>
              <Link href="#" aria-label="Facebook"><Facebook className="h-6 w-6 hover:text-primary transition-colors" /></Link>
              <Link href="#" aria-label="Instagram"><Instagram className="h-6 w-6 hover:text-primary transition-colors" /></Link>
            </div>
          </div>
          <div className="md:col-span-2">
            <h3 className="font-semibold mb-4 text-lg">{t('contactUs')}</h3>
            <form className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-secondary-foreground/80">{t('name')}</Label>
                  <Input id="name" placeholder={t('yourName')} className="bg-background/10 border-secondary-foreground/30 text-secondary-foreground placeholder:text-secondary-foreground/60" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-secondary-foreground/80">{t('email')}</Label>
                  <Input id="email" type="email" placeholder={t('yourEmail')} className="bg-background/10 border-secondary-foreground/30 text-secondary-foreground placeholder:text-secondary-foreground/60" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject" className="text-secondary-foreground/80">{t('subject')}</Label>
                <Input id="subject" placeholder={t('subjectPlaceholder')} className="bg-background/10 border-secondary-foreground/30 text-secondary-foreground placeholder:text-secondary-foreground/60" />
              </div>
              <div className="space-y-2">
                 <Label htmlFor="message" className="text-secondary-foreground/80">{t('message')}</Label>
                 <Textarea id="message" placeholder={t('messagePlaceholder')} className="bg-background/10 border-secondary-foreground/30 text-secondary-foreground placeholder:text-secondary-foreground/60" />
              </div>
              <Button type="submit" className="bg-primary hover:bg-primary/90 text-primary-foreground">{t('sendMessage')}</Button>
            </form>
          </div>
          <div>
            <h3 className="font-semibold mb-4 text-lg">{t('quickLinks')}</h3>
            <ul className="space-y-2">
              <li><Link href="/products" className="text-sm hover:text-primary transition-colors">{t('products')}</Link></li>
              <li><Link href="/stores" className="text-sm hover:text-primary transition-colors">{t('stores')}</Link></li>
              <li><Link href="/about" className="text-sm hover:text-primary transition-colors">{t('aboutUs')}</Link></li>
              <li><Link href="#" className="text-sm hover:text-primary transition-colors">{t('faq')}</Link></li>
              <li><Link href="#" className="text-sm hover:text-primary transition-colors">{t('shippingReturns')}</Link></li>
              <li><Link href="#" className="text-sm hover:text-primary transition-colors">{t('privacyPolicy')}</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-secondary-foreground/20 mt-8 pt-6 text-center text-sm text-secondary-foreground/60">
          <p>&copy; {year} Munditoys. {t('copyright')}</p>
        </div>
      </div>
    </footer>
  );
}
