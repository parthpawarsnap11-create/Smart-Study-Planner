import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Calendar, Clock, MoreVertical } from "lucide-react";
import { format } from "date-fns";

interface SubjectCardProps {
  name: string;
  color: string;
  priority: number;
  examDate?: Date;
  progress: number;
  hoursStudied: number;
  totalHours: number;
  onEdit?: () => void;
  onDelete?: () => void;
}

export default function SubjectCard({
  name,
  color,
  priority,
  examDate,
  progress,
  hoursStudied,
  totalHours,
  onEdit,
  onDelete,
}: SubjectCardProps) {
  const priorityLabel = ["Low", "Medium", "High"][priority - 1] || "Medium";

  return (
    <Card className="hover-elevate">
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-3">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div
            className="w-3 h-12 rounded-sm flex-shrink-0"
            style={{ backgroundColor: color }}
          />
          <div className="flex-1 min-w-0">
            <CardTitle className="text-lg truncate">{name}</CardTitle>
            <Badge variant="secondary" className="mt-1.5 text-xs">
              {priorityLabel} Priority
            </Badge>
          </div>
        </div>
        <Button
          size="icon"
          variant="ghost"
          onClick={() => {
            console.log("Subject options clicked");
            onEdit?.();
          }}
          data-testid={`button-subject-options-${name}`}
        >
          <MoreVertical className="w-4 h-4" />
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-semibold">{progress}%</span>
          </div>
          <Progress value={progress} className="h-2" data-testid={`progress-${name}`} />
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Studied</p>
              <p className="font-semibold" data-testid={`text-hours-${name}`}>
                {hoursStudied}/{totalHours}h
              </p>
            </div>
          </div>
          {examDate && (
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Exam</p>
                <p className="font-semibold" data-testid={`text-exam-date-${name}`}>
                  {format(examDate, "MMM dd")}
                </p>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
