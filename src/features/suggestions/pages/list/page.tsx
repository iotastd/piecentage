import { Button, PageHeader } from "@components";
import { SuggestionListSection } from "./sections";
import { MdAdd } from "react-icons/md";

export function SuggestionsListPage() {
  return (
    <main
      id="page-suggestions-list"
      className="page"
    >
      <PageHeader
        title="My suggestions"
        align="left"
      />
      <SuggestionListSection />
      <Button
        path="/suggestions/new"
        shape="circle"
        variant="primary"
        mode="floating"
        icon={MdAdd}
      />
    </main>
  );
}
