import prisma from "@/lib/prisma";
import { getTenantIdFromSession } from "@/lib/tenant";
import { PageHeader } from "@/components/ui";
import { EntityListTable } from "@/components/entity-list-table";

export default async function SalespeoplePage() {
  const tenantId = await getTenantIdFromSession();
  const salespeople = tenantId
    ? await prisma.salesperson.findMany({
        where: { selfEntityId: tenantId },
        orderBy: { fullName: "asc" },
      })
    : [];

  return (
    <div>
      <PageHeader
        title="Salespeople"
        description="Manage sales team members and commission earners"
      />
      <EntityListTable
        title="Salespeople"
        rows={salespeople}
        nameKey="fullName"
        basePath="/salespeople"
        newLabel="Add Salesperson"
      />
    </div>
  );
}
