import type { ReactNode } from "react";

export function MultiPanel({
  list,
  detail,
}: {
  list: ReactNode;
  detail?: ReactNode;
}) {
  return (
    <div className="flex h-full divide-x divide-border">
      <div className="w-[360px] shrink-0 overflow-y-auto">{list}</div>
      <div className="flex-1 overflow-y-auto">
        {detail ?? (
          <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
            Selecione um item
          </div>
        )}
      </div>
    </div>
  );
}
