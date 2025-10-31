'use server';

import { z } from 'zod';
import { jobs } from './data';
import { revalidatePath } from 'next/cache';

const JobSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  company: z.string().min(1, 'Company is required'),
  location: z.string().min(1, 'Location is required'),
  description: z.string().min(1, 'Description is required'),
  requiredSkills: z.string().min(1, 'Skills are required'),
});

export async function addJob(formData: FormData) {
  const validatedFields = JobSchema.safeParse({
    title: formData.get('title'),
    company: formData.get('company'),
    location: formData.get('location'),
    description: formData.get('description'),
    requiredSkills: formData.get('requiredSkills'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const newJob = {
      id: jobs.length + 1,
      ...validatedFields.data,
      requiredSkills: validatedFields.data.requiredSkills.split(',').map(skill => skill.trim()),
    };
    
    // In a real app, you'd save this to a database.
    // Here we're just pushing to an in-memory array.
    jobs.unshift(newJob);

    // Revalidate the jobs page to show the new job
    revalidatePath('/jobs');

    return { success: true, message: 'Job posted successfully!' };
  } catch (error) {
    return { success: false, message: 'Failed to post job.' };
  }
}
