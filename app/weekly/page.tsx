import { PageHeader } from "@/components/page-header";
import { WeeklyRunner } from "@/components/weekly-runner";

export default function WeeklyPage() {
  return (
    <>
      <PageHeader
        title="Weekly"
        description="Run a manual weekly discovery pass for local business categories. Automation can be added later after the workflow is proven."
      />
      <WeeklyRunner />
    </>
  );
}
