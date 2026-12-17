import { Navbar, Navigator } from "@components";
import { MdArrowBack, MdGroup, MdOutlineGroup, MdOutlinePieChart, MdOutlineSettings, MdPieChart, MdSettings } from "react-icons/md";
import { useParams } from "react-router";

export function LobbyNavbar(){
    const { roomId } = useParams();
    const currentRoom = `/room/${roomId}`;
    
    const isUserAdmin = true;
    return(
        <Navbar>
            <Navigator
                label="Leave room"
                icons={[MdArrowBack]}
                onClick={undefined}
                lead
            />
            <Navigator
                to={currentRoom + "/lobby"}
                icons={[MdOutlineGroup, MdGroup]}
            />
            <Navigator
                to={currentRoom + "/result"}
                icons={[MdOutlinePieChart, MdPieChart]}
            />
            {isUserAdmin && (<Navigator
                to={currentRoom + "/settings"}
                icons={[MdOutlineSettings, MdSettings]}
            />)}
        </Navbar>
    );
}