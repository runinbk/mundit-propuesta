"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Button } from "./ui/button";

const filterData = {
  categories: ["Action Figures", "Building Sets", "Dolls & Accessories", "Educational", "Arts & Crafts", "Vehicles", "Puzzles", "Games"],
  ageRanges: ["0-2", "3-5", "6-8", "8+"],
  brands: ["ToyCo", "CosmoToys", "FairyTale", "Innovate", "PuzzleMe", "ArtFun", "BuildIt", "GameTime"],
  characters: ["Dinosaurs", "Space", "Princess", "Robots", "Construction"],
};

export function ProductFilters() {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const createQueryString = useCallback(
        (name: string, value: string) => {
            const params = new URLSearchParams(searchParams.toString());
            const currentValues = params.getAll(name);

            if (currentValues.includes(value)) {
                params.delete(name);
                currentValues.filter(v => v !== value).forEach(v => params.append(name, v));
            } else {
                params.append(name, value);
            }

            return params.toString();
        },
        [searchParams]
    );

    const handleFilterChange = (name: string, value: string) => {
        router.push(pathname + '?' + createQueryString(name, value));
    };
    
    const hasActiveFilters = searchParams.toString().length > 0;
    
    const clearFilters = () => {
        router.push(pathname);
    }

  return (
    <div className="sticky top-20">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold font-headline text-secondary">Filters</h2>
        {hasActiveFilters && (
            <Button variant="ghost" size="sm" onClick={clearFilters}>Clear all</Button>
        )}
      </div>
      <Accordion type="multiple" defaultValue={["categories", "ageRanges", "brands"]} className="w-full">
        <AccordionItem value="categories">
          <AccordionTrigger>Category</AccordionTrigger>
          <AccordionContent>
            <div className="grid gap-2">
              {filterData.categories.map((category) => (
                <div key={category} className="flex items-center space-x-2">
                  <Checkbox 
                    id={`cat-${category}`} 
                    checked={searchParams.getAll('category').includes(category)}
                    onCheckedChange={() => handleFilterChange('category', category)}
                  />
                  <Label htmlFor={`cat-${category}`} className="font-normal">{category}</Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="ageRanges">
          <AccordionTrigger>Age Range</AccordionTrigger>
          <AccordionContent>
            <div className="grid gap-2">
              {filterData.ageRanges.map((age) => (
                <div key={age} className="flex items-center space-x-2">
                  <Checkbox 
                    id={`age-${age}`} 
                    checked={searchParams.getAll('age').includes(age)}
                    onCheckedChange={() => handleFilterChange('age', age)}
                  />
                  <Label htmlFor={`age-${age}`} className="font-normal">{age} years</Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="brands">
          <AccordionTrigger>Brand</AccordionTrigger>
          <AccordionContent>
            <div className="grid gap-2">
              {filterData.brands.map((brand) => (
                <div key={brand} className="flex items-center space-x-2">
                   <Checkbox 
                    id={`brand-${brand}`} 
                    checked={searchParams.getAll('brand').includes(brand)}
                    onCheckedChange={() => handleFilterChange('brand', brand)}
                  />
                  <Label htmlFor={`brand-${brand}`} className="font-normal">{brand}</Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="characters">
          <AccordionTrigger>Character/Franchise</AccordionTrigger>
          <AccordionContent>
            <div className="grid gap-2">
              {filterData.characters.map((char) => (
                <div key={char} className="flex items-center space-x-2">
                   <Checkbox 
                    id={`char-${char}`} 
                    checked={searchParams.getAll('character').includes(char)}
                    onCheckedChange={() => handleFilterChange('character', char)}
                  />
                  <Label htmlFor={`char-${char}`} className="font-normal">{char}</Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
