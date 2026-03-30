import { User } from './dummyData';

export interface FilterOptions {
  skills: string[];
  techStack: string[];
  branch: string[];
  club: string[];
}

export function filterUsers(users: User[], filters: FilterOptions): User[] {
  return users.filter(user => {
    // Filter by skills
    if (filters.skills.length > 0) {
      const hasSkill = filters.skills.some(skill => 
        user.skills.some(userSkill => 
          userSkill.toLowerCase().includes(skill.toLowerCase())
        )
      );
      if (!hasSkill) return false;
    }

    // Filter by tech stack (same as skills in this context)
    if (filters.techStack.length > 0) {
      const hasTech = filters.techStack.some(tech => 
        user.skills.some(userSkill => 
          userSkill.toLowerCase().includes(tech.toLowerCase())
        )
      );
      if (!hasTech) return false;
    }

    // Filter by branch
    if (filters.branch.length > 0) {
      if (!filters.branch.includes(user.branch)) return false;
    }

    // Filter by club
    if (filters.club.length > 0) {
      const hasClub = filters.club.some(club => 
        user.clubs.some(userClub => 
          userClub.toLowerCase().includes(club.toLowerCase())
        )
      );
      if (!hasClub) return false;
    }

    return true;
  });
}
