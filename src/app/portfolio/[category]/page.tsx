import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

type PortfolioItem = {
  category: 'technical' | 'music' | 'gardening';
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  link: string;
  hint: string;
};

const portfolioItems: PortfolioItem[] = [
  {
    category: 'technical',
    title: 'AI Content Suggestion Engine',
    description: 'A Next.js app with a GenAI backend to provide conversational content suggestions.',
    tags: ['Next.js', 'GenAI', 'TypeScript', 'TailwindCSS'],
    imageUrl: 'https://placehold.co/600x400.png',
    link: '#',
    hint: 'abstract code',
  },
  {
    category: 'technical',
    title: 'Real-time Data Visualization',
    description: 'Dashboard for visualizing real-time data streams using WebSockets and D3.js.',
    tags: ['React', 'D3.js', 'WebSockets', 'Node.js'],
    imageUrl: 'https://placehold.co/600x400.png',
    link: '#',
    hint: 'data dashboard',
  },
  {
    category: 'music',
    title: 'Album: Echoes of Saturn',
    description: 'A full-length album of ambient electronic music inspired by space exploration.',
    tags: ['Ambient', 'Electronic', 'Ableton Live'],
    imageUrl: 'https://placehold.co/600x400.png',
    link: '#',
    hint: 'planet rings',
  },
  {
    category: 'music',
    title: 'Film Score: "The Last Botanist"',
    description: 'Original score for an indie sci-fi film, blending orchestral and synthetic elements.',
    tags: ['Soundtrack', 'Orchestral', 'Synth'],
    imageUrl: 'https://placehold.co/600x400.png',
    link: '#',
    hint: 'abstract music',
  },
  {
    category: 'gardening',
    title: 'Bioluminescent Flora Project',
    description: 'Cultivating and genetically modifying plants to exhibit natural bioluminescence.',
    tags: ['Bio-hacking', 'Botany', 'Crispr'],
    imageUrl: 'https://placehold.co/600x400.png',
    link: '#',
    hint: 'glowing plants',
  },
  {
    category: 'gardening',
    title: 'Hydroponic Space-Garden',
    description: 'A closed-loop hydroponic system designed for growing produce in zero-gravity environments.',
    tags: ['Hydroponics', 'Sustainable', 'Engineering'],
    imageUrl: 'https://placehold.co/600x400.png',
    link: '#',
    hint: 'hydroponic farm',
  },
];

export default async function PortfolioCategoryPage({ params }: { params: { category: string } }) {
  const { category } = params;
  const filteredItems = portfolioItems.filter(
    (item) => item.category === category
  );
  
  const categoryTitle = category.charAt(0).toUpperCase() + category.slice(1);
  const categoryDescription = {
    technical: "My ventures into code, systems, and digital architecture.",
    music: "Compositions and sound design projects from my sonic laboratory.",
    gardening: "Experiments in botany, from terrestrial soil to otherworldly concepts."
  }[category as keyof typeof categoryDescription] || "A collection of my projects.";

  return (
    <div className="container mx-auto p-4 md:p-8">
      <header className="mb-8">
        <h1 className="font-headline text-4xl md:text-5xl font-bold mb-2">{categoryTitle} Projects</h1>
        <p className="text-muted-foreground text-lg">{categoryDescription}</p>
      </header>
      
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <Link key={item.title} href={item.link} className="group block">
                <Card className="h-full flex flex-col transition-all duration-300 group-hover:border-primary group-hover:shadow-lg group-hover:shadow-primary/10 group-hover:-translate-y-1">
                <div className="relative aspect-video w-full overflow-hidden rounded-t-lg">
                    <Image
                    src={item.imageUrl}
                    alt={item.title}
                    data-ai-hint={item.hint}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                </div>
                <CardHeader>
                    <CardTitle className="flex justify-between items-start">
                        {item.title}
                        <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-transform duration-300 group-hover:rotate-45 group-hover:text-primary"/>
                    </CardTitle>
                    <CardDescription>{item.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow flex items-end">
                    <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                        <Badge key={tag} variant="secondary">{tag}</Badge>
                    ))}
                    </div>
                </CardContent>
                </Card>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <h2 className="text-2xl font-semibold">No projects found</h2>
          <p className="text-muted-foreground mt-2">There are no projects in the "{categoryTitle}" category yet.</p>
        </div>
      )}
    </div>
  );
}
