import { FaCrown } from "react-icons/fa";
import { MdArrowBack } from "react-icons/md";

import { Button, PageHeader } from "@components";
import { useAuth, useTitle } from "@hooks";

export function PremiumPage() {
  const { user } = useAuth();
  useTitle("Piecentage - Premium");

  return (
    <main
      id="page-premium"
      className="page page-user-settings"
    >
      <PageHeader
        IconComponent={FaCrown}
        title="Premium"
        subtitle={
          user.isPremium
            ? "You have premium. Enjoy unlimited solo games."
            : "Not available as of now."
        }
      />
      <div className="container">
        {user.isPremium ? (
          <Button
            label="Play solo"
            variant="primary"
            path="/solo"
          />
        ) : (
          <>
            {user.isGuest ? (
              <Button
                label="Create a free account"
                variant="primary"
                path="/register"
              />
            ) : (
              <Button
                icon={MdArrowBack}
                label="Return to homepage"
                variant="solid"
                path="/"
              />
            )}
          </>
        )}
      </div>
    </main>
  );
}
