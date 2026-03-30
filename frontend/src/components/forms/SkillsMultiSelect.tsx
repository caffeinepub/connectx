import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { X } from 'lucide-react';
import { SKILLS_OPTIONS } from '@/utils/dummyData';

interface SkillsMultiSelectProps {
  value: string[];
  onChange: (skills: string[]) => void;
  label?: string;
}

export default function SkillsMultiSelect({ value, onChange, label = 'Skills' }: SkillsMultiSelectProps) {
  const [search, setSearch] = useState('');

  const handleToggle = (skill: string) => {
    if (value.includes(skill)) {
      onChange(value.filter(s => s !== skill));
    } else {
      onChange([...value, skill]);
    }
  };

  const filteredSkills = SKILLS_OPTIONS.filter(skill =>
    skill.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-3">
      <Label>{label}</Label>
      <Input
        placeholder="Search skills..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto p-2 border rounded-lg">
        {filteredSkills.map((skill) => (
          <Badge
            key={skill}
            variant={value.includes(skill) ? 'default' : 'outline'}
            className="cursor-pointer hover:bg-primary/20 transition-colors"
            onClick={() => handleToggle(skill)}
          >
            {skill}
            {value.includes(skill) && (
              <X className="w-3 h-3 ml-1" />
            )}
          </Badge>
        ))}
      </div>
      {value.length > 0 && (
        <div className="flex flex-wrap gap-2">
          <span className="text-sm text-muted-foreground">Selected:</span>
          {value.map((skill) => (
            <Badge key={skill} variant="secondary">
              {skill}
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}
