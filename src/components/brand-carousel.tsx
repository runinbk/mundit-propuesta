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
    { name: "Generic Blocks Brand", logo: "/assets/Logos/logo1.PNG", hint: "blocks logo" },
    { name: "Adventure Figures", logo: "/assets/Logos/logo2.PNG", hint: "adventure logo" },
    { name: "Creative Dolls", logo: "/assets/Logos/logo3.PNG", hint: "dolls logo" },
    { name: "Puzzle Masters", logo: "/assets/Logos/logo4.PNG", hint: "puzzle logo" },
    { name: "Electronic Toys Co.", logo: "/assets/Logos/logo1.PNG", hint: "tech toy logo" },
    { name: "Art-a-Roo", logo: "/assets/Logos/logo2.PNG", hint: "art logo" },
    { name: "Construct-a-World", logo: "/assets/Logos/logo3.PNG", hint: "construction logo" },
    { name: "Gamer's Guild", logo: "/assets/Logos/logo4.PNG", hint: "game logo" },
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
