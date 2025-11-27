import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { getImageById } from '@/lib/placeholder-images';
import { Target, Eye, Handshake } from 'lucide-react';

const teamMembers = [
  { name: 'Jane Doe', role: 'CEO & Founder', imageId: 'team-member-1' },
  { name: 'John Smith', role: 'Head of SEO', imageId: 'team-member-2' },
  { name: 'Emily White', role: 'Social Media Manager', imageId: 'team-member-3' },
  { name: 'Michael Brown', role: 'PPC Specialist', imageId: 'team-member-4' },
];

const values = [
  {
    icon: <Target className="h-8 w-8 text-primary"/>,
    title: "Our Mission",
    description: "To empower businesses of all sizes to achieve their digital marketing goals through innovative strategies, data-driven insights, and a relentless focus on ROI."
  },
  {
    icon: <Eye className="h-8 w-8 text-primary"/>,
    title: "Our Vision",
    description: "To be the leading digital marketing agency known for our creativity, transparency, and commitment to client success, creating a world where every business can shine online."
  },
  {
    icon: <Handshake className="h-8 w-8 text-primary"/>,
    title: "Our Values",
    description: "We believe in partnership, integrity, and continuous learning. We treat your business as our own and are dedicated to delivering excellence in everything we do."
  }
];

export default function AboutPage() {
  const heroImage = getImageById('about-us-hero');

  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] w-full">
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
        <div className="container relative z-10 flex h-full flex-col items-center justify-center text-center text-white px-4">
          <h1 className="font-headline text-4xl font-bold md:text-6xl">About AlphaTec</h1>
          <p className="mt-4 max-w-2xl text-lg">The minds behind the magic, dedicated to your success.</p>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="py-16 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
            {values.map(value => (
              <div key={value.title} className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                  {value.icon}
                </div>
                <h2 className="font-headline text-2xl font-semibold">{value.title}</h2>
                <p className="mt-2 text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container px-4 md:px-6">
          <div className="text-center">
            <h2 className="font-headline text-3xl font-bold md:text-4xl">Meet Our Experts</h2>
            <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
              A passionate team of strategists, creatives, and analysts ready to elevate your brand.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {teamMembers.map((member) => {
              const memberImage = getImageById(member.imageId);
              return (
                <div key={member.name} className="text-center">
                  <Avatar className="h-32 w-32 mx-auto border-4 border-background shadow-lg">
                    {memberImage && <AvatarImage src={memberImage.imageUrl} alt={member.name} data-ai-hint={memberImage.imageHint} />}
                    <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <h3 className="mt-4 font-headline text-xl font-semibold">{member.name}</h3>
                  <p className="text-primary">{member.role}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
