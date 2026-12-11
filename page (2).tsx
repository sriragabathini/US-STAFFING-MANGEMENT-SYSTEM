import prisma from "@/lib/prisma";
import { getTenantIdFromSession } from "@/lib/tenant";
import { PageHeader } from "@/components/ui";
import { EntityListTable } from "@/components/entity-list-table";

export default async function ClientsPage() {
  const tenantId = await getTenantIdFromSession();
  const clients = tenantId
    ? await prisma.client.findMany({
        where: { selfEntityId: tenantId },
        orderBy: { legalName: "asc" },
      })
    : [];

  return (
    <div>
      <PageHeader
        title="Clients"
        description="Manage client companies and billing contacts"
      />
      <EntityListTable
        title="Clients"
        rows={clients}
        nameKey="legalName"
        basePath="/clients"
        newLabel="Add Client"
      />
    </div>
  );
}
