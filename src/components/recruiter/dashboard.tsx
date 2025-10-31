import type { Student } from '@/lib/types';
import CandidateList from './candidate-list';

interface RecruiterDashboardProps {
  students: Student[];
}

export default function RecruiterDashboard({ students }: RecruiterDashboardProps) {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Recruiter Dashboard</h1>
        <p className="text-muted-foreground">Find the perfect candidates for your roles.</p>
      </div>

      <CandidateList students={students} />
    </div>
  );
}
