import { Toaster as Sonner } from "sonner";
export function Toaster() {
  return (
    <Sonner
      theme="dark"
      position="bottom-right"
      duration={3500}
      toastOptions={{
        style: {
          background: "var(--color-surface-raised)",
          color: "var(--color-text-label)",
          border: "var(--size-border-thickness) solid var(--color-surface-overlay)",
          borderRadius: "var(--size-border-radius)",
        },
      }}
    />
  );
}
export { toast } from "sonner";
