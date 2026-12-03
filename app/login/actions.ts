"use server";

import { AuthError } from "next-auth";
import { redirect } from "next/navigation";
import { signIn } from "@/auth";

async function run(fn: () => Promise<unknown>) {
  try {
    await fn();
  } catch (e) {
    if (e instanceof AuthError) {
      const code = (e as AuthError & { code?: string }).code;
      redirect(`/login?error=${code && code !== "credentials" ? code : "invalid"}`);
    }
    throw e;
  }
}

export async function passwordLogin(fd: FormData) {
  await run(() => signIn("credentials", { email: String(fd.get("email") ?? ""), password: String(fd.get("password") ?? ""), redirectTo: "/" }));
}
export async function demoLogin(fd: FormData) {
  await run(() => signIn("credentials", { email: String(fd.get("email") ?? ""), demo: "1", redirectTo: "/" }));
}
export async function ssoLogin(fd: FormData) {
  await run(() => signIn(String(fd.get("provider")), { redirectTo: "/" }));
}
