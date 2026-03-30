import { useParams } from '@tanstack/react-router';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ChatWindow, CircleMembersList, CircleFilesSection, CircleTasksSection } from '../components';
import { dummyCircles, dummyChatMessages, ChatMessage } from '@/utils/dummyData';
import { Users, ArrowLeft } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { useState } from 'react';

export default function CircleDetailPage() {
  const { circleId } = useParams({ strict: false });
  const circle = dummyCircles.find(c => c.id === circleId);
  const [messages, setMessages] = useState<ChatMessage[]>(dummyChatMessages);

  if (!circle) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Circle not found</p>
        <Link to="/dashboard/project-circles">
          <Button variant="outline" className="mt-4">
            Back to Circles
          </Button>
        </Link>
      </div>
    );
  }

  const handleSendMessage = (content: string) => {
    const newMessage: ChatMessage = {
      id: String(messages.length + 1),
      sender: 'user',
      content,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages([...messages, newMessage]);
  };

  return (
    <div className="space-y-6">
      <div>
        <Link to="/dashboard/project-circles">
          <Button variant="ghost" size="sm" className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Circles
          </Button>
        </Link>
        <div className="flex items-start space-x-4">
          <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center">
            <Users className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-2">{circle.name}</h1>
            <p className="text-muted-foreground mb-3">{circle.description}</p>
            <div className="flex flex-wrap gap-2">
              {circle.skills.map((skill) => (
                <Badge key={skill} variant="secondary">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Tabs defaultValue="chat" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="chat">Chat</TabsTrigger>
          <TabsTrigger value="members">Members</TabsTrigger>
          <TabsTrigger value="files">Files</TabsTrigger>
          <TabsTrigger value="tasks">Tasks</TabsTrigger>
        </TabsList>
        
        <TabsContent value="chat" className="mt-6">
          <ChatWindow
            messages={messages}
            onSendMessage={handleSendMessage}
            title={`${circle.name} Chat`}
          />
        </TabsContent>
        
        <TabsContent value="members" className="mt-6">
          <CircleMembersList members={circle.members} />
        </TabsContent>
        
        <TabsContent value="files" className="mt-6">
          <CircleFilesSection />
        </TabsContent>
        
        <TabsContent value="tasks" className="mt-6">
          <CircleTasksSection />
        </TabsContent>
      </Tabs>
    </div>
  );
}
