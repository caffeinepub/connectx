import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { X } from 'lucide-react';
import { useState } from 'react';
import { SKILLS_OPTIONS, BRANCHES } from '@/utils/dummyData';

interface FilterPanelProps {
  onFilterChange: (filters: {
    skills: string[];
    techStack: string[];
    branch: string[];
    club: string[];
  }) => void;
}

export default function FilterPanel({ onFilterChange }: FilterPanelProps) {
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [selectedBranches, setSelectedBranches] = useState<string[]>([]);
  const [skillSearch, setSkillSearch] = useState('');

  const handleSkillToggle = (skill: string) => {
    const newSkills = selectedSkills.includes(skill)
      ? selectedSkills.filter(s => s !== skill)
      : [...selectedSkills, skill];
    setSelectedSkills(newSkills);
    onFilterChange({
      skills: newSkills,
      techStack: newSkills,
      branch: selectedBranches,
      club: []
    });
  };

  const handleBranchToggle = (branch: string) => {
    const newBranches = selectedBranches.includes(branch)
      ? selectedBranches.filter(b => b !== branch)
      : [...selectedBranches, branch];
    setSelectedBranches(newBranches);
    onFilterChange({
      skills: selectedSkills,
      techStack: selectedSkills,
      branch: newBranches,
      club: []
    });
  };

  const handleClearAll = () => {
    setSelectedSkills([]);
    setSelectedBranches([]);
    onFilterChange({
      skills: [],
      techStack: [],
      branch: [],
      club: []
    });
  };

  const filteredSkills = SKILLS_OPTIONS.filter(skill =>
    skill.toLowerCase().includes(skillSearch.toLowerCase())
  );

  return (
    <Card className="glass-card">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Filters</CardTitle>
          {(selectedSkills.length > 0 || selectedBranches.length > 0) && (
            <Button variant="ghost" size="sm" onClick={handleClearAll}>
              Clear All
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Skills Filter */}
        <div>
          <Label className="mb-3 block">Skills & Tech Stack</Label>
          <Input
            placeholder="Search skills..."
            value={skillSearch}
            onChange={(e) => setSkillSearch(e.target.value)}
            className="mb-3"
          />
          <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto">
            {filteredSkills.map((skill) => (
              <Badge
                key={skill}
                variant={selectedSkills.includes(skill) ? 'default' : 'outline'}
                className="cursor-pointer hover:bg-primary/20 transition-colors"
                onClick={() => handleSkillToggle(skill)}
              >
                {skill}
                {selectedSkills.includes(skill) && (
                  <X className="w-3 h-3 ml-1" />
                )}
              </Badge>
            ))}
          </div>
        </div>

        {/* Branch Filter */}
        <div>
          <Label className="mb-3 block">Branch</Label>
          <div className="flex flex-wrap gap-2">
            {BRANCHES.map((branch) => (
              <Badge
                key={branch}
                variant={selectedBranches.includes(branch) ? 'default' : 'outline'}
                className="cursor-pointer hover:bg-primary/20 transition-colors"
                onClick={() => handleBranchToggle(branch)}
              >
                {branch}
                {selectedBranches.includes(branch) && (
                  <X className="w-3 h-3 ml-1" />
                )}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
