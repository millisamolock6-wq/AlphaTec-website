import Image from 'next/image';
import { Mail, Phone, MapPin } from 'lucide-react';
import { getImageById } from '@/lib/placeholder-images';
import { ContactForm } from './contact-form';
import { Card } from '@/components/ui/card';

export default function ContactPage() {
  const mapImage = getImageById('contact-map');

  return (
    <div className="bg-background">
      <div className="container py-16 md:py-24 px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">Get in Touch</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            We'd love to hear from you. Whether you have a question about our services or want to start a project, our team is ready to answer all your questions.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <h2 className="font-headline text-2xl font-bold">Contact Information</h2>
            <p className="mt-2 text-muted-foreground">Find us at our office or drop us a line.</p>
            <div className="mt-8 space-y-6">
                <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-full">
                        <MapPin className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                        <h3 className="font-semibold">Our Office</h3>
                        <p className="text-muted-foreground">123 Marketing Lane, Digital City, 12345</p>
                    </div>
                </div>
                 <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-full">
                        <Mail className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                        <h3 className="font-semibold">Email Us</h3>
                        <a href="mailto:contact@alphatec.dev" className="text-muted-foreground hover:text-primary">contact@alphatec.dev</a>
                    </div>
                </div>
                 <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-full">
                        <Phone className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                        <h3 className="font-semibold">Call Us</h3>
                        <a href="tel:+1234567890" className="text-muted-foreground hover:text-primary">(123) 456-7890</a>
                    </div>
                </div>
            </div>
            <Card className="mt-8 overflow-hidden">
              {mapImage && (
                <Image
                  src={mapImage.imageUrl}
                  alt={mapImage.description}
                  width={800}
                  height={600}
                  className="w-full object-cover"
                  data-ai-hint={mapImage.imageHint}
                />
              )}
            </Card>
          </div>
          <div className="lg:col-span-3">
             <Card className="p-8 shadow-lg">
                <h2 className="font-headline text-2xl font-bold">Send us a Message</h2>
                <p className="mt-2 text-muted-foreground">Fill out the form and we'll get back to you shortly.</p>
                <div className="mt-8">
                    <ContactForm />
                </div>
             </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
