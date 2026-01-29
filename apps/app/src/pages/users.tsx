import { PageTransition } from "@/components/layout/page-transition";

export function UsersPage() {
  return (
    <PageTransition>
      <div className="p-6">
        <h1 className="text-2xl font-bold text-foreground">Usuários</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Lista de usuários do sistema.
        </p>
      </div>
    </PageTransition>
  );
}
