import type { DefaultProviderProps } from "@types";

export function AuthProvider({ children }: DefaultProviderProps){
    return(
        <>
        {children}
        </>
    );
}