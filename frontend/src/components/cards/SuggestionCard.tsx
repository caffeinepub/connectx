import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AISuggestion } from '@/utils/dummyData';
import { Users, BookOpen, Lightbulb } from 'lucide-react';

interface SuggestionCardProps {
  suggestion: AISuggestion;
}

export default function SuggestionCard({ suggestion }: SuggestionCardProps) {
  const getIcon = () => {
    switch (suggestion.type) {
      case 'teammate':
        return <Users className="w-5 h-5 text-primary" />;
      case 'skill':
        return <BookOpen className="w-5 h-5 text-secondary" />;
      case 'domain':
        return <Lightbulb className="w-5 h-5 text-primary" />;
    }
  };

  return (
    <Card className="glass-card-hover">
      <CardContent className="pt-6">
        <div className="flex items-start space-x-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
            {getIcon()}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold truncate">{suggestion.title}</h3>
              <Badge variant="secondary" className="text-xs ml-2">
                {suggestion.relevance}% match
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground">{suggestion.description}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
