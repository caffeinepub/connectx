import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Club } from '@/utils/dummyData';
import { Building2 } from 'lucide-react';
import { toast } from 'sonner';

interface ClubCardProps {
  club: Club;
}

export default function ClubCard({ club }: ClubCardProps) {
  const handleJoin = () => {
    toast.success(`Joined ${club.name}! Welcome to the community.`);
  };

  return (
    <Card className="glass-card-hover h-full flex flex-col">
      <CardHeader>
        <div className="flex items-start space-x-3">
          <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center">
            <Building2 className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <CardTitle>{club.name}</CardTitle>
            <Badge variant="outline" className="mt-1">
              {club.category}
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-1">
        <p className="text-sm text-muted-foreground mb-4">{club.description}</p>
        <p className="text-sm font-medium">{club.members} members</p>
        <p className="text-xs text-muted-foreground">{club.projects.length} active projects</p>
      </CardContent>
      <CardFooter>
        <Button onClick={handleJoin} className="w-full gradient-primary text-white">
          Join Club
        </Button>
      </CardFooter>
    </Card>
  );
}
