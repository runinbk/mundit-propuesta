import { HeroCarousel } from "@/components/hero-carousel";
import { BrandCarousel } from "@/components/brand-carousel";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const featuredProducts = [
  {
    id: '1',
    name: "Dino Explorer Playset",
    brand: "ToyCo",
    age: "3-5",
    image: "https://placehold.co/400x400.png",
    hint: "dinosaur toys"
  },
  {
    id: '2',
    name: "Galactic Starship",
    brand: "CosmoToys",
    age: "6-8",
    image: "https://placehold.co/400x400.png",
    hint: "space ship"
  },
  {
    id: '3',
    name: "Enchanted Castle",
    brand: "FairyTale",
    age: "4-7",
    image: "https://placehold.co/400x400.png",
    hint: "princess castle"
  },
  {
    id: '4',
    name: "Robo-Bot Builder Kit",
    brand: "Innovate",
    age: "8+",
    image: "https://placehold.co/400x400.png",
    hint: "robot kit"
  },
];


export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroCarousel />
      <section className="py-12 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-secondary">New Arrivals</h2>
            <Button asChild variant="ghost">
              <Link href="/products">
                View All <ArrowRight className="ml-2 h-4 w-4" />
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
            Conoce Munditoys
          </h2>
          <p className="text-muted-foreground mb-8">
            En Munditoys, creemos en el poder del juego. Desde 1995, nos hemos dedicado a traer alegría e inspirar la creatividad en niños de todas las edades con una selección curada de los mejores juguetes de todo el mundo.
          </p>
          <Button asChild size="lg">
            <Link href="/about">
              Saber Más
            </Link>
          </Button>
        </div>
      </section>

      <BrandCarousel />
    </div>
  );
}
