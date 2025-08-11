import Image from "next/image";
import Link from "next-intl/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useTranslations } from "next-intl";

type Product = {
  id: string;
  name: string;
  brand: string;
  age: string;
  image: string;
  hint: string;
};

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const t = useTranslations("ProductCard");
  return (
    <Link href={`/products/${product.id}`} className="group">
      <Card className="overflow-hidden h-full flex flex-col transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
        <div className="relative aspect-square w-full">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            data-ai-hint={product.hint}
          />
        </div>
        <CardContent className="p-4 flex-grow flex flex-col justify-between">
          <div>
            <p className="text-sm text-muted-foreground">{product.brand}</p>
            <h3 className="font-semibold text-base leading-tight mt-1 truncate group-hover:text-primary transition-colors">
              {product.name}
            </h3>
          </div>
          <div className="mt-4">
            <Badge variant="outline">{t('age')}: {product.age}</Badge>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
