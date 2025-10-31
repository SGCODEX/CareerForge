import type { Student, Job, InterviewExperience } from './types';

export let students: Student[] = [
  {
    id: 1,
    name: 'Alex Johnson',
    department: 'Computer Science',
    college: 'University of Engineering',
    cgpa: 3.8,
    skills: ['React', 'Node.js', 'Python', 'Machine Learning', 'Next.js'],
    email: 'alex.j@university.edu',
    avatarUrl: 'https://picsum.photos/seed/1/100/100',
    careerGoal: 'Software Engineer',
  },
  {
    id: 2,
    name: 'Brenda Smith',
    department: 'Electrical Engineering',
    college: 'University of Engineering',
    cgpa: 3.5,
    skills: ['C++', 'Embedded Systems', 'VHDL', 'MATLAB'],
    email: 'brenda.s@university.edu',
    avatarUrl: 'https://picsum.photos/seed/2/100/100',
    careerGoal: 'Hardware Engineer',
  },
  {
    id: 3,
    name: 'Charlie Brown',
    department: 'Data Science',
    college: 'University of Arts & Sciences',
    cgpa: 3.9,
    skills: ['Python', 'R', 'SQL', 'Tableau', 'Pandas'],
    email: 'charlie.b@university.edu',
    avatarUrl: 'https://picsum.photos/seed/3/100/100',
    careerGoal: 'Data Scientist',
  },
];

export let jobs: Job[] = [
  {
    id: 1,
    title: 'Frontend Developer',
    company: 'Tech Solutions Inc.',
    location: 'Remote',
    description: 'Looking for a skilled React developer to build modern web applications.',
    requiredSkills: ['React', 'JavaScript', 'CSS', 'Next.js'],
  },
  {
    id: 2,
    title: 'Data Scientist',
    company: 'Data Insights Co.',
    location: 'New York, NY',
    description: 'Analyze large datasets to extract meaningful insights and build predictive models.',
    requiredSkills: ['Python', 'Machine Learning', 'SQL', 'R'],
  },
  {
    id: 3,
    title: 'Embedded Systems Engineer',
    company: 'Hardware Innovators',
    location: 'Austin, TX',
    description: 'Design and develop firmware for our next-generation IoT devices.',
    requiredSkills: ['C++', 'Embedded Systems', 'Firmware'],
  },
  {
    id: 4,
    title: 'Full-Stack Engineer',
    company: 'Web Wizards',
    location: 'San Francisco, CA',
    description: 'Join our team to work on both the frontend and backend of our flagship product.',
    requiredSkills: ['React', 'Node.js', 'Express', 'MongoDB'],
  },
];

export const interviewExperiences: InterviewExperience[] = [
  {
    id: 1,
    studentName: 'Aisha Khan',
    company: 'Tech Solutions Inc.',
    role: 'Frontend Developer Intern',
    experience:
      'The interview process was very smooth. It consisted of two technical rounds and one HR round. The technical rounds focused on JavaScript fundamentals and React concepts. I was asked to build a small component.',
    questions: ['What is the virtual DOM?', 'Explain the component lifecycle in React.', 'Implement a debounce function in JavaScript.'],
  },
  {
    id: 2,
    studentName: 'David Lee',
    company: 'Data Insights Co.',
    role: 'Data Science Intern',
    experience:
      'The process had a take-home assignment followed by an on-site interview. The assignment involved cleaning a dataset and building a simple classification model. The on-site focused on my approach to the problem and SQL puzzles.',
    questions: ['Explain the difference between classification and regression.', 'What is overfitting and how do you prevent it?', 'Write a SQL query to find the second-highest salary.'],
  },
  {
    id: 3,
    studentName: 'Sophia Chen',
    company: 'Web Wizards',
    role: 'Full-Stack Engineer',
    experience:
      'There were three rounds. First was an online coding test on HackerRank. The second was a system design round where I had to design a URL shortener. The final round was a behavioral interview with the engineering manager.',
    questions: ['Design a system like TinyURL.', 'How do you handle authentication in a web app?', 'Tell me about a time you had a conflict with a team member.'],
  },
];
