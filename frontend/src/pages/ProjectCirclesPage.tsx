import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { CircleCard, CreateCircleModal } from '../components';
import { dummyCircles } from '@/utils/dummyData';
import { Plus } from 'lucide-react';

export default function ProjectCirclesPage() {
  const [showCreateModal, setShowCreateModal] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Project Circles</h1>
          <p className="text-muted-foreground">Collaborate with teams on exciting projects</p>
        </div>
        <Button 
          className="gradient-primary text-white"
          onClick={() => setShowCreateModal(true)}
        >
          <Plus className="w-4 h-4 mr-2" />
          Create Circle
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {dummyCircles.map((circle) => (
          <CircleCard key={circle.id} circle={circle} />
        ))}
      </div>

      <CreateCircleModal open={showCreateModal} onOpenChange={setShowCreateModal} />
    </div>
  );
}
