import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, Music2 } from "lucide-react";

const musicTracks = [
  {
    title: "Cosmic Drift",
    artist: "Yoste",
    duration: "3:45",
    imageUrl: "https://placehold.co/400x400.png",
    audioUrl: "/music/track1.mp3",
    hint: "galaxy stars"
  },
  {
    title: "Starlight Echoes",
    artist: "Yoste",
    duration: "4:12",
    imageUrl: "https://placehold.co/400x400.png",
    audioUrl: "/music/track2.mp3",
    hint: "nebula space"
  },
  {
    title: "Nebula Garden",
    artist: "Yoste",
    duration: "5:02",
    imageUrl: "https://placehold.co/400x400.png",
    audioUrl: "/music/track3.mp3",
    hint: "planet surreal"
  },
  {
    title: "Orion's Belt",
    artist: "Yoste",
    duration: "2:58",
    imageUrl: "https://placehold.co/400x400.png",
    audioUrl: "/music/track4.mp3",
    hint: "constellation night"
  },
];

export default function MusicPage() {
  return (
    <div className="container mx-auto p-4 md:p-8">
      <header className="mb-8">
        <h1 className="font-headline text-4xl md:text-5xl font-bold mb-2">Musical Creations</h1>
        <p className="text-muted-foreground text-lg">A collection of soundscapes from my corner of the universe.</p>
      </header>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {musicTracks.map((track) => (
          <Card key={track.title} className="flex flex-col overflow-hidden">
            <div className="relative aspect-square w-full">
              <Image 
                src={track.imageUrl} 
                alt={track.title}
                data-ai-hint={track.hint}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                 <Music2 className="w-16 h-16 text-white/50"/>
              </div>
            </div>
            <CardHeader>
              <CardTitle>{track.title}</CardTitle>
              <CardDescription>{track.artist} - {track.duration}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow flex flex-col justify-end">
                <audio controls className="w-full mb-4">
                  <source src={track.audioUrl} type="audio/mpeg" />
                  Your browser does not support the audio element.
                </audio>
                <Button asChild variant="outline" className="w-full">
                    <a href={track.audioUrl} download={`${track.title}.mp3`}>
                        <Download className="mr-2 h-4 w-4" />
                        Download
                    </a>
                </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
