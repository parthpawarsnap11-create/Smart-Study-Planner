import SubjectCard from '../SubjectCard';

export default function SubjectCardExample() {
  return (
    <div className="p-6 max-w-sm">
      <SubjectCard
        name="Mathematics"
        color="#3b82f6"
        priority={3}
        examDate={new Date('2025-12-15')}
        progress={65}
        hoursStudied={26}
        totalHours={40}
        onEdit={() => console.log('Edit clicked')}
        onDelete={() => console.log('Delete clicked')}
      />
    </div>
  );
}
