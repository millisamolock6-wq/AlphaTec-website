import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Megaphone, TrendingUp, Users } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getImageById } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';

const services = [
  {
    icon: <TrendingUp className="h-8 w-8 text-primary" />,
    title: 'SEO Optimization',
    description: 'Boost your visibility and rank higher on search engines to attract organic traffic.'
  },
  {
    icon: <Megaphone className="h-8 w-8 text-primary" />,
    title: 'PPC Campaigns',
    description: 'Targeted pay-per-click advertising to reach your ideal customers instantly.'
  },
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: 'Social Media Marketing',
    description: 'Engage with your audience and build a strong brand presence on social platforms.'
  }
];

const projects = [
  { id: 'project-1', name: 'Innovate Co.', category: 'E-commerce SEO', imageId: 'project-1' },
  { id: 'project-2', name: 'HealthPlus', category: 'Social Media Campaign', imageId: 'project-2' },
  { id: 'project-3', name: 'Creative Hub', category: 'Brand Identity', imageId: 'project-3' },
];

export default function Home() {
  const heroImage = getImageById('hero-background');

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px] w-full text-white">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-primary/70" />
        <div className="container relative z-10 flex h-full flex-col items-center justify-center text-center px-4">
          <h1 className="font-headline text-4xl font-bold md:text-6xl lg:text-7xl leading-tight">
            Ignite Your Digital Presence
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl text-primary-foreground/80">
            AlphaTec is a full-service digital marketing agency dedicated to helping your business grow and thrive in the online world.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Button size="lg" asChild>
              <Link href="/services">Our Services</Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent text-white border-white hover:bg-white hover:text-primary" asChild>
              <Link href="/projects">View Projects</Link>
            </Button>
          </div>
        </div>
      </section>
      
      {/* Services Preview */}
      <section id="services" className="w-full py-16 md:py-24 bg-background">
        <div className="container px-4 md:px-6">
          <div className="text-center">
            <h2 className="font-headline text-3xl font-bold md:text-4xl">Our Core Services</h2>
            <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">We offer a range of services to elevate your business.</p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {services.map((service, index) => (
              <Card key={index} className="text-center transform hover:-translate-y-2 transition-transform duration-300 shadow-md hover:shadow-xl">
                <CardHeader>
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    {service.icon}
                  </div>
                  <CardTitle className="font-headline mt-4">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
           <div className="text-center mt-12">
            <Button asChild>
                <Link href="/services">Explore All Services <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Projects Preview */}
      <section id="projects" className="w-full py-16 md:py-24 bg-secondary">
        <div className="container px-4 md:px-6">
          <div className="text-center">
            <h2 className="font-headline text-3xl font-bold md:text-4xl">Our Success Stories</h2>
            <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">See how we've helped businesses like yours succeed.</p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {projects.map((project) => {
              const projectImage = getImageById(project.imageId);
              return (
                <Card key={project.id} className="overflow-hidden group">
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
                    <Badge variant="secondary" className="mb-2">{project.category}</Badge>
                    <h3 className="font-headline text-xl font-bold">{project.name}</h3>
                  </CardContent>
                </Card>
              );
            })}
          </div>
          <div className="text-center mt-12">
             <Button asChild>
                <Link href="/projects">View All Projects <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-20 bg-primary text-primary-foreground">
        <div className="container text-center px-4 md:px-6">
          <h2 className="font-headline text-3xl font-bold">Ready to Grow Your Business?</h2>
          <p className="mt-4 max-w-xl mx-auto">Let's build something great together. Get in touch with us to start your project.</p>
          <Button asChild size="lg" variant="secondary" className="mt-8">
            <Link href="/contact">Contact Us Now</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
