export function BootScreen({ error }: { error?: string }) {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-neutral-50 dark:bg-neutral-950">
      <div className="text-center">
        {error ? (
          <>
            <div className="mb-4 text-4xl">⚠</div>
            <p className="text-sm text-neutral-500">{error}</p>
          </>
        ) : (
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-neutral-300 border-t-neutral-600" />
        )}
      </div>
    </div>
  );
}
