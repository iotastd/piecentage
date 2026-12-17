import { Button, Field, PageHeader, PageSection } from "@components";

export function PartyPage(){
    const user = {
        // fetch the user
        username: "guest",
    };

    return(
        <main id="page-party" className="page" >
            <PageHeader
                title="Party"
                subtitle={`Playing as @${user.username}`}
                align="left"
            />
            <PageSection id="join" title="Join a game by code">
                <Field
                    id="party-code"
                    name="party"
                    placeholder="SEIP"
                    variant="code"
                />
                <Button
                    title="Join a game"
                    variant="primary"
                    label="Join"
                />
            </PageSection>
            <PageSection id="join" title="Host a game">
                <Button
                    title="Host a game"
                    variant="primary"
                    label="Host"
                />
            </PageSection>
        </main>
    );
}