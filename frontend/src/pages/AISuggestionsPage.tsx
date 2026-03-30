import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { SuggestionCard } from '../components';
import { dummyAISuggestions } from '@/utils/dummyData';
import { Users, BookOpen, Lightbulb } from 'lucide-react';

export default function AISuggestionsPage() {
  const teammates = dummyAISuggestions.filter(s => s.type === 'teammate');
  const skills = dummyAISuggestions.filter(s => s.type === 'skill');
  const domains = dummyAISuggestions.filter(s => s.type === 'domain');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">AI Suggestions</h1>
        <p className="text-muted-foreground">Personalized recommendations powered by AI</p>
      </div>

      <div className="space-y-8">
        {/* Suggested Teammates */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Users className="w-5 h-5 text-primary" />
              <span>Suggested Teammates</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {teammates.map((suggestion) => (
                <SuggestionCard key={suggestion.id} suggestion={suggestion} />
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Suggested Skills */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BookOpen className="w-5 h-5 text-secondary" />
              <span>Skills to Learn</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {skills.map((suggestion) => (
                <SuggestionCard key={suggestion.id} suggestion={suggestion} />
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Suggested Domains */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Lightbulb className="w-5 h-5 text-primary" />
              <span>Startup Domains</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {domains.map((suggestion) => (
                <SuggestionCard key={suggestion.id} suggestion={suggestion} />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
