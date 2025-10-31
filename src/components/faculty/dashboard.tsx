import type { Student } from '@/lib/types';
import StudentTable from './student-table';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';

interface FacultyDashboardProps {
  students: Student[];
}

export default function FacultyDashboard({ students }: FacultyDashboardProps) {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Faculty Dashboard</h1>
        <p className="text-muted-foreground">Monitor student progress and placements.</p>
      </div>

      <StudentTable students={students} />

      <Card>
        <CardHeader>
            <CardTitle>Placement Analytics</CardTitle>
            <CardDescription>
                Visualize overall student placement data.
            </CardDescription>
        </CardHeader>
        <CardContent>
            <div className="flex items-center justify-center h-48 bg-muted/50 rounded-lg">
                <p className="text-muted-foreground">Analytics dashboard coming soon.</p>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
