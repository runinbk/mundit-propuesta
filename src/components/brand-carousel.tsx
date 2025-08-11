"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { useTranslations } from "next-intl";

const brands = [
  { name: "Generic Blocks Brand", logo: "https://placehold.co/200x100.png", hint: "blocks logo" },
  { name: "Adventure Figures", logo: "https://placehold.co/200x100.png", hint: "adventure logo" },
  { name: "Creative Dolls", logo: "https://placehold.co/200x100.png", hint: "dolls logo" },
  { name: "Puzzle Masters", logo: "https://placehold.co/200x100.png", hint: "puzzle logo" },
  { name: "Electronic Toys Co.", logo: "https://placehold.co/200x100.png", hint: "tech toy logo" },
  { name: "Art-a-Roo", logo: "https://placehold.co/200x100.png", hint: "art logo" },
  { name: "Construct-a-World", logo: "https://placehold.co/200x100.png", hint: "construction logo" },
  { name: "Gamer's Guild", logo: "https://placehold.co/200x100.png", hint: "game logo" },
];

export function BrandCarousel() {
  const t = useTranslations('HomePage');

  return (
    <section className="py-12 md:py-16 bg-muted/50 overflow-hidden">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold text-center mb-8 text-secondary font-headline">
          {t('trustedBrands')}
        </h2>
        <div
          className="w-full inline-flex flex-nowrap"
          >
           <ul className="flex items-center justify-center md:justify-start [&_li]:mx-8 [&_img]:max-w-none animate-brand-scroll">
            {brands.map((brand, index) => (
              <li key={`${brand.name}-${index}`}>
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
              </li>
            ))}
          </ul>
           <ul className="flex items-center justify-center md:justify-start [&_li]:mx-8 [&_img]:max-w-none animate-brand-scroll" aria-hidden="true">
            {brands.map((brand, index) => (
              <li key={`${brand.name}-${index}-clone`}>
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
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
