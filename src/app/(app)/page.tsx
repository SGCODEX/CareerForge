'use client';

import { useRole } from '@/hooks/use-role';
import StudentDashboard from '@/components/student/dashboard';
import FacultyDashboard from '@/components/faculty/dashboard';
import RecruiterDashboard from '@/components/recruiter/dashboard';

export default function DashboardPage() {
  const { role, currentStudent, allStudents } = useRole();

  const renderDashboard = () => {
    switch (role) {
      case 'student':
        return <StudentDashboard student={currentStudent} />;
      case 'faculty':
        return <FacultyDashboard students={allStudents} />;
      case 'recruiter':
        return <RecruiterDashboard students={allStudents} />;
      default:
        return null;
    }
  };

  return <div className="w-full">{renderDashboard()}</div>;
}
