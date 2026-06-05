import type { Role } from "@/lib/navigation";

export type AuthUser = {
  id: string;
  email: string;
  password: string;
  role: Role;
  name: string;
  position: {
    th: string;
    en: string;
  };
  avatarText: string;
};

export const demoUsers: AuthUser[] = [
  {
    id: "EMP001",
    email: "employee@1moby.com",
    password: "em.password",
    role: "employee",
    name: "One.Moby",
    position: {
      th: "Senior Software Engineer",
      en: "Senior Software Engineer",
    },
    avatarText: "EM",
  },
  {
    id: "MGR001",
    email: "manager@1moby.com",
    password: "mg.password",
    role: "manager",
    name: "Manager.Moby",
    position: {
      th: "Engineering Manager",
      en: "Engineering Manager",
    },
    avatarText: "MG",
  },
  {
    id: "ADM001",
    email: "admin@1moby.com",
    password: "ad.password",
    role: "admin",
    name: "Admin.Moby",
    position: {
      th: "System Administrator",
      en: "System Administrator",
    },
    avatarText: "AD",
  },
];

export type PublicAuthUser = Omit<AuthUser, "password">;

const AUTH_STORAGE_KEY = "1moby-current-user";

export function authenticateUser(email: string, password: string): PublicAuthUser | null {
  const normalizedEmail = email.trim().toLowerCase();

  const user = demoUsers.find(
    (item) =>
      item.email.toLowerCase() === normalizedEmail &&
      item.password === password
  );

  if (!user) return null;

  const { password: _password, ...publicUser } = user;
  return publicUser;
}

export function getDashboardPathByRole(role: Role) {
  const dashboardPath: Record<Role, string> = {
    employee: "/employee/dashboard",
    manager: "/manager/dashboard",
    admin: "/admin/dashboard",
  };

  return dashboardPath[role];
}

export function saveCurrentUser(user: PublicAuthUser) {
  if (typeof window === "undefined") return;

  window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
}

export function getSavedCurrentUser(): PublicAuthUser | null {
  if (typeof window === "undefined") return null;

  const rawUser = window.localStorage.getItem(AUTH_STORAGE_KEY);

  if (!rawUser) return null;

  try {
    return JSON.parse(rawUser) as PublicAuthUser;
  } catch {
    window.localStorage.removeItem(AUTH_STORAGE_KEY);
    return null;
  }
}

export function clearCurrentUser() {
  if (typeof window === "undefined") return;

  window.localStorage.removeItem(AUTH_STORAGE_KEY);
}