import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { format, startOfWeek, addDays } from "date-fns";

interface TimeSlot {
  id: string;
  subject: string;
  topic: string;
  color: string;
  startTime: string;
  endTime: string;
  dayIndex: number;
}

interface WeeklyCalendarProps {
  weekStart?: Date;
  sessions: TimeSlot[];
  onSessionClick?: (session: TimeSlot) => void;
}

export default function WeeklyCalendar({
  weekStart = new Date(),
  sessions,
  onSessionClick,
}: WeeklyCalendarProps) {
  const days = Array.from({ length: 7 }, (_, i) => {
    const date = addDays(startOfWeek(weekStart), i);
    return {
      date,
      dayName: format(date, "EEE"),
      dayNumber: format(date, "dd"),
    };
  });

  const timeSlots = [
    "06:00", "07:00", "08:00", "09:00", "10:00", "11:00",
    "12:00", "13:00", "14:00", "15:00", "16:00", "17:00",
    "18:00", "19:00", "20:00", "21:00", "22:00",
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Weekly Schedule</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <div className="min-w-[800px]">
            <div className="grid grid-cols-8 border-b">
              <div className="p-3 text-sm font-semibold border-r bg-muted/30">Time</div>
              {days.map((day, idx) => (
                <div
                  key={idx}
                  className="p-3 text-center border-r last:border-r-0"
                  data-testid={`calendar-day-${idx}`}
                >
                  <div className="text-xs text-muted-foreground">{day.dayName}</div>
                  <div className="text-sm font-semibold mt-0.5">{day.dayNumber}</div>
                </div>
              ))}
            </div>

            <div className="max-h-[500px] overflow-y-auto">
              {timeSlots.map((time, timeIdx) => (
                <div key={time} className="grid grid-cols-8 border-b last:border-b-0 min-h-[60px]">
                  <div className="p-2 text-xs text-muted-foreground border-r bg-muted/20 flex items-start">
                    {time}
                  </div>
                  {days.map((day, dayIdx) => {
                    const daySession = sessions.find(
                      (s) => s.dayIndex === dayIdx && s.startTime === time
                    );
                    return (
                      <div
                        key={dayIdx}
                        className="border-r last:border-r-0 p-1 hover-elevate cursor-pointer"
                        onClick={() => daySession && onSessionClick?.(daySession)}
                        data-testid={`calendar-slot-${dayIdx}-${timeIdx}`}
                      >
                        {daySession && (
                          <div
                            className="p-2 rounded h-full text-xs"
                            style={{
                              backgroundColor: `${daySession.color}20`,
                              borderLeft: `3px solid ${daySession.color}`,
                            }}
                          >
                            <div className="font-semibold truncate">{daySession.subject}</div>
                            <div className="text-muted-foreground truncate mt-0.5">
                              {daySession.topic}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
