import Link from "next/link";
import { ArrowLeft, ArrowRight, Briefcase, Mail } from "lucide-react";

export default function ForgotPasswordPage() {
  return (
    <main className="mx-auto grid min-h-screen w-full max-w-7xl items-center px-4 py-10 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-10">
      <section className="rounded-3xl border border-black/5 bg-white/80 p-6 shadow-2xl backdrop-blur-xl lg:p-10">
        <Link href="/" className="inline-flex items-center gap-2 group" data-cursor="invert">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-[0_8px_25px_rgba(34,197,94,0.35)] transition-transform duration-300 group-hover:scale-105">
            <Briefcase className="h-4 w-4" />
          </div>
          <span className="text-base font-bold text-foreground">
            Hiring Bazaar <span className="text-primary italic">AI</span>
          </span>
        </Link>

        <h1 className="mt-5 text-3xl font-extrabold text-foreground sm:text-4xl">Reset Password</h1>
        <p className="mt-2 max-w-md text-sm text-muted-foreground sm:text-base">
          Enter your registered email and we&apos;ll send reset instructions.
        </p>

        <form className="mt-6 space-y-4">
          <label className="block space-y-1.5">
            <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
              Email Address
            </span>
            <span className="flex h-11 items-center gap-2 rounded-xl border border-black/10 bg-white/80 px-3 text-sm text-muted-foreground focus-within:border-primary/40 focus-within:ring-2 focus-within:ring-primary/20">
              <Mail className="h-4 w-4" />
              <input
                type="email"
                placeholder="you@example.com"
                className="h-full w-full bg-transparent text-foreground outline-none placeholder:text-muted-foreground"
              />
            </span>
          </label>

          <button
            type="submit"
            data-cursor="invert"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-bold text-primary-foreground shadow-glow transition hover:scale-[1.01] hover:bg-primary/90"
          >
            Send Reset Link
            <ArrowRight className="h-4 w-4" />
          </button>

          <Link
            href="/signin"
            data-cursor="invert"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-black/10 bg-white px-4 py-3 text-sm font-semibold text-foreground transition hover:border-primary/30 hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Sign In
          </Link>
        </form>
      </section>

      <section className="hidden rounded-3xl border border-black/5 bg-white/60 p-10 backdrop-blur-xl shadow-2xl lg:block">
        <p className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
          Security First
        </p>

        <h2 className="mt-5 text-5xl font-black leading-tight text-foreground">
          Account
          <span className="block text-gradient-primary italic font-medium">Recovery.</span>
        </h2>

        <p className="mt-4 max-w-md text-muted-foreground">
          We protect your hiring data with secure reset flows and verified access
          checks.
        </p>
      </section>
    </main>
  );
}
