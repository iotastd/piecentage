import { useNavigate } from "react-router";

import { Button, PageHeader } from "@components";
import type { ErrorPageProps } from "./types";

export function ErrorPage({
    code,
    message,
    action,
}: ErrorPageProps){
    const navigate = useNavigate();

    function handleClick(){
        action?.onClick?.();

        if(action?.path){
            navigate(action.path, { replace: true });
        }
    }

    return(
        <main id="page-error" className="page">
            <PageHeader
                title={code.toString()}
                subtitle={message}
            />
            {action && (
                <Button
                    icon={action.icon}
                    label={action.label}
                    variant={action.variant ?? "solid"}
                    onClick={handleClick}
                />
            )}
        </main>
    );
}