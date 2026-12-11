import { notFound } from "next/navigation";
import prisma from "@/lib/prisma";
import { getTenantIdFromSession } from "@/lib/tenant";
import { PageHeader } from "@/components/ui";
import { ExternalEntityForm } from "@/components/external-entity-form";

type Props = { params: Promise<{ id: string }> };

export default async function EditVendorPage({ params }: Props) {
  const { id } = await params;
  const tenantId = await getTenantIdFromSession();
  if (!tenantId) notFound();

  const vendor = await prisma.vendor.findFirst({
    where: { id, selfEntityId: tenantId },
  });
  if (!vendor) notFound();

  return (
    <div>
      <PageHeader title="Edit Vendor" description={vendor.legalName} />
      <ExternalEntityForm type="vendor" initialData={vendor} />
    </div>
  );
}
