import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Download } from "lucide-react";

export default function ResumePage() {
  return (
    <div className="container mx-auto p-4 md:p-8">
      <header className="mb-8">
        <h1 className="font-headline text-4xl md:text-5xl font-bold mb-2">My Resume</h1>
        <p className="text-muted-foreground text-lg">A snapshot of my professional journey and skills.</p>
      </header>
      
      <Card>
        <CardHeader className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <CardTitle>Professional Experience</CardTitle>
            <CardDescription>View or download my resume below.</CardDescription>
          </div>
          <Button asChild>
            <a href="/resume.pdf" download="Yoste-Resume.pdf">
              <Download />
              Download PDF
            </a>
          </Button>
        </CardHeader>
        <CardContent>
          <div className="w-full aspect-[8.5/11] border rounded-lg overflow-hidden bg-muted">
            <iframe
              src="/resume.pdf"
              className="w-full h-full"
              title="Yoste's Resume"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
