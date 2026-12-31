import { useDeferredValue, useState } from "react";
import { useQuery } from "@tanstack/react-query";

import { AsyncList, Field } from "@components";

import { socialApi } from "../../../api/social.api";
import { PlayerRow } from "./PlayerRow";

export function PlayerSearch() {
  const [term, setTerm] = useState("");
  const query = useDeferredValue(term.trim().toLowerCase());
  const valid = /^[a-z0-9_]{2,20}$/.test(query);

  const search = useQuery({
    queryKey: ["social", "search", query],
    queryFn: ({ signal }) => socialApi.search(query, signal),
    enabled: valid,
  });

  return (
    <>
      <Field
        label="Find a player"
        placeholder="Username"
        autoCapitalize="off"
        max={20}
        onChange={(event) => setTerm(event.target.value)}
      />

      {valid && (
        <AsyncList
          query={search}
          empty="Nobody by that name."
          render={(player) => (
            <PlayerRow
              key={player.id}
              player={player}
            />
          )}
        />
      )}
    </>
  );
}
