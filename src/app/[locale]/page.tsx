import { HeroCarousel } from "@/components/hero-carousel";
import { BrandCarousel } from "@/components/brand-carousel";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";

const featuredProducts = [
  {
    id: '1',
    name: "Colorful Building Block Set",
    brand: "Generic Blocks Brand",
    age: "3-5",
    image: "https://placehold.co/400x400.png",
    hint: "colorful building blocks"
  },
  {
    id: '2',
    name: "Adventure Action Figure",
    brand: "Adventure Figures",
    age: "6-8",
    image: "https://placehold.co/400x400.png",
    hint: "superhero action figure"
  },
  {
    id: '3',
    name: "Creative Princess Doll",
    brand: "Creative Dolls",
    age: "4-7",
    image: "https://placehold.co/400x400.png",
    hint: "elegant princess doll"
  },
  {
    id: '4',
    name: "Remote-Controlled Car",
    brand: "Electronic Toys Co.",
    age: "8+",
    image: "https://placehold.co/400x400.png",
    hint: "red sports car"
  },
];


export default function Home() {
  const t = useTranslations('HomePage');
  return (
    <div className="flex flex-col">
      <HeroCarousel />
      <section className="py-12 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-secondary">{t('newArrivals')}</h2>
            <Button asChild variant="ghost">
              <Link href="/products">
                {t('viewAll')} <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

       <section className="py-12 md:py-24 bg-muted/50">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-secondary mb-4">
            {t('knowMunditoys')}
          </h2>
          <p className="text-muted-foreground mb-8">
            {t('aboutText')}
          </p>
          <Button asChild size="lg">
            <Link href="/about">
              {t('learnMore')}
            </Link>
          </Button>
        </div>
      </section>

      <BrandCarousel />
    </div>
  );
}
