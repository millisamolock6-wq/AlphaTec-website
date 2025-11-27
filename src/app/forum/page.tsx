import { ForumForm } from './forum-form';

export default function ForumPage() {
  return (
    <div className="bg-background">
      <div className="container py-16 md:py-24 px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">Online Forum</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Stuck on a marketing problem? Ask our community and AI assistant for help and discover new ideas.
          </p>
        </div>
        <div className="mt-16">
          <ForumForm />
        </div>
      </div>
    </div>
  );
}
