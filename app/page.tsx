import { DemoFacade } from "@/components/auth/demo-facade";
import { LoginForm } from "@/components/auth/login-form";
import { Logo } from "@/components/ui/logo";
import { SatireNotice } from "@/components/ui/satire-notice";

export default function LoginPage() {
  return (
    <main className="grid min-h-dvh lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
      <div className="flex flex-col px-6 py-8 sm:px-12">
        <Logo />
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-12">
          <h1 className="text-3xl font-semibold tracking-tight">
            Sign in to your workspace
          </h1>
          <p className="mt-2 text-muted">
            Use the account your administrator created for you.
          </p>
          <LoginForm />
        </div>
        <SatireNotice className="mx-auto max-w-sm" />
      </div>
      <DemoFacade />
    </main>
  );
}
