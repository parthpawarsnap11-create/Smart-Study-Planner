import ProgressChart from "@/components/ProgressChart";
import SubjectCard from "@/components/SubjectCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Flame, Target, TrendingUp } from "lucide-react";

export default function Progress() {
  const subjects = [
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
  ];

  const weeklyData = [
    { subject: "Mathematics", hours: 12, color: "#3b82f6" },
    { subject: "Physics", hours: 8, color: "#8b5cf6" },
    { subject: "Chemistry", hours: 10, color: "#10b981" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold" data-testid="text-progress-title">
          Progress Tracking
        </h1>
        <p className="text-muted-foreground mt-1">
          Monitor your study achievements and consistency
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Study Streak</CardTitle>
            <Flame className="w-4 h-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-streak">
              12 days
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Keep it going!
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Weekly Goal</CardTitle>
            <Target className="w-4 h-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-weekly-goal">
              85%
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              34/40 hours completed
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Improvement</CardTitle>
            <TrendingUp className="w-4 h-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-improvement">
              +23%
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              From last week
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <ProgressChart data={weeklyData} type="bar" />
        <ProgressChart
          data={weeklyData}
          type="pie"
          title="Time Distribution"
          description="Percentage breakdown by subject"
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-semibold">Subject Progress</h2>
          <Badge variant="secondary">3 Active</Badge>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {subjects.map((subject) => (
            <SubjectCard key={subject.id} {...subject} />
          ))}
        </div>
      </div>
    </div>
  );
}
