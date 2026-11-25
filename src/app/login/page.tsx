import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginView } from "./LoginView";

export const metadata: Metadata = { title: "Log in" };

export default function LoginPage() {
  return (
    <div className="wrap">
      <Suspense fallback={null}>
        <LoginView />
      </Suspense>
    </div>
  );
}
