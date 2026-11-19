import ProgressChart from '../ProgressChart';

export default function ProgressChartExample() {
  const mockData = [
    { subject: 'Math', hours: 12, color: '#3b82f6' },
    { subject: 'Physics', hours: 8, color: '#8b5cf6' },
    { subject: 'Chemistry', hours: 10, color: '#10b981' },
    { subject: 'Biology', hours: 6, color: '#f59e0b' },
  ];

  return (
    <div className="p-6 grid gap-6">
      <ProgressChart data={mockData} type="bar" />
      <ProgressChart data={mockData} type="pie" />
    </div>
  );
}
