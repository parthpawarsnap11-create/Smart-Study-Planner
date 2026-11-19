import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Sparkles } from "lucide-react";

interface GenerateScheduleFormProps {
  onGenerate?: (params: {
    dailyHours: number;
    breakDuration: number;
    startTime: string;
  }) => void;
}

export default function GenerateScheduleForm({ onGenerate }: GenerateScheduleFormProps) {
  const [dailyHours, setDailyHours] = useState([6]);
  const [breakDuration, setBreakDuration] = useState([15]);
  const [startTime, setStartTime] = useState("09:00");

  const handleGenerate = () => {
    console.log('Generating schedule with:', {
      dailyHours: dailyHours[0],
      breakDuration: breakDuration[0],
      startTime,
    });
    onGenerate?.({
      dailyHours: dailyHours[0],
      breakDuration: breakDuration[0],
      startTime,
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Generate Study Schedule</CardTitle>
        <CardDescription>
          Customize your daily study preferences to create an optimized schedule
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label htmlFor="daily-hours">Daily Study Hours</Label>
            <span className="text-sm font-semibold" data-testid="text-daily-hours">
              {dailyHours[0]} hours
            </span>
          </div>
          <Slider
            id="daily-hours"
            min={1}
            max={12}
            step={0.5}
            value={dailyHours}
            onValueChange={setDailyHours}
            data-testid="slider-daily-hours"
          />
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label htmlFor="break-duration">Break Duration</Label>
            <span className="text-sm font-semibold" data-testid="text-break-duration">
              {breakDuration[0]} minutes
            </span>
          </div>
          <Slider
            id="break-duration"
            min={5}
            max={60}
            step={5}
            value={breakDuration}
            onValueChange={setBreakDuration}
            data-testid="slider-break-duration"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="start-time">Start Time</Label>
          <Input
            id="start-time"
            type="time"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
            data-testid="input-start-time"
          />
        </div>

        <Button onClick={handleGenerate} className="w-full" data-testid="button-generate-schedule">
          <Sparkles className="w-4 h-4 mr-2" />
          Generate Schedule
        </Button>
      </CardContent>
    </Card>
  );
}
