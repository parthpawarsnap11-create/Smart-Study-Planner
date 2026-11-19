import StudySessionCard from '../StudySessionCard';
import { useState } from 'react';

export default function StudySessionCardExample() {
  const [completed, setCompleted] = useState(false);

  return (
    <div className="p-6 max-w-md">
      <StudySessionCard
        subject="Physics"
        subjectColor="#8b5cf6"
        topic="Newton's Laws of Motion"
        date={new Date('2025-10-30')}
        startTime="09:00"
        endTime="10:30"
        duration={90}
        completed={completed}
        onToggleComplete={setCompleted}
        onReschedule={() => console.log('Reschedule clicked')}
      />
    </div>
  );
}
