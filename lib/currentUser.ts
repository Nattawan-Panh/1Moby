import type { Role } from "@/lib/navigation";
import { getSavedCurrentUser, type PublicAuthUser } from "@/lib/auth";

export type CurrentUser = {
  id: string;
  name: string;
  role: Role;
  position: {
    th: string;
    en: string;
  };
  avatarText: string;
};

const fallbackUsers: Record<Role, CurrentUser> = {
  employee: {
    id: "EMP001",
    name: "One.Moby",
    role: "employee",
    position: {
      th: "Senior Software Engineer",
      en: "Senior Software Engineer",
    },
    avatarText: "EM",
  },
  manager: {
    id: "MGR001",
    name: "Manager.Moby",
    role: "manager",
    position: {
      th: "Engineering Manager",
      en: "Engineering Manager",
    },
    avatarText: "MG",
  },
  admin: {
    id: "ADM001",
    name: "Admin.Moby",
    role: "admin",
    position: {
      th: "System Administrator",
      en: "System Administrator",
    },
    avatarText: "AD",
  },
};

function mapAuthUserToCurrentUser(user: PublicAuthUser): CurrentUser {
  return {
    id: user.id,
    name: user.name,
    role: user.role,
    position: user.position,
    avatarText: user.avatarText,
  };
}

export function getCurrentUser(role: Role): CurrentUser {
  const savedUser = getSavedCurrentUser();

  if (savedUser && savedUser.role === role) {
    return mapAuthUserToCurrentUser(savedUser);
  }

  return fallbackUsers[role];
}