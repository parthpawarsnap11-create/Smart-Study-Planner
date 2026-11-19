import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Clock, Calendar } from "lucide-react";
import { format } from "date-fns";

interface StudySessionCardProps {
  subject: string;
  subjectColor: string;
  topic: string;
  date: Date;
  startTime: string;
  endTime: string;
  duration: number;
  completed: boolean;
  onToggleComplete?: (completed: boolean) => void;
  onReschedule?: () => void;
}

export default function StudySessionCard({
  subject,
  subjectColor,
  topic,
  date,
  startTime,
  endTime,
  duration,
  completed,
  onToggleComplete,
  onReschedule,
}: StudySessionCardProps) {
  return (
    <Card className={`hover-elevate ${completed ? "opacity-75" : ""}`}>
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <Checkbox
            checked={completed}
            onCheckedChange={(checked) => {
              console.log(`Session ${completed ? 'uncompleted' : 'completed'}`);
              onToggleComplete?.(checked as boolean);
            }}
            className="mt-1"
            data-testid={`checkbox-session-${topic}`}
          />
          <div className="flex-1 min-w-0 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <div
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ backgroundColor: subjectColor }}
                  />
                  <h4 className="font-semibold truncate" data-testid={`text-session-subject-${topic}`}>
                    {subject}
                  </h4>
                </div>
                <p className="text-sm text-muted-foreground truncate">{topic}</p>
              </div>
              <Badge variant="secondary" className="text-xs whitespace-nowrap">
                {duration} min
              </Badge>
            </div>
            
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                <span data-testid={`text-session-date-${topic}`}>{format(date, "MMM dd")}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span data-testid={`text-session-time-${topic}`}>
                  {startTime} - {endTime}
                </span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
