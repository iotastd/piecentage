import { useEffect } from "react";
import { QueryHeader } from "./components/QueryHeader/QueryHeader";
import { PieChart } from "./components/PieChart/PieChart";
import { useRouteName } from "@hooks";
import { Button } from "@components";

interface GamePageProps{
    mode: "daily" | "solo";
}

export function GamePage({ mode }: GamePageProps){
    const routeName = useRouteName();
    useEffect(() => {
        document.title = "Piecentage - " + routeName;
    }, []);

    return(
        <main id="page-game" className="page" >
            <QueryHeader query="Chart the planets' total mass shared?" />
            <PieChart />
            <Button id="button-action" label="Submit/Next" variant="primary" />
        </main>
    );
}