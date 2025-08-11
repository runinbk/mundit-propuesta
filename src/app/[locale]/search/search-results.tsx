import { improveSearchExperience } from '@/app/actions';
import { ProductCard } from '@/components/product-card';
import { Button } from '@/components/ui/button';
import Link from 'next-intl/link';

// Mock data
const allProducts = [
    { id: '1', name: "Dino Explorer Playset", brand: "ToyCo", age: "3-5", image: "https://placehold.co/400x400.png", hint: "dinosaur toys", category: "Action Figures", character: "Dinosaurs" },
    { id: '2', name: "Galactic Starship", brand: "CosmoToys", age: "6-8", image: "https://placehold.co/400x400.png", hint: "space ship", category: "Building Sets", character: "Space" },
    { id: '3', name: "Enchanted Castle", brand: "FairyTale", age: "4-7", image: "https://placehold.co/400x400.png", hint: "princess castle", category: "Dolls & Accessories", character: "Princess" },
    { id: '4', name: "Robo-Bot Builder Kit", brand: "Innovate", age: "8+", image: "https://placehold.co/400x400.png", hint: "robot kit", category: "Educational", character: "Robots" },
];

export default async function SearchResults({ query }: { query: string }) {
  if (!query) {
    return (
      <div className="text-center py-16">
        <h1 className="text-3xl font-bold font-headline text-secondary">Search for Toys</h1>
        <p className="mt-2 text-muted-foreground">
          Enter a search term in the bar above to find what you're looking for.
        </p>
      </div>
    );
  }

  const aiResult = await improveSearchExperience({
    query,
    context: 'User is on the main search page.',
  });

  // In a real app, you would use the aiResult to fetch/filter products from a database
  const displayedProducts = allProducts.slice(0, 4);

  return (
    <div>
      <h1 className="text-3xl md:text-4xl font-bold font-headline text-secondary">
        Results for: "{query}"
      </h1>

      {aiResult ? (
        <div className="mt-4 p-4 bg-muted/50 rounded-lg">
          <p className="text-sm text-muted-foreground">
            Our AI thinks you might be looking for:{" "}
            <span className="font-semibold text-foreground">{aiResult.enhancedQuery}</span>
          </p>
          {(aiResult.suggestedCategories.length > 0 || aiResult.suggestedAgeRanges.length > 0) && (
            <div className="mt-2 flex flex-wrap gap-2 items-center">
              <p className="text-sm font-medium">Suggested filters:</p>
              {aiResult.suggestedCategories.map((cat) => (
                <Button key={cat} variant="outline" size="sm" asChild>
                    <Link href={`/products?category=${encodeURIComponent(cat)}`}>{cat}</Link>
                </Button>
              ))}
              {aiResult.suggestedAgeRanges.map((age) => (
                <Button key={age} variant="outline" size="sm" asChild>
                    <Link href={`/products?age=${encodeURIComponent(age)}`}>Age: {age}</Link>
                </Button>
              ))}
            </div>
          )}
        </div>
      ) : (
         <p className="mt-2 text-lg text-muted-foreground">
            Here's what we found.
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
        {displayedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
       {displayedProducts.length === 0 && (
          <div className="sm:col-span-2 lg:col-span-4 text-center py-16">
            <p className="text-lg text-muted-foreground">
              No products found matching your search. Try another term!
            </p>
          </div>
        )}
    </div>
  );
}
