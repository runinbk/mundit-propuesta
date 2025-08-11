"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";

export function HeroCarousel() {
    const t = useTranslations("HeroCarousel");
    const plugin = React.useRef(
        Autoplay({ delay: 7000, stopOnInteraction: true })
    );

    const slides = [
      {
        image: "/assets/Portadas/portada1.png",
        hint: "happy children playing",
        title: t('slide1Title'),
        subtitle: t('slide1Subtitle'),
        buttonText: t('slide1Button'),
        href: "/products?category=new",
      },
      {
        image: "/assets/Portadas/portada2.png",
        hint: "family playing board game",
        title: t('slide2Title'),
        subtitle: t('slide2Subtitle'),
        buttonText: t('slide2Button'),
        href: "/products?sale=true",
      },
      {
        image: "/assets/Portadas/portada3.png",
        hint: "child building robot",
        title: t('slide3Title'),
        subtitle: t('slide3Subtitle'),
        buttonText: t('slide3Button'),
        href: "/products?category=educational",
      },
      {
        image: "/assets/Portadas/portada4.png",
        hint: "child building robot",
        title: t('slide3Title'),
        subtitle: t('slide3Subtitle'),
        buttonText: t('slide3Button'),
        href: "/products?category=educational",
      },
      {
        image: "/assets/Portadas/portada5.png",
        hint: "child building robot",
        title: t('slide3Title'),
        subtitle: t('slide3Subtitle'),
        buttonText: t('slide3Button'),
        href: "/products?category=educational",
      },
    ];

  return (
    <section className="w-full">
      <Carousel 
        plugins={[plugin.current]}
        className="w-full" 
        opts={{ loop: true }}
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
