import prisma from "@/lib/prisma";
import { getSession } from "@/lib/jwt";
import { PageHeader } from "@/components/ui";
import { formatCurrency } from "@/lib/utils";
import { redirect } from "next/navigation";
import { FileDown } from "lucide-react";

export default async function VendorInvoicesPage() {
  const session = await getSession();
  const vendorId = session?.vendorId;

  if (!vendorId) {
    redirect("/login");
  }

  const invoices = await prisma.vendorInvoice.findMany({
    where: { vendorId },
    include: {
      project: { select: { name: true } },
    },
    orderBy: { issueDate: "desc" },
  });

  return (
    <div>
      <PageHeader title="Invoices & Payments" description="View your billing history" />

      <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-white">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-3 text-left font-medium text-slate-600">Invoice #</th>
              <th className="px-4 py-3 text-left font-medium text-slate-600">Project</th>
              <th className="px-4 py-3 text-left font-medium text-slate-600">Issue Date</th>
              <th className="px-4 py-3 text-left font-medium text-slate-600">Amount</th>
              <th className="px-4 py-3 text-left font-medium text-slate-600">Status</th>
              <th className="px-4 py-3 text-right font-medium text-slate-600">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {invoices.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                  No invoices found.
                </td>
              </tr>
            ) : (
              invoices.map((inv) => (
                <tr key={inv.id}>
                  <td className="px-4 py-3 font-medium">{inv.invoiceNumber}</td>
                  <td className="px-4 py-3">{inv.project.name}</td>
                  <td className="px-4 py-3">{inv.issueDate.toLocaleDateString()}</td>
                  <td className="px-4 py-3">{formatCurrency(Number(inv.amount))}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex rounded-full px-2 py-1 text-xs font-medium ${inv.status === "PAID" ? "bg-green-50 text-green-700" : "bg-amber-50 text-amber-700"}`}>
                      {inv.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50">
                      <FileDown className="h-4 w-4" />
                      PDF
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
