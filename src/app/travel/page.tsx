import Image from "next/image";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";

const travelPhotos = [
  { src: "https://placehold.co/600x800.png", alt: "Mountain range at sunrise", location: "Andean Peaks", hint: "mountain sunrise" },
  { src: "https://placehold.co/600x400.png", alt: "Ancient ruins in a jungle", location: "Lost City of Teyuna", hint: "jungle ruins" },
  { src: "https://placehold.co/600x600.png", alt: "Colorful market in a bustling city", location: "Marrakech Souk", hint: "market city" },
  { src: "https://placehold.co/600x400.png", alt: "Serene beach with crystal clear water", location: "Isle of Skye", hint: "serene beach" },
  { src: "https://placehold.co/600x800.png", alt: "Futuristic city skyline at night", location: "Neo-Kyoto", hint: "city skyline" },
  { src: "https://placehold.co/600x600.png", alt: "Ice caves under a glacier", location: "Vatnajökull, Iceland", hint: "ice cave" },
  { src: "https://placehold.co/600x400.png", alt: "Red rock formations in a desert", location: "Sedona, Arizona", hint: "desert rock" },
  { src: "https://placehold.co/600x800.png", alt: "A lone tree in a misty field", location: "Tuscan Countryside", hint: "misty field" },
];


export default function TravelPage() {
  return (
    <div className="container mx-auto p-4 md:p-8">
      <header className="mb-8">
        <h1 className="font-headline text-4xl md:text-5xl font-bold mb-2">Travelogue</h1>
        <p className="text-muted-foreground text-lg">Snapshots from my journeys across this world and beyond.</p>
      </header>
      <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
        {travelPhotos.map((photo, index) => (
          <div key={index} className="break-inside-avoid">
            <Card className="overflow-hidden group">
              <CardContent className="p-0">
                <div className="relative aspect-auto w-full">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    data-ai-hint={photo.hint}
                    width={600}
                    height={800}
                    className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"/>
                  <div className="absolute bottom-0 left-0 p-4">
                    <p className="text-white font-bold text-lg">{photo.location}</p>
                    <p className="text-white/80 text-sm">{photo.alt}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}
