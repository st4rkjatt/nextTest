import NextAuth from "next-auth";

declare module "next-auth" {
  interface Session {
    accessToken?: string;
    user: {
      id: string;
      email: string;
      role: "user" | "admin";
    };
  }

  interface User {
    id: string;
    email: string;
    role: "user" | "admin";
    accessToken: string;
    refreshToken: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
    role?: "user" | "admin";
    accessToken?: string;
    refreshToken?: string;
  }
}