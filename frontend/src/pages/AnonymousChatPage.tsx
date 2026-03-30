import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ChatWindow } from '../components';
import { dummyChatMessages, ChatMessage } from '@/utils/dummyData';
import { Shuffle, Eye, Flag } from 'lucide-react';
import { toast } from 'sonner';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

export default function AnonymousChatPage() {
  const [isMatched, setIsMatched] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isMatching, setIsMatching] = useState(false);
  const [showReportDialog, setShowReportDialog] = useState(false);

  const handleRandomMatch = async () => {
    setIsMatching(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsMatched(true);
    setMessages(dummyChatMessages);
    setIsMatching(false);
    toast.success('Matched with a peer! Start chatting.');
  };

  const handleSendMessage = (content: string) => {
    const newMessage: ChatMessage = {
      id: String(messages.length + 1),
      sender: 'user',
      content,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages([...messages, newMessage]);
  };

  const handleRevealIdentity = () => {
    toast.info('Identity reveal request sent to your chat partner.');
  };

  const handleReport = () => {
    setShowReportDialog(false);
    toast.success('User reported. Thank you for keeping ConnectX safe.');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Anonymous Chat</h1>
        <p className="text-muted-foreground">Connect with peers anonymously and have meaningful conversations.</p>
      </div>

      {!isMatched ? (
        <Card className="glass-card">
          <CardContent className="pt-12 pb-12 text-center">
            <div className="max-w-md mx-auto space-y-6">
              <div className="w-20 h-20 rounded-full gradient-primary flex items-center justify-center mx-auto">
                <Shuffle className="w-10 h-10 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-2">Find a Chat Partner</h2>
                <p className="text-muted-foreground">
                  Click the button below to be randomly matched with another student
                </p>
              </div>
              <Button 
                size="lg" 
                className="gradient-primary text-white"
                onClick={handleRandomMatch}
                disabled={isMatching}
              >
                {isMatching ? 'Finding Match...' : 'Random Match'}
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-3">
            <Button variant="outline" onClick={handleRevealIdentity}>
              <Eye className="w-4 h-4 mr-2" />
              Reveal Identity
            </Button>
            <Button variant="outline" onClick={() => setShowReportDialog(true)}>
              <Flag className="w-4 h-4 mr-2" />
              Report User
            </Button>
            <Button 
              variant="outline" 
              onClick={() => {
                setIsMatched(false);
                setMessages([]);
                toast.info('Chat ended. Find a new match anytime.');
              }}
            >
              End Chat
            </Button>
          </div>
          
          <ChatWindow
            messages={messages}
            onSendMessage={handleSendMessage}
            title="Anonymous Chat"
            placeholder="Type your message..."
          />
        </div>
      )}

      <AlertDialog open={showReportDialog} onOpenChange={setShowReportDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Report User</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to report this user? This action will notify our moderation team.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleReport} className="bg-destructive text-destructive-foreground">
              Report
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
