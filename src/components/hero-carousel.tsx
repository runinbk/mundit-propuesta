"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import Autoplay from "embla-carousel-autoplay";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";

const slides = [
  {
    image: "https://placehold.co/1200x600.png",
    hint: "children playing toys",
    title: "Unleash Their Imagination",
    subtitle: "Discover our new collection of creative toys.",
    buttonText: "Shop New Arrivals",
    href: "/products?category=new",
  },
  {
    image: "https://placehold.co/1200x600.png",
    hint: "building blocks colorful",
    title: "Summer Sale is Here!",
    subtitle: "Up to 40% off on selected items.",
    buttonText: "Explore Deals",
    href: "/products?sale=true",
  },
  {
    image: "https://placehold.co/1200x600.png",
    hint: "kids science kit",
    title: "Learn & Play",
    subtitle: "Educational toys that make learning fun.",
    buttonText: "Discover More",
    href: "/products?category=educational",
  },
];

export function HeroCarousel() {
    const plugin = React.useRef(
        Autoplay({ delay: 15000, stopOnInteraction: true, stopOnLastSnap: true })
    );

  return (
    <section className="w-full">
      <Carousel 
        plugins={[plugin.current]}
        className="w-full" 
        opts={{ loop: false }}
        onMouseEnter={plugin.current.stop}
        onMouseLeave={plugin.current.reset}
       >
        <CarouselContent>
          {slides.map((slide, index) => (
            <CarouselItem key={index}>
              <div className="relative h-[400px] md:h-[500px] lg:h-[600px]">
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  className="object-cover"
                  data-ai-hint={slide.hint}
                  priority={index === 0}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute inset-0 flex flex-col items-center justify-end text-center p-8 text-white">
                  <h2 className="text-3xl md:text-5xl font-bold font-headline mb-2">
                    {slide.title}
                  </h2>
                  <p className="text-lg md:text-xl mb-6 max-w-2xl">
                    {slide.subtitle}
                  </p>
                  <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                    <Link href={slide.href}>{slide.buttonText}</Link>
                  </Button>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 hidden md:inline-flex" />
        <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 hidden md:inline-flex" />
      </Carousel>
    </section>
  );
}
