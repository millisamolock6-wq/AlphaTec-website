'use server';

import { z } from 'zod';

const contactFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  email: z.string().email('Please enter a valid email address.'),
  message: z.string().min(10, 'Message must be at least 10 characters.'),
});

export async function submitContactForm(formData: FormData) {
  const parsed = contactFormSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message'),
  });

  if (!parsed.success) {
    // This is a simplified error message. In a real app, you might want to return detailed errors.
    return { success: false, message: 'Invalid form data. Please check your inputs and try again.' };
  }

  // In a real application, you would send an email, save to a database, etc.
  console.log('New contact form submission:', parsed.data);
  
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  return { success: true, message: 'Thank you for your message! We will get back to you soon.' };
}
