import { usePWAUpdate } from "@/hooks/use-pwa-update";

export function UpdatePrompt() {
  const { needsUpdate, update } = usePWAUpdate();

  if (!needsUpdate) return null;

  return (
    <div className="fixed bottom-20 left-1/2 z-50 -translate-x-1/2 md:bottom-6">
      <div className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 shadow-lg">
        <span className="text-sm text-foreground">Nova versão disponível</span>
        <button
          onClick={update}
          className="rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
        >
          Atualizar
        </button>
      </div>
    </div>
  );
}
