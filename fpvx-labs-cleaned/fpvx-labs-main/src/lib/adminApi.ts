import { supabase } from "@/integrations/supabase/client";

async function adminAction(body: {
  action: "create" | "update" | "delete";
  table: "executors" | "scripts";
  data?: Record<string, unknown>;
  id?: string;
}) {
  const res = await fetch(
    `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/admin-tools`,
    {
      method: "POST",
      headers: {
        "apikey": import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    }
  );
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || "Request failed");
  return json;
}

export const adminApi = {
  createExecutor: (data: { name: string; version?: string; status?: string; featured?: boolean; description: string; tags?: string[] }) =>
    adminAction({ action: "create", table: "executors", data }),

  updateExecutor: (id: string, data: Record<string, unknown>) =>
    adminAction({ action: "update", table: "executors", id, data }),

  deleteExecutor: (id: string) =>
    adminAction({ action: "delete", table: "executors", id }),

  createScript: (data: { name: string; category?: string; description: string; compatibility?: string; tabs?: string[] }) =>
    adminAction({ action: "create", table: "scripts", data }),

  updateScript: (id: string, data: Record<string, unknown>) =>
    adminAction({ action: "update", table: "scripts", id, data }),

  deleteScript: (id: string) =>
    adminAction({ action: "delete", table: "scripts", id }),
};
