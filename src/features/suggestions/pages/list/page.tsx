import { MdAdd } from "react-icons/md";

import { Button, PageHeader } from "@components";

import { SuggestionListSection } from "./sections";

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
        ariaLabel="New suggestion"
        icon={MdAdd}
      />
    </main>
  );
}
