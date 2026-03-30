import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Circle } from '@/utils/dummyData';
import { Users } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';

interface CircleCardProps {
  circle: Circle;
}

export default function CircleCard({ circle }: CircleCardProps) {
  const navigate = useNavigate();

  const handleViewCircle = () => {
    navigate({ to: '/dashboard/project-circles/$circleId', params: { circleId: circle.id } });
  };

  return (
    <Card className="glass-card-hover h-full flex flex-col">
      <CardContent className="pt-6 flex-1">
        <div className="flex items-start space-x-3 mb-4">
          <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center">
            <Users className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-lg">{circle.name}</h3>
            <p className="text-sm text-muted-foreground">{circle.members.length} members</p>
          </div>
        </div>
        <p className="text-sm text-muted-foreground mb-4">{circle.description}</p>
        <div className="flex flex-wrap gap-2">
          {circle.skills.slice(0, 3).map((skill) => (
            <Badge key={skill} variant="secondary" className="text-xs">
              {skill}
            </Badge>
          ))}
          {circle.skills.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{circle.skills.length - 3}
            </Badge>
          )}
        </div>
      </CardContent>
      <CardFooter>
        <Button onClick={handleViewCircle} className="w-full" variant="outline">
          View Circle
        </Button>
      </CardFooter>
    </Card>
  );
}
