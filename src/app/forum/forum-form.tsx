'use client';

import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, Wand2, Lightbulb } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { getSuggestions } from './actions';

const FormSchema = z.object({
  question: z.string().min(10, { message: 'Please ask a more detailed question (at least 10 characters).' }),
});

type FormValues = z.infer<typeof FormSchema>;

export function ForumForm() {
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      question: '',
    },
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsLoading(true);
    setError(null);
    setSuggestions([]);
    
    const result = await getSuggestions(data);

    if ('error' in result) {
      setError(result.error);
    } else {
      setSuggestions(result.suggestions);
    }
    setIsLoading(false);
  };

  return (
    <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <Wand2 className="h-6 w-6 text-primary" />
            Ask our AI Assistant
          </CardTitle>
          <CardDescription>Have a digital marketing question? Get instant suggestions and resources from our AI-powered tool.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="question"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Question</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., 'What are the best strategies for B2B lead generation on LinkedIn?'"
                        className="min-h-[120px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Getting Suggestions...
                  </>
                ) : (
                  'Get AI Suggestions'
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <div className="mt-8 md:mt-0">
          <h2 className="font-headline text-2xl font-bold mb-4">Suggestions</h2>
          {isLoading && (
             <div className="space-y-4">
                <div className="h-8 w-full animate-pulse rounded-md bg-muted-foreground/20"></div>
                <div className="h-8 w-3/4 animate-pulse rounded-md bg-muted-foreground/20"></div>
                <div className="h-8 w-full animate-pulse rounded-md bg-muted-foreground/20"></div>
             </div>
          )}
          {error && <p className="text-destructive">{error}</p>}
          {!isLoading && !error && suggestions.length > 0 && (
            <Card className="bg-primary/5">
                <CardContent className="p-6">
                    <ul className="space-y-4">
                        {suggestions.map((suggestion, index) => (
                            <li key={index} className="flex items-start gap-3">
                                <Lightbulb className="h-5 w-5 flex-shrink-0 text-primary mt-1" />
                                <span>{suggestion}</span>
                            </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
          )}
          {!isLoading && !error && suggestions.length === 0 && (
              <div className="text-center py-10 px-4 border-2 border-dashed rounded-lg">
                  <p className="text-muted-foreground">Your AI-powered suggestions will appear here.</p>
              </div>
          )}
      </div>
    </div>
  );
}
