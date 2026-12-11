import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/jwt";
import { Building2, Shield, Users, FolderKanban } from "lucide-react";

export default async function HomePage() {
  const session = await getSession();
  if (session) redirect("/dashboard");

  const features = [
    {
      icon: Building2,
      title: "Multi-Tenant Organizations",
      description:
        "Each staffing company operates independently with complete data isolation.",
    },
    {
      icon: Users,
      title: "External Entity Management",
      description:
        "Manage vendors, consultants, and salespeople with full CRUD and search.",
    },
    {
      icon: FolderKanban,
      title: "Project Hub",
      description:
        "Link clients, rates, commissions, and documents in one central workflow.",
    },
    {
      icon: Shield,
      title: "Secure & Role-Based",
      description:
        "JWT authentication with Admin, PM, and Salesperson permission levels.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-brand-50 to-white">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <span className="text-xl font-bold text-brand-700">Staffing MS</span>
        <Link
          href="/select-login"
          className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
        >
          Sign In
        </Link>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-20 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          US Staffing Management System
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
          A centralized platform to manage consultants, vendors, sales teams,
          projects, commissions, and documents for US staffing companies.
        </p>
        <div className="mt-10 flex justify-center gap-4">
          <Link
            href="/select-login"
            className="rounded-lg bg-brand-600 px-6 py-3 text-sm font-medium text-white hover:bg-brand-700"
          >
            Get Started
          </Link>
        </div>

        <div className="mt-24 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-xl border border-slate-200 bg-white p-6 text-left shadow-sm"
            >
              <Icon className="h-8 w-8 text-brand-600" />
              <h3 className="mt-4 font-semibold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm text-slate-600">{description}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
