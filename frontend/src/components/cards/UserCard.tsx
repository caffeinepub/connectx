import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { User } from '@/utils/dummyData';
import { toast } from 'sonner';

interface UserCardProps {
  user: User;
}

export default function UserCard({ user }: UserCardProps) {
  const handleConnect = () => {
    toast.success(`Connection request sent to ${user.name}!`);
  };

  return (
    <Card className="glass-card-hover">
      <CardContent className="pt-6">
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center text-white font-semibold">
            {user.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-lg truncate">{user.name}</h3>
            <p className="text-sm text-muted-foreground">{user.branch}</p>
            <p className="text-xs text-muted-foreground">{user.college}</p>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {user.skills.slice(0, 4).map((skill) => (
            <Badge key={skill} variant="secondary" className="text-xs">
              {skill}
            </Badge>
          ))}
          {user.skills.length > 4 && (
            <Badge variant="outline" className="text-xs">
              +{user.skills.length - 4}
            </Badge>
          )}
        </div>
      </CardContent>
      <CardFooter>
        <Button onClick={handleConnect} className="w-full gradient-primary text-white">
          Connect
        </Button>
      </CardFooter>
    </Card>
  );
}
