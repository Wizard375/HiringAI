import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
  User,
  Zap,
} from "lucide-react";

export default function SignUpPage() {
  return (
    <main className="mx-auto grid min-h-screen w-full max-w-7xl items-center px-4 py-10 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-10">
      <section className="order-2 rounded-3xl border border-black/5 bg-white/52 p-6 backdrop-blur-xl shadow-2xl lg:order-1 lg:p-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
          Recruiter Edition
        </div>

        <h1 className="mt-5 text-4xl font-black leading-tight text-foreground sm:text-5xl">
          Redefining
          <span className="block text-gradient-primary italic font-medium">
            Human Capital.
          </span>
        </h1>

        <p className="mt-4 max-w-md text-sm text-muted-foreground sm:text-base">
          Join the ecosystem of elite recruiters shifting workflows to O(log n)
          efficiency with AI-assisted screening.
        </p>

        <div className="mt-8 space-y-5">
          <FeatureItem
            icon={<Zap className="h-4 w-4" />}
            title="O(log n) Efficiency"
            text="Automate candidate matching with human-level intelligence."
          />
          <FeatureItem
            icon={<ShieldCheck className="h-4 w-4" />}
            title="Verified Network"
            text="Access premium hiring pools with trust-first ranking."
          />
          <FeatureItem
            icon={<CheckCircle2 className="h-4 w-4" />}
            title="Passive Revenue"
            text="Monetize dormant candidate data through smart placements."
          />
        </div>
      </section>

      <section className="order-1 rounded-3xl border border-black/5 bg-white/72 p-6 shadow-2xl backdrop-blur-xl lg:order-2 lg:p-10">
        <Link href="/" className="inline-flex items-center gap-2 group" data-cursor="invert">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-[0_8px_25px_rgba(34,197,94,0.35)] transition-transform duration-300 group-hover:scale-105">
            <Briefcase className="h-4 w-4" />
          </div>
          <span className="text-base font-bold text-foreground">
            Hiring Bazaar <span className="text-primary italic">AI</span>
          </span>
        </Link>

        <h2 className="mt-5 text-3xl font-extrabold text-foreground">Create Account</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Step into the future of enterprise recruitment.
        </p>

        <form className="mt-6 space-y-4">
          <AuthField icon={<Building2 className="h-4 w-4" />} label="Organization Name" placeholder="Enter your organization name" />
          <AuthSelect label="Organization Type" options={["Staffing Agency", "HR Team", "Consultancy", "Startup", "Enterprise"]} />
          <AuthField icon={<User className="h-4 w-4" />} label="Full Name" placeholder="John Doe" />
          <AuthField icon={<Mail className="h-4 w-4" />} label="Email Address" placeholder="you@example.com" type="email" />
          <AuthField icon={<Phone className="h-4 w-4" />} label="Phone Number" placeholder="Enter phone number" type="tel" />
          <AuthField icon={<Lock className="h-4 w-4" />} label="Password" placeholder="Create a strong password" type="password" />

          <label className="flex items-start gap-2 text-xs text-muted-foreground">
            <input type="checkbox" className="mt-0.5 h-4 w-4 rounded border-black/20 text-primary accent-primary" />
            <span>
              I agree to the <Link href="/terms" className="text-primary hover:underline">Terms of Service</Link> and <Link href="/privacy" className="text-primary hover:underline">Privacy Policy</Link>
            </span>
          </label>

          <button
            type="submit"
            data-cursor="invert"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-bold text-primary-foreground shadow-glow transition hover:scale-[1.01] hover:bg-primary/90"
          >
            Create Account
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link href="/signin" className="font-semibold text-primary hover:underline" data-cursor="invert">
            Sign in
          </Link>
        </p>
      </section>
    </main>
  );
}

function FeatureItem({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
        {icon}
      </div>
      <div>
        <p className="text-sm font-semibold text-foreground">{title}</p>
        <p className="mt-1 text-xs text-muted-foreground sm:text-sm">{text}</p>
      </div>
    </div>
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

function AuthSelect({
  label,
  options,
}: {
  label: string;
  options: string[];
}) {
  return (
    <label className="block space-y-1.5">
      <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
        {label}
      </span>
      <select className="h-11 w-full rounded-xl border border-black/10 bg-white/80 px-3 text-sm text-foreground outline-none transition focus:border-primary/40 focus:ring-2 focus:ring-primary/20">
        <option value="">Select type...</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
