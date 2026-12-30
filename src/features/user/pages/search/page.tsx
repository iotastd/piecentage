import { useDeferredValue, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { socialApi } from "@features/user/api";
import { SearchListSection, SearchFieldSection } from "./sections";
import { EmptyState } from "@components";
import { MdGroups3 } from "react-icons/md";

export function UserSearchPage() {
  const [term, setTerm] = useState("");
  const query = useDeferredValue(term.trim().toLowerCase());
  const valid = /^[a-z0-9_]{2,20}$/.test(query);
  const search = useQuery({
    queryKey: ["social", "search", query],
    queryFn: ({ signal }) => socialApi.search(query, signal),
    enabled: valid,
  });

  return (
    <main
      id="page-user-search"
      className="page"
    >
      <SearchFieldSection setTerm={setTerm} />
      {valid ? (
        <SearchListSection searchQuery={search} />
      ) : (
        <EmptyState
          message="Search to view their profile.."
          IconComponent={MdGroups3}
        />
      )}
    </main>
  );
}
