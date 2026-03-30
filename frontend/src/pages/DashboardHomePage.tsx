import { useState, useEffect } from 'react';
import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { WidgetCard, UserCard, CircleCard, IdeaCard, SuggestionCard } from '../components';
import { dummyUsers, dummyCircles, dummyStartupIdeas, dummyAISuggestions } from '@/utils/dummyData';
import { ArrowRight } from 'lucide-react';

export default function DashboardHomePage() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here's what's happening.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Suggested Connections */}
        <WidgetCard
          title="Suggested Connections"
          isLoading={isLoading}
          action={
            <Link to="/dashboard/talent-search">
              <Button variant="ghost" size="sm">
                View All <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          }
        >
          <div className="space-y-4">
            {dummyUsers.slice(0, 2).map((user) => (
              <UserCard key={user.id} user={user} />
            ))}
          </div>
        </WidgetCard>

        {/* Active Circles */}
        <WidgetCard
          title="Active Circles"
          isLoading={isLoading}
          action={
            <Link to="/dashboard/project-circles">
              <Button variant="ghost" size="sm">
                View All <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          }
        >
          <div className="space-y-4">
            {dummyCircles.slice(0, 2).map((circle) => (
              <CircleCard key={circle.id} circle={circle} />
            ))}
          </div>
        </WidgetCard>

        {/* Trending Startup Ideas */}
        <WidgetCard
          title="Trending Startup Ideas"
          isLoading={isLoading}
          action={
            <Link to="/dashboard/startup-ideas">
              <Button variant="ghost" size="sm">
                View All <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          }
        >
          <div className="space-y-4">
            {dummyStartupIdeas.slice(0, 2).map((idea) => (
              <IdeaCard key={idea.id} idea={idea} />
            ))}
          </div>
        </WidgetCard>

        {/* AI Recommendations */}
        <WidgetCard
          title="AI Recommendations"
          isLoading={isLoading}
          action={
            <Link to="/dashboard/ai-suggestions">
              <Button variant="ghost" size="sm">
                View All <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          }
        >
          <div className="space-y-3">
            {dummyAISuggestions.slice(0, 3).map((suggestion) => (
              <SuggestionCard key={suggestion.id} suggestion={suggestion} />
            ))}
          </div>
        </WidgetCard>
      </div>
    </div>
  );
}
