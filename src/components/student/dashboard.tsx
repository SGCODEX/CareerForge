import type { Student } from '@/lib/types';
import AiRecommendations from './ai-recommendations';
import { ProfileCard } from './profile-card';

interface StudentDashboardProps {
  student: Student;
}

export default function StudentDashboard({ student }: StudentDashboardProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-1 space-y-8">
        <ProfileCard student={student} />
      </div>
      <div className="lg:col-span-2">
        <AiRecommendations student={student} />
      </div>
    </div>
  );
}
