import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { StartupIdea } from '@/utils/dummyData';
import { Lightbulb } from 'lucide-react';
import { toast } from 'sonner';

interface IdeaCardProps {
  idea: StartupIdea;
}

export default function IdeaCard({ idea }: IdeaCardProps) {
  const handleJoin = () => {
    toast.success(`Joined "${idea.title}"! The founder will be notified.`);
  };

  return (
    <Card className="glass-card-hover h-full flex flex-col">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="flex items-center space-x-2">
              <Lightbulb className="w-5 h-5 text-primary" />
              <span>{idea.title}</span>
            </CardTitle>
            <Badge variant="outline" className="mt-2">
              {idea.domain}
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-1">
        <p className="text-sm text-muted-foreground mb-4">{idea.description}</p>
        <div>
          <p className="text-xs font-semibold mb-2">Skills Needed:</p>
          <div className="flex flex-wrap gap-2">
            {idea.skillsNeeded.map((skill) => (
              <Badge key={skill} variant="secondary" className="text-xs">
                {skill}
              </Badge>
            ))}
          </div>
        </div>
        <p className="text-xs text-muted-foreground mt-4">
          Posted by {idea.author}
        </p>
      </CardContent>
      <CardFooter>
        <Button onClick={handleJoin} className="w-full gradient-primary text-white">
          Join Project
        </Button>
      </CardFooter>
    </Card>
  );
}
