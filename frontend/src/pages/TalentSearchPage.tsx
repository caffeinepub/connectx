import { useState } from 'react';
import { UserCard, FilterPanel } from '../components';
import { dummyUsers } from '@/utils/dummyData';
import { filterUsers, FilterOptions } from '@/utils/filtering';

export default function TalentSearchPage() {
  const [filters, setFilters] = useState<FilterOptions>({
    skills: [],
    techStack: [],
    branch: [],
    club: []
  });

  const filteredUsers = filterUsers(dummyUsers, filters);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Talent Search</h1>
        <p className="text-muted-foreground">Find students with specific skills and expertise</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <FilterPanel onFilterChange={setFilters} />
        </div>

        <div className="lg:col-span-3">
          <div className="mb-4">
            <p className="text-sm text-muted-foreground">
              {filteredUsers.length} {filteredUsers.length === 1 ? 'result' : 'results'} found
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredUsers.map((user) => (
              <UserCard key={user.id} user={user} />
            ))}
          </div>
          {filteredUsers.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No users found matching your filters</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
