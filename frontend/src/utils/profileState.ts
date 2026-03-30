import { User, currentUser as initialUser } from './dummyData';

let currentProfile: User = { ...initialUser };

export function getCurrentProfile(): User {
  return { ...currentProfile };
}

export function updateProfile(updates: Partial<User>): void {
  currentProfile = { ...currentProfile, ...updates };
}

export function resetProfile(): void {
  currentProfile = { ...initialUser };
}
