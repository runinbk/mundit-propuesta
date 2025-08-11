"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { useTranslations } from "next-intl";

const brands = [
  { name: "ToyCo", logo: "https://placehold.co/200x100.png", hint: "company logo" },
  { name: "CosmoToys", logo: "https://placehold.co/200x100.png", hint: "toy brand" },
  { name: "FairyTale", logo: "https://placehold.co/200x100.png", hint: "playful logo" },
  { name: "Innovate", logo: "https://placehold.co/200x100.png", hint: "tech logo" },
  { name: "PuzzleMe", logo: "https://placehold.co/200x100.png", hint: "logo puzzle" },
  { name: "ArtFun", logo: "https://placehold.co/200x100.png", hint: "arts crafts" },
  { name: "BuildIt", logo: "https://placehold.co/200x100.png", hint: "construction logo" },
  { name: "GameTime", logo: "https://placehold.co/200x100.png", hint: "board game" },
];

export function BrandCarousel() {
  const t = useTranslations('HomePage');

  return (
    <section className="py-12 md:py-16 bg-muted/50">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold text-center mb-8 text-secondary font-headline">
          {t('trustedBrands')}
        </h2>
        <Carousel
           plugins={[
            Autoplay({
              delay: 0,
              stopOnInteraction: false,
              stopOnMouseEnter: false,
            }),
          ]}
          className="w-full"
          opts={{
            align: "start",
            loop: true,
          }}
        >
          <CarouselContent className="-ml-4 animate-brand-scroll">
            {brands.concat(brands).map((brand, index) => ( // Duplicate for seamless loop
              <CarouselItem key={index} className="pl-4 basis-1/3 sm:basis-1/4 md:basis-1/5 lg:basis-1/6">
                <Link
                  href={`/products?brand=${encodeURIComponent(brand.name)}`}
                  className="group"
                  aria-label={`Shop ${brand.name} products`}
                >
                  <div className="p-4 bg-background rounded-lg flex justify-center items-center h-24 aspect-video grayscale opacity-60 transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100 group-hover:shadow-md">
                    <Image
                      src={brand.logo}
                      alt={`${brand.name} logo`}
                      width={150}
                      height={75}
                      className="object-contain"
                      data-ai-hint={brand.hint}
                    />
                  </div>
                </Link>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
}
