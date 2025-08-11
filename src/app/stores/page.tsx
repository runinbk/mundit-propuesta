import { MapPin, Phone, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const stores = [
  {
    name: "Munditoys Downtown",
    address: "123 Fun Street, Toyville, TX 75001",
    phone: "(123) 456-7890",
    hours: "Mon-Sat: 10am - 8pm, Sun: 12pm - 6pm",
    lat: 32.7767,
    lng: -96.7970,
  },
  {
    name: "Munditoys North Park",
    address: "456 Play Avenue, Suburbia, TX 75023",
    phone: "(987) 654-3210",
    hours: "Mon-Sat: 10am - 9pm, Sun: 11am - 7pm",
    lat: 33.0198,
    lng: -96.6989,
  },
  {
    name: "Munditoys West End",
    address: "789 Imagination Lane, Lakeside, TX 75069",
    phone: "(555) 123-4567",
    hours: "Mon-Sat: 10am - 8pm, Sun: 12pm - 6pm",
    lat: 32.8207,
    lng: -96.8715,
  },
];

export default function StoresPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 text-center">
        <h1 className="text-4xl md:text-5xl font-bold font-headline text-secondary">Find a Store</h1>
        <p className="mt-2 text-lg text-muted-foreground">Come visit us! Find your nearest Munditoys location.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card className="h-full min-h-[400px] md:min-h-[600px]">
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

        <div className="lg:col-span-1 space-y-4">
          {stores.map((store) => (
            <Card key={store.name}>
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
      </div>
    </div>
  );
}
