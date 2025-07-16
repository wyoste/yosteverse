import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Download } from "lucide-react";

export default function ResumePage() {
  return (
    <div className="container mx-auto p-4 md:p-8 flex flex-col h-[calc(100vh-4rem)]">
      <header className="mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 flex-shrink-0">
        <div>
            <h1 className="font-headline text-4xl md:text-5xl font-bold mb-2">My Resume</h1>
            <p className="text-muted-foreground text-lg">A snapshot of my professional journey and skills.</p>
        </div>
        <Button asChild>
          <a href="/resume.pdf" download>
            <Download className="mr-2 h-4 w-4" />
            Download PDF
          </a>
        </Button>
      </header>
      
      <div className="flex-grow">
        <Card className="h-full">
          <CardContent className="p-2 h-full">
            <object
                data="/resume.pdf"
                type="application/pdf"
                className="w-full h-full border-0 rounded-lg"
                aria-label="Resume PDF"
            >
                <p className="p-4 text-center text-muted-foreground">
                    It appears your browser does not support embedding PDFs. You can <a href="/resume.pdf" download className="text-primary underline">download the PDF</a> instead.
                </p>
            </object>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
