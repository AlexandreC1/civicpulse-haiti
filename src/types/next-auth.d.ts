import type { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: "VIEWER" | "EDITOR" | "ADMIN";
    } & DefaultSession["user"];
  }

  interface User {
    role: "VIEWER" | "EDITOR" | "ADMIN";
  }
}
