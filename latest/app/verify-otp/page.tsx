"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function VerifyOtpPage() {
  const [otp, setOtp] = useState<string>("");
  const router = useRouter();

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault(); // 🔥 IMPORTANT

    const email = localStorage.getItem("email");
    console.log("EMAIL FROM LOCAL STORAGE:", email);
    const res = await signIn("credentials", {
      email,
      otp,
      step: "verify",
      redirect: false,
    });

    console.log("SIGNIN RESPONSE:", res);

    if (!res?.error) {
      router.push("/dashboard");
    } else {
      alert(res.error);
    }
  };

  return (
    <form onSubmit={handleVerify}>
      <h2>Verify OTP</h2>

      <input
        placeholder="Enter OTP"
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
      />

      <button type="submit">Verify</button>
    </form>
  );
}