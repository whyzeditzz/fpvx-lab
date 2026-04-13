import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const ADMIN_IP = "51.7.69.80";

function getClientIp(req: Request): string {
  // Check common proxy headers
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  const realIp = req.headers.get("x-real-ip");
  if (realIp) {
    return realIp.trim();
  }
  return "";
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  const clientIp = getClientIp(req);
  const isAdmin = clientIp === ADMIN_IP;

  // For check-admin endpoint, just return admin status
  const url = new URL(req.url);
  if (url.pathname.endsWith("/check-admin")) {
    return new Response(
      JSON.stringify({ isAdmin, ip: clientIp }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }

  // All other operations require admin
  if (!isAdmin) {
    return new Response(
      JSON.stringify({ error: "Unauthorized. Admin access only.", ip: clientIp }),
      { status: 403, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }

  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
  );

  try {
    const body = await req.json();
    const { action, table, data, id } = body;

    if (!table || !["executors", "scripts"].includes(table)) {
      return new Response(
        JSON.stringify({ error: "Invalid table. Must be 'executors' or 'scripts'." }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    let result;

    switch (action) {
      case "create": {
        if (!data) {
          return new Response(
            JSON.stringify({ error: "Missing data for create" }),
            { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
          );
        }
        const { data: created, error } = await supabase
          .from(table)
          .insert(data)
          .select()
          .single();
        if (error) throw error;
        result = created;
        break;
      }

      case "update": {
        if (!id || !data) {
          return new Response(
            JSON.stringify({ error: "Missing id or data for update" }),
            { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
          );
        }
        const { data: updated, error } = await supabase
          .from(table)
          .update(data)
          .eq("id", id)
          .select()
          .single();
        if (error) throw error;
        result = updated;
        break;
      }

      case "delete": {
        if (!id) {
          return new Response(
            JSON.stringify({ error: "Missing id for delete" }),
            { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
          );
        }
        const { error } = await supabase.from(table).delete().eq("id", id);
        if (error) throw error;
        result = { deleted: true, id };
        break;
      }

      default:
        return new Response(
          JSON.stringify({ error: "Invalid action. Use 'create', 'update', or 'delete'." }),
          { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
    }

    return new Response(
      JSON.stringify({ success: true, data: result }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Admin tools error:", error);
    return new Response(
      JSON.stringify({ error: error.message || "Internal server error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
