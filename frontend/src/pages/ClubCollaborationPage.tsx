import { ClubCard, ClubProjectsList } from '../components';
import { dummyClubs } from '@/utils/dummyData';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function ClubCollaborationPage() {
  const allProjects = dummyClubs.flatMap(club => club.projects);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Club Collaboration</h1>
        <p className="text-muted-foreground">Join clubs and participate in exciting projects</p>
      </div>

      <Tabs defaultValue="clubs" className="w-full">
        <TabsList>
          <TabsTrigger value="clubs">Clubs</TabsTrigger>
          <TabsTrigger value="projects">All Projects</TabsTrigger>
        </TabsList>
        
        <TabsContent value="clubs" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dummyClubs.map((club) => (
              <ClubCard key={club.id} club={club} />
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="projects" className="mt-6">
          <ClubProjectsList projects={allProjects} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
