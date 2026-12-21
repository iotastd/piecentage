import { Toaster as Sonner } from "sonner";

// Short messages that fade away on their own ("Time's up", "Copied"). Announced to screen readers automatically.
export function Toaster(){
    return(
        <Sonner
            theme="dark"
            position="top-center"
            duration={3500}
            toastOptions={{
                style: {
                    background: "var(--surface-raised)",
                    color: "var(--label)",
                    border: "var(--thickness) solid var(--surface-overlay)",
                    borderRadius: "var(--radius)",
                },
            }}
        />
    );
}
