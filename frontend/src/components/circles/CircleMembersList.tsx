import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

interface Member {
  name: string;
  role?: string;
}

interface CircleMembersListProps {
  members: string[];
}

export default function CircleMembersList({ members }: CircleMembersListProps) {
  return (
    <div className="space-y-3">
      {members.map((member, index) => (
        <div key={index} className="flex items-center space-x-3 p-3 rounded-lg glass-card">
          <Avatar>
            <AvatarFallback className="gradient-primary text-white">
              {member.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <p className="font-medium">{member}</p>
            <Badge variant="secondary" className="text-xs mt-1">
              {index === 0 ? 'Admin' : 'Member'}
            </Badge>
          </div>
        </div>
      ))}
    </div>
  );
}
