import Link from "next/link";
import { Badge, EmptyState } from "@/components/ui";
import { Button } from "@/components/forms";

interface EntityRow {
  id: string;
  status: string;
  [key: string]: unknown;
}

interface EntityListTableProps {
  title: string;
  rows: EntityRow[];
  nameKey: string;
  contactKey?: string;
  basePath: string;
  newLabel: string;
}

export function EntityListTable({
  title,
  rows,
  nameKey,
  contactKey,
  basePath,
  newLabel,
}: EntityListTableProps) {
  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div />
        <Link href={`${basePath}/new`}>
          <Button size="sm">{newLabel}</Button>
        </Link>
      </div>

      {rows.length === 0 ? (
        <EmptyState message={`No ${title.toLowerCase()} found yet.`} />
      ) : (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-3 text-left font-medium text-slate-600">
                  Name
                </th>
                <th className="px-4 py-3 text-left font-medium text-slate-600">
                  Status
                </th>
                <th className="px-4 py-3 text-left font-medium text-slate-600">
                  Contact
                </th>
                <th className="px-4 py-3 text-right font-medium text-slate-600">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {rows.map((row) => {
                const contact = contactKey
                  ? row[contactKey]
                  : row.personalEmail ??
                    (row.emailAddresses as string[])?.[0] ??
                    row.mobileNumber ??
                    (row.phoneNumbers as string[])?.[0];

                return (
                  <tr key={row.id}>
                    <td className="px-4 py-3 font-medium">
                      {String(row[nameKey])}
                    </td>
                    <td className="px-4 py-3">
                      <Badge
                        variant={
                          row.status === "ACTIVE" ? "success" : "warning"
                        }
                      >
                        {row.status}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {contact ? String(contact) : "—"}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Link
                        href={`${basePath}/${row.id}/edit`}
                        className="text-sm font-medium text-brand-600 hover:underline"
                      >
                        Edit
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
