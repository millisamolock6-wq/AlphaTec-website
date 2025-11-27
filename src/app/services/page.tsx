import { BarChart, Search, Megaphone, Users, LineChart, PenTool } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

const allServices = [
  {
    icon: <Search className="h-10 w-10 text-primary" />,
    title: 'SEO Optimization',
    description: 'Boost your visibility and rank higher on search engines to attract organic traffic. We conduct in-depth keyword research, on-page optimization, and link building strategies.'
  },
  {
    icon: <Megaphone className="h-10 w-10 text-primary" />,
    title: 'PPC Campaigns',
    description: 'Targeted pay-per-click advertising to reach your ideal customers instantly. We manage campaigns on Google Ads, Bing Ads, and social media platforms for maximum ROI.'
  },
  {
    icon: <Users className="h-10 w-10 text-primary" />,
    title: 'Social Media Marketing',
    description: 'Engage with your audience and build a strong brand presence on social platforms like Instagram, Facebook, LinkedIn, and Twitter. We create content and manage your community.'
  },
  {
    icon: <PenTool className="h-10 w-10 text-primary" />,
    title: 'Content Creation',
    description: 'High-quality content that educates, entertains, and converts. From blog posts and articles to videos and infographics, we tell your brand\'s story.'
  },
  {
    icon: <BarChart className="h-10 w-10 text-primary" />,
    title: 'Analytics & Reporting',
    description: 'Data-driven insights to measure success and refine your strategy. We provide comprehensive reports that are easy to understand and act upon.'
  },
  {
    icon: <LineChart className="h-10 w-10 text-primary" />,
    title: 'Conversion Rate Optimization',
    description: 'Turn more visitors into customers. We analyze user behavior and run A/B tests to improve your website\'s performance and increase conversions.'
  }
];

export default function ServicesPage() {
  return (
    <div className="bg-background">
      <div className="container py-16 md:py-24 px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">Our Services</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            We provide a comprehensive suite of digital marketing services designed to deliver results and grow your business.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {allServices.map((service, index) => (
            <Card key={index} className="flex flex-col items-center text-center p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
              <CardHeader className="p-0">
                <div className="flex items-center justify-center h-20 w-20 rounded-full bg-primary/10 mb-4">
                  {service.icon}
                </div>
                <CardTitle className="font-headline text-2xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="p-0 mt-4">
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
