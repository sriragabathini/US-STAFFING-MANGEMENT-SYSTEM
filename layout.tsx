import Link from "next/link";
import { redirect } from "next/navigation";
import {
  Building2,
  Users,
  Briefcase,
  FolderKanban,
  FileStack,
  LayoutDashboard,
  Building,
  ScrollText,
} from "lucide-react";
import { getSession } from "@/lib/jwt";
import { LogoutButton } from "@/components/logout-button";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/self-entity", label: "Organization", icon: Building2 },
  { href: "/clients", label: "Clients", icon: Building },
  { href: "/vendors", label: "Vendors", icon: Briefcase },
  { href: "/consultants", label: "Consultants", icon: Users },
  { href: "/salespeople", label: "Salespeople", icon: Users },
  { href: "/projects", label: "Projects", icon: FolderKanban },
  { href: "/templates", label: "Templates", icon: FileStack },
  { href: "/audit", label: "Audit Log", icon: ScrollText },
];

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();
  if (!session) redirect("/login");

  return (
    <div className="flex min-h-screen">
      <aside className="fixed inset-y-0 left-0 z-10 w-64 border-r border-slate-200 bg-white">
        <div className="flex h-16 items-center border-b border-slate-200 px-6">
          <span className="text-lg font-semibold text-brand-700">
            Staffing MS
          </span>
        </div>
        <nav className="space-y-1 p-4">
          {navItems.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-brand-50 hover:text-brand-700"
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          ))}
        </nav>
        <div className="absolute bottom-0 w-full border-t border-slate-200 p-4">
          <p className="truncate text-sm font-medium text-slate-900">
            {session.firstName} {session.lastName}
          </p>
          <p className="truncate text-xs text-slate-500">{session.email}</p>
          <div className="mt-2">
            <LogoutButton />
          </div>
        </div>
      </aside>
      <main className="ml-64 flex-1">
        <header className="sticky top-0 z-10 flex h-16 items-center border-b border-slate-200 bg-white/80 px-8 backdrop-blur">
          <h1 className="text-sm font-medium text-slate-500">
            US Staffing Management System
          </h1>
        </header>
        <div className="p-8">{children}</div>
      </main>
    </div>
  );
}
