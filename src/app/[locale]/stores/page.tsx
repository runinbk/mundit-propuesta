import Image from 'next/image';
import { MapPin, Phone, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useTranslations } from 'next-intl';

const stores = [
  {
    name: 'Munditoys Santa Cruz',
    address: 'Av. Monseñor Rivero, Santa Cruz de la Sierra',
    phone: '(3) 333-1234',
    hours: 'Lun-Sáb: 10am - 8pm, Dom: 12pm - 6pm',
    lat: -17.77,
    lng: -63.18,
    image: 'https://placehold.co/400x300.png',
    hint: 'modern toy store',
  },
  {
    name: 'Munditoys La Paz',
    address: 'Calle Sagarnaga, La Paz',
    phone: '(2) 245-5678',
    hours: 'Lun-Sáb: 10am - 9pm, Dom: 11am - 7pm',
    lat: -16.5,
    lng: -68.15,
    image: 'https://placehold.co/400x300.png',
    hint: 'store facade city',
  },
  {
    name: 'Munditoys Cochabamba',
    address: 'Paseo El Prado, Cochabamba',
    phone: '(4) 456-7890',
    hours: 'Lun-Sáb: 10am - 8pm, Dom: 12pm - 6pm',
    lat: -17.39,
    lng: -66.16,
    image: 'https://placehold.co/400x300.png',
    hint: 'friendly storefront',
  },
  {
    name: 'Munditoys Tarija',
    address: 'Calle Sucre, Tarija',
    phone: '(4) 667-8901',
    hours: 'Mon-Sat: 9am - 9pm, Sun: 11am - 6pm',
    lat: -21.53,
    lng: -64.73,
    image: 'https://placehold.co/400x300.png',
    hint: 'charming toy shop',
  },
  {
    name: 'Munditoys Riberalta',
    address: 'Av. Sucre, Riberalta',
    phone: '(3) 852-3456',
    hours: 'Mon-Sat: 9am - 7pm, Sun: Closed',
    lat: -11.0,
    lng: -66.07,
    image: 'https://placehold.co/400x300.png',
    hint: 'local toy store',
  },
];

export default function StoresPage() {
  const t = useTranslations('StoresPage');

  return (
    <div className="container mx-auto px-4 py-8 h-[calc(100vh-64px)] flex flex-col">
      <div className="mb-8 text-center">
        <h1 className="text-4xl md:text-5xl font-bold font-headline text-secondary">{t('title')}</h1>
        <p className="mt-2 text-lg text-muted-foreground">{t('subtitle')}</p>
      </div>

      <div className="flex-grow grid grid-cols-1 lg:grid-cols-3 gap-8 overflow-hidden">
        {/* Map Section - Stays visible */}
        <div className="lg:col-span-2 h-[400px] lg:h-full">
          <Card className="h-full w-full">
            <CardContent className="p-0 h-full w-full">
              {/* Interactive Map Component would go here */}
              <div className="w-full h-full bg-muted rounded-lg flex items-center justify-center">
                <div className="text-center text-muted-foreground">
                  <MapPin className="mx-auto h-12 w-12 mb-4" />
                  <p className="font-semibold">Interactive Map Placeholder</p>
                  <p className="text-sm">An interactive map from a library like Vis.GL would be rendered here.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Store List Section - Internally scrollable */}
        <div className="lg:col-span-1 flex flex-col h-full overflow-hidden">
           <ScrollArea className="flex-grow pr-4">
              <div className="space-y-4">
                {stores.map((store) => (
                  <Card key={store.name} className="overflow-hidden">
                    <div className="relative h-40 w-full">
                      <Image
                        src={store.image}
                        alt={`Facade of ${store.name}`}
                        fill
                        className="object-cover"
                        data-ai-hint={store.hint}
                      />
                    </div>
                    <CardHeader>
                      <CardTitle className="text-primary font-headline text-xl">{store.name}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3 text-sm">
                      <div className="flex items-start gap-3">
                        <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-accent" />
                        <span>{store.address}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Phone className="h-4 w-4 shrink-0 text-accent" />
                        <span>{store.phone}</span>
                      </div>
                      <div className="flex items-start gap-3">
                        <Clock className="h-4 w-4 mt-0.5 shrink-0 text-accent" />
                        <span>{store.hours}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </ScrollArea>
        </div>
      </div>
    </div>
  );
}
