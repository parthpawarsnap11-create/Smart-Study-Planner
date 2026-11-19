import StatCard from '../StatCard';
import { BookOpen } from 'lucide-react';

export default function StatCardExample() {
  return (
    <div className="p-6 max-w-sm">
      <StatCard
        title="Total Study Hours"
        value="142"
        subtitle="This week: 24 hours"
        icon={BookOpen}
        iconColor="text-primary"
      />
    </div>
  );
}
