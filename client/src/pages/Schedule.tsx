import { useState } from "react";
import WeeklyCalendar from "@/components/WeeklyCalendar";
import StudySessionCard from "@/components/StudySessionCard";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { format, addWeeks, subWeeks } from "date-fns";

export default function Schedule() {
  const [currentWeek, setCurrentWeek] = useState(new Date());
  const [sessions, setSessions] = useState([
    {
      id: "1",
      subject: "Mathematics",
      color: "#3b82f6",
      topic: "Calculus - Derivatives",
      date: new Date("2025-10-30"),
      startTime: "09:00",
      endTime: "10:30",
      duration: 90,
      completed: true,
      dayIndex: 1,
    },
    {
      id: "2",
      subject: "Physics",
      color: "#8b5cf6",
      topic: "Newton's Laws of Motion",
      date: new Date("2025-10-30"),
      startTime: "10:00",
      endTime: "11:00",
      duration: 60,
      completed: false,
      dayIndex: 1,
    },
    {
      id: "3",
      subject: "Chemistry",
      color: "#10b981",
      topic: "Organic Chemistry Basics",
      date: new Date("2025-11-01"),
      startTime: "14:00",
      endTime: "15:30",
      duration: 90,
      completed: false,
      dayIndex: 3,
    },
  ]);

  const upcomingSessions = sessions
    .filter((s) => !s.completed)
    .sort((a, b) => a.date.getTime() - b.date.getTime())
    .slice(0, 5);

  const handleToggleComplete = (id: string, completed: boolean) => {
    setSessions(
      sessions.map((s) => (s.id === id ? { ...s, completed } : s))
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold" data-testid="text-schedule-title">
          Study Schedule
        </h1>
        <p className="text-muted-foreground mt-1">
          View and manage your weekly study sessions
        </p>
      </div>

      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">
          Week of {format(currentWeek, "MMM dd, yyyy")}
        </h2>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setCurrentWeek(subWeeks(currentWeek, 1))}
            data-testid="button-prev-week"
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <Button
            variant="outline"
            onClick={() => setCurrentWeek(new Date())}
            data-testid="button-current-week"
          >
            Today
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setCurrentWeek(addWeeks(currentWeek, 1))}
            data-testid="button-next-week"
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <WeeklyCalendar
            weekStart={currentWeek}
            sessions={sessions}
            onSessionClick={(session) => console.log("Session clicked:", session)}
          />
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Upcoming Sessions</h3>
          <div className="space-y-3">
            {upcomingSessions.map((session) => (
              <StudySessionCard
                key={session.id}
                subject={session.subject}
                subjectColor={session.color}
                topic={session.topic}
                date={session.date}
                startTime={session.startTime}
                endTime={session.endTime}
                duration={session.duration}
                completed={session.completed}
                onToggleComplete={(completed) =>
                  handleToggleComplete(session.id, completed)
                }
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
