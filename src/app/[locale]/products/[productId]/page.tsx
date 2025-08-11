import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ProductCard } from '@/components/product-card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';
import { useTranslations } from 'next-intl';

// Mock data for a single product. In a real app, you'd fetch this based on the productId param.
const product = {
  id: '1',
  name: "Colorful Building Block Set",
  brand: "Generic Blocks Brand",
  age: "3-5",
  sku: "GBB-BLKS-001",
  description: "Unleash creativity with this vibrant set of 150 building blocks. Perfect for developing fine motor skills and encouraging imaginative play. Made from durable, non-toxic plastic, these blocks are safe for children ages 3 and up.",
  images: [
    { src: "https://placehold.co/600x600.png", hint: "colorful block set" },
    { src: "https://placehold.co/600x600.png", hint: "child building blocks" },
    { src: "https://placehold.co/600x600.png", hint: "block castle" },
  ],
  videoUrl: null,
};

// Mock data for related products
const relatedProducts = [
  { id: '12', name: "Dinosaur Fossil Dig", brand: "ToyCo", age: "6-8", image: "https://placehold.co/400x400.png", hint: "excavation kit" },
  { id: '2', name: "Adventure Action Figure", brand: "Adventure Figures", age: "6-8", image: "https://placehold.co/400x400.png", hint: "space explorer figure" },
  { id: '7', name: "Mega Crane Construction Set", brand: "Construct-a-World", age: "6-8", image: "https://placehold.co/400x400.png", hint: "toy construction crane" },
  { id: '4', name: "Remote-Controlled Car", brand: "Electronic Toys Co.", age: "8+", image: "https://placehold.co/400x400.png", hint: "blue race car" },
];


export default function ProductDetailPage({ params }: { params: { productId: string } }) {
  const t = useTranslations("ProductDetailPage");
  const tCard = useTranslations("ProductCard");
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Button asChild variant="ghost">
          <Link href="/products">
            <ChevronLeft className="mr-2 h-4 w-4" />
            {t('backToCatalog')}
          </Link>
        </Button>
      </div>

      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        {/* Image & Video Gallery */}
        <div>
           <Card className="overflow-hidden">
                <CardContent className="p-0">
                    <Carousel className="w-full">
                    <CarouselContent>
                        {product.images.map((image, index) => (
                        <CarouselItem key={index}>
                            <div className="aspect-square relative">
                            <Image
                                src={image.src}
                                alt={`${product.name} - view ${index + 1}`}
                                fill
                                className="object-cover"
                                data-ai-hint={image.hint}
                            />
                            </div>
                        </CarouselItem>
                        ))}
                        {product.videoUrl && (
                             <CarouselItem>
                                {/* Video Player Placeholder */}
                                <div className="aspect-video bg-black flex items-center justify-center text-white">
                                    Product Video Here
                                </div>
                            </CarouselItem>
                        )}
                    </CarouselContent>
                     <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 hidden md:inline-flex" />
                     <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 hidden md:inline-flex" />
                    </Carousel>
                </CardContent>
            </Card>
        </div>

        {/* Product Information */}
        <div>
          <h1 className="text-3xl md:text-4xl font-bold font-headline text-secondary">{product.name}</h1>
          <p className="text-lg text-muted-foreground mt-1">{t('by')} {product.brand}</p>
          
          <div className="mt-4 flex items-center gap-4">
            <Badge variant="secondary">SKU: {product.sku}</Badge>
            <Badge variant="outline">{tCard('age')}: {product.age}</Badge>
          </div>

          <div className="mt-6 space-y-4 text-foreground/80">
            <h2 className="text-xl font-semibold text-primary">{t('description')}</h2>
            <p>
                {product.description}
            </p>
          </div>
          
           <div className="mt-8 bg-muted/50 p-4 rounded-lg">
                <h3 className="font-semibold text-lg text-secondary">{t('availability')}</h3>
                <p className="text-muted-foreground mt-2">
                    {t('checkAvailability')}
                </p>
                <Button asChild className="mt-3">
                    <Link href="/stores">
                        <MapPin className="mr-2 h-4 w-4" />
                        {t('findStores')}
                    </Link>
                </Button>
            </div>
        </div>
      </div>

      {/* Related Products Section */}
      <section className="mt-16 md:mt-24">
        <h2 className="text-3xl font-bold font-headline text-center text-secondary mb-8">
            {t('relatedProducts')}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
            {relatedProducts.map((related) => (
                <ProductCard key={related.id} product={related} />
            ))}
        </div>
      </section>
    </div>
  );
}
