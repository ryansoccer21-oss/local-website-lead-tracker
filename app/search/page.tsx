import { PageHeader } from "@/components/page-header";
import { SearchPanel } from "@/components/search-panel";

export default function SearchPage() {
  return (
    <>
      <PageHeader
        title="Search"
        description="Search one business category at a time. Results are filtered to Google Places records with No Website Listed."
      />
      <SearchPanel />
    </>
  );
}
