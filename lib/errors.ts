// Shared across cron routes and lib/monitor.ts. Supabase/Postgrest errors
// (thrown via `if (error) throw error` throughout lib/) are plain objects
// with a .message string, not real Error instances — String(error) on one
// of those yields the useless "[object Object]", which is exactly what
// showed up in a failure alert email instead of the actual problem.
export function errorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  if (
    error &&
    typeof error === "object" &&
    "message" in error &&
    typeof (error as { message: unknown }).message === "string"
  ) {
    return (error as { message: string }).message;
  }
  return String(error);
}
