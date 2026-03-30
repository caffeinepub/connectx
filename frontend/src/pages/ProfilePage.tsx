import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { EditProfileModal } from '../components';
import { getCurrentProfile, updateProfile } from '@/utils/profileState';
import { User as UserIcon, Mail, GraduationCap, Building2, Edit } from 'lucide-react';
import { User } from '@/utils/dummyData';

export default function ProfilePage() {
  const [profile, setProfile] = useState<User>(getCurrentProfile());
  const [showEditModal, setShowEditModal] = useState(false);

  const handleSave = (updates: Partial<User>) => {
    updateProfile(updates);
    setProfile(getCurrentProfile());
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Profile</h1>
          <p className="text-muted-foreground">Manage your account information</p>
        </div>
        <Button 
          className="gradient-primary text-white"
          onClick={() => setShowEditModal(true)}
        >
          <Edit className="w-4 h-4 mr-2" />
          Edit Profile
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Overview */}
        <Card className="glass-card lg:col-span-1">
          <CardContent className="pt-6 text-center">
            <Avatar className="w-24 h-24 mx-auto mb-4">
              <AvatarFallback className="gradient-primary text-white text-2xl">
                {profile.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <h2 className="text-2xl font-bold mb-1">{profile.name}</h2>
            <p className="text-muted-foreground mb-4">{profile.email}</p>
            <div className="space-y-2 text-left">
              <div className="flex items-center space-x-2 text-sm">
                <Building2 className="w-4 h-4 text-muted-foreground" />
                <span>{profile.college}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <GraduationCap className="w-4 h-4 text-muted-foreground" />
                <span>{profile.branch}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Detailed Information */}
        <div className="lg:col-span-2 space-y-6">
          {/* Skills */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Skills</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {profile.skills.map((skill) => (
                  <Badge key={skill} variant="secondary" className="text-sm">
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Interests */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Interests</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {profile.interests.map((interest) => (
                  <Badge key={interest} variant="outline" className="text-sm">
                    {interest}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Clubs */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Clubs</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {profile.clubs.map((club) => (
                  <div key={club} className="flex items-center space-x-2 p-2 rounded-lg bg-muted/50">
                    <Building2 className="w-4 h-4 text-primary" />
                    <span>{club}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <EditProfileModal
        open={showEditModal}
        onOpenChange={setShowEditModal}
        profile={profile}
        onSave={handleSave}
      />
    </div>
  );
}
