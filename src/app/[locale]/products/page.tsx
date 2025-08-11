import { ProductCard } from "@/components/product-card";
import { ProductFilters } from "@/components/product-filters";
import { SearchBar } from "@/components/search-bar";
import { useTranslations } from "next-intl";

// Mock data for demonstration
const allProducts = [
  { id: '1', name: "Dino Explorer Playset", brand: "ToyCo", age: "3-5", image: "https://placehold.co/400x400.png", hint: "dinosaur toys", category: "Action Figures", character: "Dinosaurs" },
  { id: '2', name: "Galactic Starship", brand: "CosmoToys", age: "6-8", image: "https://placehold.co/400x400.png", hint: "space ship", category: "Building Sets", character: "Space" },
  { id: '3', name: "Enchanted Castle", brand: "FairyTale", age: "4-7", image: "https://placehold.co/400x400.png", hint: "princess castle", category: "Dolls & Accessories", character: "Princess" },
  { id: '4', name: "Robo-Bot Builder Kit", brand: "Innovate", age: "8+", image: "https://placehold.co/400x400.png", hint: "robot kit", category: "Educational", character: "Robots" },
  { id: '5', name: "Puzzle Planet", brand: "PuzzleMe", age: "6-8", image: "https://placehold.co/400x400.png", hint: "jigsaw puzzle", category: "Puzzles", character: "N/A" },
  { id: '6', name: "Creative Clay Kit", brand: "ArtFun", age: "4-7", image: "https://placehold.co/400x400.png", hint: "craft kit", category: "Arts & Crafts", character: "N/A" },
  { id: '7', name: "Mega Crane Construction", brand: "BuildIt", age: "6-8", image: "https://placehold.co/400x400.png", hint: "construction toy", category: "Vehicles", character: "Construction" },
  { id: '8', name: "Strategy Board Game", brand: "GameTime", age: "8+", image: "https://placehold.co/400x400.png", hint: "board game", category: "Games", character: "N/A" },
  { id: '9', name: "Starlight Telescope", brand: "CosmoToys", age: "8+", image: "https://placehold.co/400x400.png", hint: "telescope toy", category: "Educational", character: "Space" },
  { id: '10', name: "Fairy Wings & Wand", brand: "FairyTale", age: "3-5", image: "https://placehold.co/400x400.png", hint: "fairy costume", category: "Dolls & Accessories", character: "Princess" },
  { id: '11', name: "Racing Drone", brand: "Innovate", age: "8+", image: "https://placehold.co/400x400.png", hint: "drone toy", category: "Vehicles", character: "Robots" },
  { id: '12', name: "Dinosaur Fossil Dig", brand: "ToyCo", age: "6-8", image: "https://placehold.co/400x400.png", hint: "fossil kit", category: "Educational", character: "Dinosaurs" },
];

export default function ProductsPage() {
  const t = useTranslations("ProductsPage");
  // In a real application, you would fetch and filter products based on searchParams
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 text-center">
        <h1 className="text-4xl md:text-5xl font-bold font-headline text-secondary">{t('title')}</h1>
        <p className="mt-2 text-lg text-muted-foreground">{t('subtitle')}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <aside className="md:col-span-1">
          <ProductFilters />
        </aside>
        <main className="md:col-span-3">
          <div className="mb-6">
            <SearchBar />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {allProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
