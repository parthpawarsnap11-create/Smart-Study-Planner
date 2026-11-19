import { useState } from "react";
import StatCard from "@/components/StatCard";
import SubjectCard from "@/components/SubjectCard";
import AddSubjectDialog from "@/components/AddSubjectDialog";
import GenerateScheduleForm from "@/components/GenerateScheduleForm";
import { BookOpen, Calendar, Clock, TrendingUp } from "lucide-react";

export default function Dashboard() {
  const [subjects, setSubjects] = useState<Array<{
    id: string;
    name: string;
    color: string;
    priority: number;
    examDate?: Date;
    progress: number;
    hoursStudied: number;
    totalHours: number;
  }>>([
    {
      id: "1",
      name: "Mathematics",
      color: "#3b82f6",
      priority: 3,
      examDate: new Date("2025-12-15"),
      progress: 65,
      hoursStudied: 26,
      totalHours: 40,
    },
    {
      id: "2",
      name: "Physics",
      color: "#8b5cf6",
      priority: 3,
      examDate: new Date("2025-12-18"),
      progress: 45,
      hoursStudied: 18,
      totalHours: 40,
    },
    {
      id: "3",
      name: "Chemistry",
      color: "#10b981",
      priority: 2,
      examDate: new Date("2025-12-20"),
      progress: 80,
      hoursStudied: 32,
      totalHours: 40,
    },
  ]);

  const totalHours = subjects.reduce((sum, s) => sum + s.hoursStudied, 0);
  const avgProgress = Math.round(
    subjects.reduce((sum, s) => sum + s.progress, 0) / subjects.length
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold" data-testid="text-dashboard-title">
            Dashboard
          </h1>
          <p className="text-muted-foreground mt-1">
            Track your study progress and manage your schedule
          </p>
        </div>
        <AddSubjectDialog
          onAdd={(subject) => {
            const newSubject = {
              id: Date.now().toString(),
              ...subject,
              progress: 0,
              hoursStudied: 0,
              totalHours: 40,
            };
            setSubjects([...subjects, newSubject]);
          }}
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Study Hours"
          value={totalHours}
          subtitle="This week: 24 hours"
          icon={Clock}
        />
        <StatCard
          title="Active Subjects"
          value={subjects.length}
          subtitle="Currently tracking"
          icon={BookOpen}
        />
        <StatCard
          title="Average Progress"
          value={`${avgProgress}%`}
          subtitle="Across all subjects"
          icon={TrendingUp}
        />
        <StatCard
          title="Upcoming Exams"
          value={subjects.filter((s) => s.examDate).length}
          subtitle="This month"
          icon={Calendar}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div>
            <h2 className="text-2xl font-semibold mb-4">Your Subjects</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {subjects.map((subject) => (
                <SubjectCard key={subject.id} {...subject} />
              ))}
            </div>
          </div>
        </div>
        <div>
          <GenerateScheduleForm />
        </div>
      </div>
    </div>
  );
}
