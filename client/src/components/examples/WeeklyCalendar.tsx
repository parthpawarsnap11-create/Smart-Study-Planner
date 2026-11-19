import WeeklyCalendar from '../WeeklyCalendar';

export default function WeeklyCalendarExample() {
  const mockSessions = [
    {
      id: '1',
      subject: 'Mathematics',
      topic: 'Calculus',
      color: '#3b82f6',
      startTime: '09:00',
      endTime: '10:00',
      dayIndex: 1,
    },
    {
      id: '2',
      subject: 'Physics',
      topic: 'Mechanics',
      color: '#8b5cf6',
      startTime: '10:00',
      endTime: '11:00',
      dayIndex: 1,
    },
    {
      id: '3',
      subject: 'Chemistry',
      topic: 'Organic Chemistry',
      color: '#10b981',
      startTime: '14:00',
      endTime: '15:00',
      dayIndex: 3,
    },
  ];

  return (
    <div className="p-6">
      <WeeklyCalendar
        sessions={mockSessions}
        onSessionClick={(session) => console.log('Session clicked:', session)}
      />
    </div>
  );
}
