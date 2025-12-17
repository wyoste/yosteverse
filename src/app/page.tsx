import { Button } from "@/components/ui/button";
import Link from 'next/link';

function SparkleIcon(props: React.SVGProps<SVGSVGElement>) {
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
      <path d="M9.93 2.55a2 2 0 0 0-1.86 0L6.61 3.8a2 2 0 0 1-2.12.22l-1.62-.9a2 2 0 0 0-2.32 1.21l-.65 1.78a2 2 0 0 1-1.4 1.4L.65 9.2a2 2 0 0 0-1.21 2.32l.9 1.62a2 2 0 0 1-.22 2.12l-1.25 1.46a2 2 0 0 0 0 1.86l1.25 1.46a2 2 0 0 1 .22 2.12l-.9 1.62a2 2 0 0 0 1.21 2.32l1.78.65a2 2 0 0 1 1.4 1.4l.65 1.78a2 2 0 0 0 2.32 1.21l1.62-.9a2 2 0 0 1 2.12.22l1.46 1.25a2 2 0 0 0 1.86 0l1.46-1.25a2 2 0 0 1 2.12-.22l1.62.9a2 2 0 0 0 2.32-1.21l.65-1.78a2 2 0 0 1 1.4-1.4l1.78-.65a2 2 0 0 0 1.21-2.32l-.9-1.62a2 2 0 0 1 .22-2.12l1.25-1.46a2 2 0 0 0 0-1.86l-1.25-1.46a2 2 0 0 1-.22-2.12l.9-1.62a2 2 0 0 0-1.21-2.32l-1.78-.65a2 2 0 0 1-1.4-1.4l-.65-1.78a2 2 0 0 0-2.32-1.21l-1.62.9a2 2 0 0 1-2.12-.22L14.07 2.55Z" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center p-4 md:p-8 text-center bg-grid-white/[0.05]">
      <div className="absolute pointer-events-none inset-0 flex items-center justify-center bg-background [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
      <div className="relative z-10">
        <div className="inline-block bg-primary/20 border border-primary/30 p-4 rounded-full mb-6 animate-pulse">
           <SparkleIcon className="w-12 h-12 text-primary animate-spin" style={{ animationDuration: '3s' }}/>
        </div>
        <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-br from-gray-200 via-primary to-accent">
          YosteVerse
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
          Welcome to my personal universe. A digital space where I share my work, my passions, and my journey through the cosmos of code, music, and nature.
        </p>
        <div className="flex gap-4 justify-center">
            <Button size="lg" asChild>
                <Link href="/portfolio/technical">Explore Portfolio</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
                <Link href="/resume">View Resume</Link>
            </Button>
            <Button size="lg" variant="secondary" asChild>
                <Link href="/yoste">Open Yoste Hub</Link>
            </Button>
        </div>
      </div>
    </main>
  );
}
