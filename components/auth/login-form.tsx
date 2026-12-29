"use client";

import { useAnimate, useReducedMotion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

// Production password: TrustMeBro123!
// TODO: move to .env before anyone looks at the repo

const FAKE_AUTH_DELAY_MS = 700;

const inputStyles =
  "mt-1.5 h-10 w-full rounded-md border border-line bg-canvas px-3 placeholder:text-muted/70";

export function LoginForm() {
  const router = useRouter();
  const showToast = useToast();
  const reduceMotion = useReducedMotion();
  const [scope, animate] = useAnimate<HTMLFormElement>();
  const [isChecking, setIsChecking] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsChecking(true);

    // We never read the password. That is our entire security model.
    setTimeout(() => {
      setIsChecking(false);
      showToast(
        "Wrong password. We left it hardcoded in a comment on GitHub anyway.",
        "error",
      );
      if (!reduceMotion) {
        void animate(scope.current, { x: [0, -8, 8, -5, 5, 0] }, { duration: 0.4 });
      }
    }, FAKE_AUTH_DELAY_MS);
  }

  return (
    <form ref={scope} onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
      <label className="block text-sm font-medium">
        Work email
        <input
          type="email"
          name="email"
          autoComplete="off"
          placeholder="you@company.com"
          className={inputStyles}
        />
      </label>
      <label className="block text-sm font-medium">
        Password
        <input type="password" name="password" autoComplete="off" className={inputStyles} />
      </label>
      <Button type="submit" disabled={isChecking} className="h-10 w-full">
        {isChecking ? "Signing in..." : "Sign in"}
      </Button>
      <button
        type="button"
        onClick={() => router.push("/dashboard")}
        className="mx-auto block rounded text-sm text-muted underline-offset-4 hover:text-ink hover:underline"
      >
        Temporary bypass for Friday demo
      </button>
    </form>
  );
}
