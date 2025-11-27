import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { getImageById } from '@/lib/placeholder-images';

const projectPortfolio = [
  {
    id: 'proj-1',
    name: 'Innovate Co. E-commerce Overhaul',
    category: 'E-commerce SEO',
    imageId: 'project-1',
    description: 'We increased organic traffic by 150% and sales by 80% in 6 months through a comprehensive SEO strategy and site restructuring.'
  },
  {
    id: 'proj-2',
    name: 'HealthPlus Wellness App Launch',
    category: 'Social Media Campaign',
    imageId: 'project-2',
    description: 'Launched a multi-platform social media campaign that generated over 1 million impressions and 50,000 app downloads in the first month.'
  },
  {
    id: 'proj-3',
    name: 'Creative Hub Brand Identity',
    category: 'Branding & Design',
    imageId: 'project-3',
    description: 'Developed a new brand identity and website design, resulting in a 200% increase in user engagement and brand recognition.'
  },
  {
    id: 'proj-4',
    name: 'Tech Solutions B2B Lead Gen',
    category: 'PPC & Content Marketing',
    imageId: 'project-1', // Re-using image for variety
    description: 'A targeted LinkedIn and Google Ads campaign coupled with insightful blog content drove a 300% increase in qualified leads.'
  },
  {
    id: 'proj-5',
    name: 'Gourmet Foods Local SEO',
    category: 'Local SEO',
    imageId: 'project-2',
    description: 'Optimized Google My Business and local citations, leading to a 75% increase in foot traffic and a top 3 ranking for local keywords.'
  },
  {
    id: 'proj-6',
    name: 'Fintech Startup Market Entry',
    category: 'Full-Funnel Strategy',
    imageId: 'project-3',
    description: 'Executed an integrated digital strategy for a new market entry, achieving brand awareness and exceeding initial customer acquisition goals by 40%.'
  }
];

export default function ProjectsPage() {
  return (
    <div className="bg-background">
      <div className="container py-16 md:py-24 px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">Our Work</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            We are proud of the results we deliver. Explore some of our recent success stories and see the impact we've made.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projectPortfolio.map((project) => {
            const projectImage = getImageById(project.imageId);
            return (
              <Card key={project.id} className="overflow-hidden group transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
                <div className="relative h-60 w-full">
                  {projectImage && (
                    <Image
                      src={projectImage.imageUrl}
                      alt={project.name}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      data-ai-hint={projectImage.imageHint}
                    />
                  )}
                </div>
                <CardContent className="p-6">
                  <Badge className="mb-2 bg-primary/10 text-primary hover:bg-primary/20">{project.category}</Badge>
                  <h3 className="font-headline text-xl font-bold">{project.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{project.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
