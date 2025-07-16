import Image from "next/image";
import fs from "fs/promises";
import path from "path";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, Music2 } from "lucide-react";

type MusicTrack = {
  title: string;
  artist: string;
  imageUrl: string;
  audioUrl: string;
  hint: string;
  type: string;
};

function SpotifyIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
      <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2z" />
        <path d="M8 11.5c2.5-1 4.5-1.5 7-1" />
        <path d="M7 14.5c3-1 5.5-1.5 8.5-1" />
        <path d="M6 17.5c3.5-1 6.5-1.5 10-1" />
      </svg>
    )
  }

async function getMusicTracks(): Promise<MusicTrack[]> {
    const musicDir = path.join(process.cwd(), 'public', 'My Music');
    const artDir = path.join(process.cwd(), 'public', 'album-art');
    const placeholderArt = "https://placehold.co/400x400.png";

    let artFiles: Set<string>;
    try {
        const files = await fs.readdir(artDir);
        artFiles = new Set(files);
    } catch (error) {
        console.warn("Could not read 'public/album-art' directory. It might not exist. Using placeholders.", error);
        artFiles = new Set();
    }

    try {
        const files = await fs.readdir(musicDir);
        const audioFiles = files.filter(file => file.endsWith('.mp3') || file.endsWith('.wav'));

        const tracks = audioFiles.map(file => {
            const title = file
                .replace(/\.(mp3|wav)$/i, '')
                .replace(/[-_]/g, ' ')
                .replace(/\b\w/g, l => l.toUpperCase());
            
            const fileExtension = path.extname(file).toLowerCase();
            const audioType = fileExtension === '.mp3' ? 'audio/mpeg' : 'audio/wav';

            const possibleArtFiles = ['.png', '.jpg', '.jpeg', '.webp'].map(ext => `${title}${ext}`);
            const foundArtFile = possibleArtFiles.find(artFile => artFiles.has(artFile));
            const imageUrl = foundArtFile ? `/album-art/${foundArtFile}` : placeholderArt;

            return {
                title,
                artist: "Yoste",
                imageUrl,
                audioUrl: `/My Music/${file}`,
                hint: "abstract music",
                type: audioType
            };
        });
        return tracks;
    } catch (error) {
        console.warn("Could not read 'public/My Music' directory. It might not exist or is empty.", error);
        return [];
    }
}

export default async function MusicPage() {
  const musicTracks = await getMusicTracks();

  return (
    <div className="container mx-auto p-4 md:p-8">
      <header className="mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
            <h1 className="font-headline text-4xl md:text-5xl font-bold mb-2">Musical Creations</h1>
            <p className="text-muted-foreground text-lg">A collection of soundscapes from my corner of the universe.</p>
        </div>
        <Button asChild>
          <a href="https://open.spotify.com/artist/2wwlbyi4H3L2ycr1nNlFGr" target="_blank" rel="noopener noreferrer">
            <SpotifyIcon className="mr-2 h-4 w-4" />
            Listen on Spotify
          </a>
        </Button>
      </header>
      
      {musicTracks.length > 0 ? (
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
                <CardDescription>{track.artist}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow flex flex-col justify-end">
                  <audio controls className="w-full mb-4">
                    <source src={track.audioUrl} type={track.type} />
                    Your browser does not support the audio element.
                  </audio>
                  <Button asChild variant="outline" className="w-full">
                      <a href={track.audioUrl} download>
                          <Download className="mr-2 h-4 w-4" />
                          Download
                      </a>
                  </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="text-center py-16">
          <CardHeader>
            <CardTitle className="text-2xl font-semibold">No music found</CardTitle>
            <CardDescription className="text-muted-foreground mt-2">
              Add some MP3 or WAV files to the <code className="bg-muted px-1 py-0.5 rounded">public/My Music</code> folder to see them here.
              To add album art, create a <code className="bg-muted px-1 py-0.5 rounded">public/album-art</code> folder and add images with names matching the song titles.
            </CardDescription>
          </CardHeader>
        </Card>
      )}
    </div>
  );
}
