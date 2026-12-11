import { PageHeader } from "@/components/ui";
import { PersonEntityForm } from "@/components/person-entity-form";

export default function NewConsultantPage() {
  return (
    <div>
      <PageHeader
        title="Add Consultant"
        description="Create a new consultant record"
      />
      <PersonEntityForm type="consultant" />
    </div>
  );
}
