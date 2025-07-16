import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Download } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const resumeData = {
  name: "Yoste",
  title: "Creative Technologist & Sonic Architect",
  contact: {
    email: "hello@yosteverse.com",
    website: "yosteverse.com",
    linkedin: "linkedin.com/in/yoste",
  },
  summary: "A multidisciplinary creative with a passion for building at the intersection of technology, art, and nature. Proven ability to architect and develop full-stack applications, compose immersive soundscapes, and engineer novel solutions for complex problems. Seeking to apply a unique blend of technical and artistic skills to create meaningful and innovative experiences.",
  experience: [
    {
      title: "Lead Nebula Engineer",
      company: "Stardust Collective",
      period: "2020 - Present",
      duties: [
        "Architected and developed a real-time data visualization platform for cosmic phenomena using Next.js, WebSockets, and D3.js.",
        "Led the development of an AI-powered content suggestion engine, improving user engagement by 40%.",
        "Composed and produced the award-winning score for the indie film 'The Last Botanist'."
      ]
    },
    {
      title: "Bio-Systems Designer",
      company: "Gaia Synthetics",
      period: "2018 - 2020",
      duties: [
        "Engineered a closed-loop hydroponic system optimized for zero-gravity environments.",
        "Pioneered research into bioluminescent flora, successfully integrating CRISPR-Cas9 for genetic expression.",
        "Designed sustainable agricultural solutions for off-world colonies."
      ]
    }
  ],
  skills: [
    "TypeScript", "React / Next.js", "Node.js", "GenAI & LLMs",
    "Python", "TailwindCSS", "SQL & NoSQL", "CI/CD",
    "Ableton Live", "Music Composition", "Sound Design", "Botany & Hydroponics"
  ],
  education: {
    degree: "Master of Science in Sonic Arts & Computational Creativity",
    university: "University of Neo-Kyoto",
    year: "2018"
  }
}

export default function ResumePage() {
  return (
    <div className="container mx-auto p-4 md:p-8">
      <header className="mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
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
      
      <Card>
        <CardContent className="p-6 md:p-8">
            <div className="w-full bg-card text-card-foreground">
                {/* Header */}
                <div className="text-center mb-8">
                    <h2 className="text-4xl font-headline font-bold">{resumeData.name}</h2>
                    <p className="text-xl text-primary">{resumeData.title}</p>
                    <div className="flex justify-center gap-4 mt-2 text-sm text-muted-foreground">
                        <span>{resumeData.contact.email}</span>
                        <span>|</span>
                        <span>{resumeData.contact.website}</span>
                        <span>|</span>
                        <span>{resumeData.contact.linkedin}</span>
                    </div>
                </div>

                {/* Summary */}
                <section className="mb-8">
                    <p className="text-center">{resumeData.summary}</p>
                </section>
                
                <Separator className="my-8" />

                {/* Experience */}
                <section className="mb-8">
                    <h3 className="font-headline text-2xl font-bold mb-4">Experience</h3>
                    <div className="space-y-6">
                        {resumeData.experience.map(job => (
                            <div key={job.title}>
                                <div className="flex justify-between items-baseline mb-1">
                                    <h4 className="font-bold text-lg text-primary">{job.title}</h4>
                                    <span className="text-sm text-muted-foreground">{job.period}</span>
                                </div>
                                <p className="font-semibold mb-2">{job.company}</p>
                                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                                    {job.duties.map((duty, i) => <li key={i}>{duty}</li>)}
                                </ul>
                            </div>
                        ))}
                    </div>
                </section>

                <Separator className="my-8" />

                {/* Skills */}
                <section className="mb-8">
                    <h3 className="font-headline text-2xl font-bold mb-4">Skills</h3>
                    <div className="flex flex-wrap gap-2">
                        {resumeData.skills.map(skill => (
                            <div key={skill} className="bg-secondary text-secondary-foreground text-sm font-medium px-3 py-1 rounded-full">
                                {skill}
                            </div>
                        ))}
                    </div>
                </section>

                <Separator className="my-8" />

                {/* Education */}
                <section>
                    <h3 className="font-headline text-2xl font-bold mb-4">Education</h3>
                     <div>
                        <h4 className="font-bold text-lg">{resumeData.education.degree}</h4>
                        <p className="text-muted-foreground">{resumeData.education.university} - {resumeData.education.year}</p>
                    </div>
                </section>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
