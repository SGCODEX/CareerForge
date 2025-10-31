export type Role = 'student' | 'faculty' | 'recruiter';

export type Student = {
  id: number;
  name: string;
  department: string;
  cgpa: number;
  skills: string[];
  email: string;
  avatarUrl: string;
  college: string;
  careerGoal: string;
};

export type Job = {
  id: number;
  title: string;
  company: string;
  location: string;
  description: string;
  requiredSkills: string[];
};

export type InterviewExperience = {
  id: number;
  studentName: string;
  company: string;
  role: string;
  experience: string;
  questions: string[];
};
