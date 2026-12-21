import { Button, PageHeader } from "@components";
import type { ErrorPageProps } from "./types";

export function ErrorPage({
    code,
    message,
    action,
}: ErrorPageProps){
    return(
        <main id="page-error" className="page" >
            <PageHeader
                title={code.toString()}
                subtitle={message}
            />
            {
                action &&
                <Button
                    icon={action?.icon}
                    label={action?.label}
                    variant={action?.variant ?? "solid"}
                    onClick={() => action?.onClick && action?.onClick()}
                />
            }
        </main>
    );
}