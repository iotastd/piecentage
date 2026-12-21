import { useContext } from "react";
import { AuthContext } from "@contexts";

// The signed-in person (a guest counts too). Only usable below the AuthProvider, which never renders children without one.
export function useAuth(){
    const value = useContext(AuthContext);

    if(!value){
        throw new Error("useAuth must be used inside AuthProvider");
    }

    return value;
}
