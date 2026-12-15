// Account deletion endpoint for the authenticated account owner.
// Uses Supabase's current server SDK: user JWT is verified by withSupabase,
// while the privileged admin client stays inside the Edge Function runtime.
import { withSupabase } from "npm:@supabase/server@1.10.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "https://michapoko.github.io",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Vary": "Origin",
};

function jsonResponse(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

const authenticatedHandler = withSupabase(
  { auth: "user" },
  async (req, ctx) => {
    if (req.method !== "POST") {
      return jsonResponse({ code: "method_not_allowed", error: "Method not allowed." }, 405);
    }

    const userId = ctx.userClaims?.id ?? ctx.jwtClaims?.sub;
    const sessionId = ctx.jwtClaims?.session_id;
    const authHeader = req.headers.get("Authorization") ?? "";
    const accessToken = authHeader.toLowerCase().startsWith("bearer ") ? authHeader.slice(7).trim() : "";

    if (!userId || !accessToken) {
      return jsonResponse({ code: "unauthorized", error: "Přihlášení je povinné." }, 401);
    }

    // Verify the exact JWT session against auth.sessions. Supabase projects
    // using asymmetric JWT signing do not always include auth_time in the
    // claims exposed by the edge SDK, so do not depend on that optional claim.
    if (!sessionId) {
      return jsonResponse({
        code: "reauthentication_required",
        error: "Chybí identifikace přihlašovací relace. Přihlas se prosím znovu.",
      }, 403);
    }

    const { data: sessionIsRecent, error: sessionCheckError } =
      await ctx.supabaseAdmin.rpc("is_auth_session_recent", {
        p_user_id: userId,
        p_session_id: sessionId,
        p_max_age_seconds: 600,
      });

    if (sessionCheckError) {
      console.error("delete-account: recent session check failed", sessionCheckError.message);
      return jsonResponse({
        code: "session_check_failed",
        error: "Nepodařilo se ověřit čerstvost přihlášení. Účet nebyl smazán.",
      }, 500);
    }

    if (sessionIsRecent !== true) {
      return jsonResponse({
        code: "reauthentication_required",
        error: "Přihlas se prosím znovu a potom zopakuj smazání účtu.",
      }, 403);
    }

    // Revoke refresh tokens across all devices before deleting the Auth user.
    // Previously issued access tokens can remain valid until their expiry.
    const { error: revokeError } = await ctx.supabaseAdmin.auth.admin.signOut(
      accessToken,
      "global",
    );
    if (revokeError) {
      console.error("delete-account: session revocation failed", revokeError.message);
      return jsonResponse({
        code: "session_revocation_failed",
        error: "Nepodařilo se bezpečně ukončit všechny relace. Účet nebyl smazán.",
      }, 500);
    }

    // Database foreign keys cascade from auth.users to the profile,
    // saved game sessions and level results.
    const { error: deleteError } = await ctx.supabaseAdmin.auth.admin.deleteUser(userId);
    if (deleteError) {
      console.error("delete-account: user deletion failed", deleteError.message);
      return jsonResponse({
        code: "account_deletion_failed",
        error: "Účet se nepodařilo smazat. Zkus to prosím znovu nebo kontaktuj správce.",
      }, 500);
    }

    return jsonResponse({ deleted: true });
  },
);

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const response = await authenticatedHandler(req);
    // Attach CORS headers also to authentication and middleware error responses.
    const headers = new Headers(response.headers);
    for (const [name, value] of Object.entries(corsHeaders)) {
      headers.set(name, value);
    }
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  } catch (error) {
    console.error("delete-account: unhandled function error", error);
    return jsonResponse({
      code: "internal_error",
      error: "Nastala interní chyba. Účet nebyl smazán.",
    }, 500);
  }
});
