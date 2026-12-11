import Link from "next/link";
import { Building2, Shield, Users } from "lucide-react";

export default function SelectLoginPage() {
  const loginOptions = [
    {
      title: "Admin Login",
      description: "For internal staff and managers.",
      href: "/admin/login",
      icon: Shield,
      color: "bg-blue-50 text-blue-700",
    },
    {
      title: "Vendor Login",
      description: "For staffing partners and vendors.",
      href: "/vendor/login",
      icon: Building2,
      color: "bg-emerald-50 text-emerald-700",
    },
    {
      title: "Consultant Login",
      description: "For active consultants on billing.",
      href: "/consultant/login",
      icon: Users,
      color: "bg-purple-50 text-purple-700",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-brand-50 to-white py-20">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <h1 className="text-3xl font-bold text-slate-900">Select Login Type</h1>
        <p className="mt-4 text-slate-600">Choose your portal to access the system.</p>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {loginOptions.map((option) => (
            <Link
              key={option.title}
              href={option.href}
              className="group block rounded-xl border border-slate-200 bg-white p-8 text-left shadow-sm transition hover:border-brand-500 hover:shadow-md"
            >
              <div className={`inline-flex rounded-lg p-3 ${option.color}`}>
                <option.icon className="h-6 w-6" />
              </div>
              <h2 className="mt-6 text-xl font-semibold text-slate-900 group-hover:text-brand-600">
                {option.title}
              </h2>
              <p className="mt-2 text-sm text-slate-500">{option.description}</p>
            </Link>
          ))}
        </div>

        <div className="mt-12">
          <Link href="/" className="text-sm font-medium text-brand-600 hover:underline">
            &larr; Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
