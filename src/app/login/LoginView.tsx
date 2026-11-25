"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { api, ApiError } from "@/lib/api";
import type { User } from "@/lib/types";
import { logIn } from "@/lib/store";

type Step = "login" | "signup" | "verify" | "admin-code" | "forgot" | "reset";
type LoginResult = { token?: string; user?: User; otp_required?: boolean };

export function LoginView() {
  const router = useRouter();
  const next = useSearchParams().get("next");
  const [step, setStep] = useState<Step>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  // Only allow going back to pages on this site.
  const destination = next && next.startsWith("/") && !next.startsWith("//") ? next : "/account/";

  function go(s: Step, message: string | null = null) {
    setStep(s);
    setError(null);
    setInfo(message);
    setCode("");
  }

  async function run(fn: () => Promise<void>) {
    setBusy(true);
    setError(null);
    try {
      await fn();
    } catch (err) {
      const e = err as ApiError;
      if (e.status === 403 && e.data.needs_verification) {
        go("verify", "Your email isn't verified yet. We sent you a new code.");
      } else {
        setError(e.message);
      }
    } finally {
      setBusy(false);
    }
  }

  function finish(res: LoginResult) {
    if (res.token && res.user) {
      logIn(res.token, res.user);
      router.push(destination);
    }
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === "login")
      run(async () => {
        const res = await api<LoginResult>("/auth/login", { method: "POST", body: { email, password } });
        if (res.otp_required) go("admin-code", "We sent a login code to your email.");
        else finish(res);
      });
    if (step === "signup")
      run(async () => {
        await api("/auth/signup", { method: "POST", body: { email, password, name } });
        go("verify", `We sent a 6-digit code to ${email}.`);
      });
    if (step === "verify")
      run(async () => finish(await api<LoginResult>("/auth/verify-email", { method: "POST", body: { email, code } })));
    if (step === "admin-code")
      run(async () => finish(await api<LoginResult>("/auth/admin/verify-login", { method: "POST", body: { email, code } })));
    if (step === "forgot")
      run(async () => {
        await api("/auth/forgot-password", { method: "POST", body: { email } });
        go("reset", `If ${email} has an account, we sent it a code.`);
      });
    if (step === "reset")
      run(async () => {
        await api("/auth/reset-password", { method: "POST", body: { email, code, password } });
        setPassword("");
        go("login", "Password changed. Log in with your new password.");
      });
  };

  const resend = (purpose: string) =>
    run(async () => {
      await api("/auth/resend-otp", { method: "POST", body: { email, purpose } });
      setInfo("A new code is on its way. Check your inbox and spam folder.");
    });

  const codeStep = step === "verify" || step === "admin-code" || step === "reset";
  const titles: Record<Step, string> = {
    login: "Log in",
    signup: "Create an account",
    verify: "Verify your email",
    "admin-code": "Enter your login code",
    forgot: "Forgot password",
    reset: "Set a new password",
  };
  const buttons: Record<Step, string> = {
    login: "Log in",
    signup: "Create account",
    verify: "Verify",
    "admin-code": "Log in",
    forgot: "Send code",
    reset: "Change password",
  };

  return (
    <div className="auth-box">
      <div className="panel">
        {(step === "login" || step === "signup") && (
          <div className="tabs" role="tablist">
            <button type="button" role="tab" aria-selected={step === "login"} onClick={() => go("login")}>
              Log in
            </button>
            <button type="button" role="tab" aria-selected={step === "signup"} onClick={() => go("signup")}>
              Sign up
            </button>
          </div>
        )}
        <h1 style={{ fontSize: "2rem" }}>{titles[step]}</h1>
        {step === "signup" && (
          <p className="muted" style={{ fontSize: ".9rem" }}>
            An account saves your address and shows your past orders. You can also order without one.
          </p>
        )}
        {info && <p className="notice notice-ok">{info}</p>}

        <form className="form" onSubmit={submit}>
          {(step === "login" || step === "signup" || step === "forgot") && (
            <div className="field">
              <label htmlFor="email">Email</label>
              <input id="email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
          )}
          {step === "signup" && (
            <div className="field">
              <label htmlFor="name">Your name</label>
              <input id="name" autoComplete="name" maxLength={60} value={name} onChange={(e) => setName(e.target.value)} />
            </div>
          )}
          {codeStep && (
            <div className="field">
              <label htmlFor="code">6-digit code sent to {email}</label>
              <input
                id="code"
                className="otp-input"
                required
                inputMode="numeric"
                autoComplete="one-time-code"
                pattern="[0-9]{6}"
                maxLength={6}
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
              />
            </div>
          )}
          {(step === "login" || step === "signup" || step === "reset") && (
            <div className="field">
              <label htmlFor="password">{step === "reset" ? "New password" : "Password"}</label>
              <input
                id="password"
                type="password"
                required
                minLength={step === "login" ? 1 : 8}
                autoComplete={step === "login" ? "current-password" : "new-password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              {step !== "login" && <span className="hint">At least 8 characters.</span>}
            </div>
          )}

          {error && <p className="notice" role="alert">{error}</p>}
          <button type="submit" className="btn btn-gold btn-block" disabled={busy}>
            {busy ? "Please wait…" : buttons[step]}
          </button>
        </form>

        <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap", fontSize: ".9rem" }}>
          {step === "login" && (
            <button type="button" className="link-btn" onClick={() => go("forgot")}>
              Forgot password?
            </button>
          )}
          {codeStep && (
            <button
              type="button"
              className="link-btn"
              disabled={busy}
              onClick={() => resend(step === "verify" ? "VERIFY_EMAIL" : step === "reset" ? "RESET_PASSWORD" : "ADMIN_LOGIN")}
            >
              Send a new code
            </button>
          )}
          {step !== "login" && step !== "signup" && (
            <button type="button" className="link-btn" onClick={() => go("login")}>
              Back to log in
            </button>
          )}
          <Link href="/shop/" className="link-btn">
            Continue without an account
          </Link>
        </div>
      </div>
    </div>
  );
}
