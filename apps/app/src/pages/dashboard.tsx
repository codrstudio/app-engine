import { PageTransition } from "@/components/layout/page-transition";

export function DashboardPage() {
  const title = import.meta.env.VITE_APP_TITLE;

  return (
    <PageTransition>
      <div className="p-6">
        <h1 className="text-2xl font-bold text-foreground">{title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">Dashboard</p>
      </div>
    </PageTransition>
  );
}
