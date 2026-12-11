import prisma from "@/lib/prisma";
import { getTenantIdFromSession } from "@/lib/tenant";
import { PageHeader } from "@/components/ui";
import { EntityListTable } from "@/components/entity-list-table";

export default async function ConsultantsPage() {
  const tenantId = await getTenantIdFromSession();
  const consultants = tenantId
    ? await prisma.consultant.findMany({
        where: { selfEntityId: tenantId },
        orderBy: { fullName: "asc" },
      })
    : [];

  return (
    <div>
      <PageHeader
        title="Consultants"
        description="Manage consultants placed on projects"
      />
      <EntityListTable
        title="Consultants"
        rows={consultants}
        nameKey="fullName"
        basePath="/consultants"
        newLabel="Add Consultant"
      />
    </div>
  );
}
