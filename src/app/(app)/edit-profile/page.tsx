'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { useRole } from '@/hooks/use-role';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const formSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  careerGoal: z.string().min(1, 'Career goal is required'),
  college: z.string().min(1, 'College is required'),
  department: z.string().min(1, 'Department is required'),
  cgpa: z.coerce.number().min(0, 'CGPA must be positive').max(10, 'CGPA cannot be more than 10'),
  skills: z.string().min(1, 'At least one skill is required'),
});

export default function EditProfilePage() {
  const { toast } = useToast();
  const router = useRouter();
  const { currentStudent, updateStudent } = useRole();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: currentStudent.name,
      email: currentStudent.email,
      careerGoal: currentStudent.careerGoal,
      college: currentStudent.college,
      department: currentStudent.department,
      cgpa: currentStudent.cgpa,
      skills: currentStudent.skills.join(', '),
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    updateStudent({
        ...currentStudent,
        ...values,
        skills: values.skills.split(',').map(s => s.trim()),
    });
    toast({
      title: 'Success!',
      description: 'Your profile has been updated.',
    });
    router.push('/');
  }

  return (
    <div className="max-w-2xl mx-auto">
        <Card>
            <CardHeader>
                <CardTitle>Edit Your Profile</CardTitle>
                <CardDescription>Update your profile information below.</CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                          <FormItem>
                          <FormLabel>Full Name</FormLabel>                          <FormControl>
                              <Input placeholder="e.g., Alex Johnson" {...field} />
                          </FormControl>
                          <FormMessage />
                          </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                          <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                              <Input type="email" placeholder="e.g., alex.j@university.edu" {...field} />
                          </FormControl>
                          <FormMessage />
                          </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="careerGoal"
                      render={({ field }) => (
                          <FormItem>
                          <FormLabel>Career Goal</FormLabel>
                          <FormControl>
                              <Input placeholder="e.g., Software Engineer" {...field} />
                          </FormControl>
                          <FormMessage />
                          </FormItem>
                      )}
                    />
                     <FormField
                      control={form.control}
                      name="college"
                      render={({ field }) => (
                          <FormItem>
                          <FormLabel>College</FormLabel>
                          <FormControl>
                              <Input placeholder="e.g., University of Engineering" {...field} />
                          </FormControl>
                          <FormMessage />
                          </FormItem>
                      )}
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="department"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Department</FormLabel>
                            <FormControl>
                                <Input placeholder="e.g., Computer Science" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="cgpa"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>CGPA</FormLabel>
                            <FormControl>
                                <Input type="number" step="0.1" placeholder="e.g., 8.5" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                    control={form.control}
                    name="skills"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Skills</FormLabel>
                        <FormControl>
                            <Input placeholder="e.g., React, Node.js, Python" {...field} />
                        </FormControl>
                        <FormDescription>
                            Enter your skills separated by commas.
                        </FormDescription>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <Button type="submit" disabled={form.formState.isSubmitting}>
                    {form.formState.isSubmitting ? 'Saving...' : 'Save Changes'}
                    </Button>
                </form>
                </Form>
            </CardContent>
        </Card>
    </div>
  );
}
