import { Card, CardContent } from '@/components/ui/card';
import { CheckSquare, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function CircleTasksSection() {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Tasks</h3>
        <Button variant="outline" size="sm">
          <Plus className="w-4 h-4 mr-2" />
          Add Task
        </Button>
      </div>
      
      <Card className="glass-card">
        <CardContent className="pt-6">
          <div className="text-center py-8">
            <CheckSquare className="w-12 h-12 mx-auto text-muted-foreground mb-3" />
            <p className="text-muted-foreground">No tasks created yet</p>
            <p className="text-sm text-muted-foreground mt-1">
              (UI-only placeholder - task management not implemented)
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
