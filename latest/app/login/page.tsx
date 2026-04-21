"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const router = useRouter();

    const handleLogin = async () => {
        console.log("EMAIL BEFORE LOGIN:", email);

        const res = await signIn("credentials", {
            email,
            password,
            step: "login",
            redirect: false,
        });

        console.log("LOGIN RES:", res);

        if (!res?.error) {
            localStorage.setItem("email", email);
            router.push(`/verify-otp?email=${email}`);
        } else {
            alert(res.error);
        }
    };

    return (
        <div>
            <h2>Login</h2>

            <input
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <input
                placeholder="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            <button onClick={handleLogin}>Login</button>
        </div>
    );
}