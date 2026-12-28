import type { User } from "@supabase/supabase-js";

export type UserRole = "student" | "instructor";

export function getUserRole(user: User | null | undefined): UserRole {
  // user_metadata는 사용자가 클라이언트에서 직접 바꿀 수 있으므로
  // 권한 판단에는 서버에서만 바꿀 수 있는 app_metadata만 쓴다.
  const role = user?.app_metadata?.role;
  return role === "instructor" ? "instructor" : "student";
}

export function isInstructor(user: User | null | undefined) {
  return getUserRole(user) === "instructor";
}
