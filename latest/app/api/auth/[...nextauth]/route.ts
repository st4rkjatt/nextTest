import NextAuth, { AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions: AuthOptions = {
    providers: [
        CredentialsProvider({
            name: "credentials",
            credentials: {
                email: { label: "Email", type: "text" },
                password: { label: "Password", type: "password" },
                otp: { label: "OTP", type: "text" },
                step: { label: "Step", type: "text" },
            },

            async authorize(credentials) {
                const { email, password, otp, step }:any = credentials;

                try {
                    // 🔥 STEP 1: LOGIN → generate OTP
                    if (step === "login") {
                        const res = await fetch("http://localhost:5001/api/auth/login", {
                            method: "POST",
                            headers: {
                                "Content-Type": "application/json",
                            },
                            body: JSON.stringify({ email, password }),
                        });

                        const text = await res.text();
                        console.log("LOGIN RAW:", text);

                        const data = text ? JSON.parse(text) : null;

                        if (!res.ok) {
                            throw new Error(data?.message || "Login failed");
                        }

                        // ✅ return minimal user to move to OTP step
                        return { email };
                    }
                    console.log("STEP:", step);
                    console.log("CREDENTIALS:===>>>", email, otp );
                    // 🔥 STEP 2: VERIFY OTP
                    if (step === "verify") {
                        const res = await fetch("http://localhost:5001/api/auth/verify-otp", {
                            method: "POST",
                            headers: {
                                "Content-Type": "application/json",
                            },
                            body: JSON.stringify({ email, otp }),
                        });

                        const text = await res.text();
                        console.log("VERIFY RAW:", text);

                        const data = text ? JSON.parse(text) : null;

                        if (!res.ok) {
                            throw new Error(data?.message || "OTP failed");
                        }

                        return {
                            id: data.user._id,
                            email: data.user.email,
                            role: data.user.role,
                            accessToken: data.accessToken,
                            refreshToken: data.refreshToken,
                        };
                    }

                    return null;

                } catch (err) {
                    console.error("AUTH ERROR:", err);
                    throw new Error("Auth failed");
                }
            }
        }),
    ],

    session: {
        strategy: "jwt",
    },

    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.id = user.id;
                token.role = user.role;
                token.accessToken = user.accessToken;
                token.refreshToken = user.refreshToken;
            }
            return token;
        },

        async session({ session, token }) {
            if (session.user) {
                session.user.id = token.id as string;
                session.user.role = token.role as "user" | "admin";
            }
            session.accessToken = token.accessToken as string;
            return session;
        },
    },

    pages: {
        signIn: "/login",
    },

    secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };