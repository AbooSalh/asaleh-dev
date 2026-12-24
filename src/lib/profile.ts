import rawProfile from '../data/profile.json';
import {
  profileSchema,
  type Profile,
  type ProfileExperience,
  type ProfileLinks,
  type ProfileProject,
} from './schemas/profile';

const parsedProfile = profileSchema.safeParse(rawProfile);

if (!parsedProfile.success) {
  const details = parsedProfile.error.issues
    .map((issue) => `${issue.path.join('.') || 'profile'}: ${issue.message}`)
    .join('\n  - ');
  throw new Error(`Invalid src/data/profile.json:\n  - ${details}`);
}

function deepFreeze<T>(value: T): T {
  if (value !== null && typeof value === 'object') {
    Object.freeze(value);
    for (const nested of Object.values(value as Record<string, unknown>)) {
      if (nested !== null && typeof nested === 'object' && !Object.isFrozen(nested)) {
        deepFreeze(nested);
      }
    }
  }
  return value;
}

export const profile: Profile = deepFreeze(parsedProfile.data);

export function getProfile(): Profile {
  return profile;
}

export function getCanonicalLinks(): ProfileLinks {
  return profile.basics.links;
}

export function getExperience(): readonly ProfileExperience[] {
  return profile.experience;
}

export function getProjects(): readonly ProfileProject[] {
  return profile.projects;
}

export function getSkills(): Readonly<Record<string, readonly string[]>> {
  return profile.skills;
}

export type {
  Profile,
  ProfileCertification,
  ProfileExperience,
  ProfileLeadership,
  ProfileLinks,
  ProfileProject,
} from './schemas/profile';
