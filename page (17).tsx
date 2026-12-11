import { PageHeader } from "@/components/ui";
import { ExternalEntityForm } from "@/components/external-entity-form";

export default function NewVendorPage() {
  return (
    <div>
      <PageHeader title="Add Vendor" description="Create a new vendor record" />
      <ExternalEntityForm type="vendor" />
    </div>
  );
}
