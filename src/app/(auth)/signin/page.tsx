import Link from "next/link";
import { ArrowRight, Briefcase, Lock, Mail } from "lucide-react";

export default function SignInPage() {
  return (
    <main className="mx-auto grid min-h-screen w-full max-w-7xl items-center px-4 py-10 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-10">
      <section className="order-2 rounded-3xl border border-black/5 bg-white/72 p-6 shadow-2xl backdrop-blur-xl lg:order-1 lg:p-10">
        <Link href="/" className="inline-flex items-center gap-2 group" data-cursor="invert">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-[0_8px_25px_rgba(34,197,94,0.35)] transition-transform duration-300 group-hover:scale-105">
            <Briefcase className="h-4 w-4" />
          </div>
          <span className="text-base font-bold text-foreground">
            Hiring Bazaar <span className="text-primary italic">AI</span>
          </span>
        </Link>

        <h1 className="mt-5 text-3xl font-extrabold text-foreground sm:text-4xl">Welcome Back</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Continue your journey into the future of recruitment.
        </p>

        <form className="mt-6 space-y-4">
          <AuthField
            label="Email Address"
            icon={<Mail className="h-4 w-4" />}
            placeholder="you@example.com"
            type="email"
          />

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                Password
              </span>
              <Link href="/forgot-password" className="text-xs font-medium text-primary hover:underline">
                Forgot?
              </Link>
            </div>
            <span className="flex h-11 items-center gap-2 rounded-xl border border-black/10 bg-white/80 px-3 text-sm text-muted-foreground focus-within:border-primary/40 focus-within:ring-2 focus-within:ring-primary/20">
              <Lock className="h-4 w-4" />
              <input
                type="password"
                placeholder="Enter your password"
                className="h-full w-full bg-transparent text-foreground outline-none placeholder:text-muted-foreground"
              />
            </span>
          </div>

          <label className="flex items-center gap-2 text-xs text-muted-foreground">
            <input type="checkbox" className="h-4 w-4 rounded border-black/20 text-primary accent-primary" />
            Remember me for 30 days
          </label>

          <button
            type="submit"
            data-cursor="invert"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-bold text-primary-foreground shadow-glow transition hover:scale-[1.01] hover:bg-primary/90"
          >
            Sign In
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-muted-foreground">
          Don&apos;t have an account?{" "}
          <Link href="/signup" className="font-semibold text-primary hover:underline" data-cursor="invert">
            Create Account
          </Link>
        </p>
      </section>

      <section className="order-1 rounded-3xl border border-black/5 bg-white/52 p-6 text-center backdrop-blur-xl shadow-2xl lg:order-2 lg:p-10">
        <div className="mx-auto max-w-xs rounded-3xl border border-black/5 bg-white/85 p-6 shadow-xl">
          <div className="grid grid-cols-2 gap-4 text-left">
            <Stat value="50K+" label="Jobs" accent="text-primary" />
            <Stat value="2.5K+" label="Agencies" accent="text-blue-500" />
            <Stat value="98%" label="Success" accent="text-emerald-500" />
            <Stat value="24/7" label="Support" accent="text-amber-500" />
          </div>
        </div>

        <h2 className="mt-8 text-4xl font-black leading-tight text-foreground sm:text-5xl">
          Step into
          <span className="block text-gradient-primary italic font-medium">Excellence.</span>
        </h2>

        <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground sm:text-base">
          Join the elite circle of recruiters using O(log n) technology to find
          talent at scale.
        </p>
      </section>
    </main>
  );
}

function AuthField({
  label,
  placeholder,
  icon,
  type = "text",
}: {
  label: string;
  placeholder: string;
  icon: React.ReactNode;
  type?: string;
}) {
  return (
    <label className="block space-y-1.5">
      <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
        {label}
      </span>
      <span className="flex h-11 items-center gap-2 rounded-xl border border-black/10 bg-white/80 px-3 text-sm text-muted-foreground focus-within:border-primary/40 focus-within:ring-2 focus-within:ring-primary/20">
        <span className="text-muted-foreground">{icon}</span>
        <input
          type={type}
          placeholder={placeholder}
          className="h-full w-full bg-transparent text-foreground outline-none placeholder:text-muted-foreground"
        />
      </span>
    </label>
  );
}

function Stat({
  value,
  label,
  accent,
}: {
  value: string;
  label: string;
  accent: string;
}) {
  return (
    <div>
      <p className={`text-3xl font-black ${accent}`}>{value}</p>
      <p className="mt-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
    </div>
  );
}
