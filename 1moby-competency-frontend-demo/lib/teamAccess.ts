import { mockUsers, type DemoUser } from "@/data/mockUsers";

export function getDemoUserForRole(role: DemoUser["role"]) {
  return mockUsers.find((user) => user.role === role);
}

export function getManagerTeamMembers(managerId: string) {
  const manager = mockUsers.find((user) => user.id === managerId && user.role === "manager");
  if (!manager) return [];

  return mockUsers.filter(
    (user) => user.role === "employee" && user.managerId === manager.id,
  );
}

export function getManagerVisibleEmployee(managerId: string, employeeId: string) {
  return getManagerTeamMembers(managerId).find((employee) => employee.id === employeeId);
}
