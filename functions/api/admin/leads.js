// Cloudflare Pages Function: GET & PATCH /api/admin/leads
// Secured via Cloudflare Zero Trust (Cf-Access-Authenticated-User-Email) or Admin Bearer Token

function isAuthorized(request, env) {
  // 1. Cloudflare Access (Zero Trust) header check
  const cfUserEmail = request.headers.get("Cf-Access-Authenticated-User-Email");
  if (cfUserEmail) {
    return true;
  }

  // 2. Bearer or custom admin key check
  const authHeader = request.headers.get("Authorization") || "";
  const adminKeyHeader = request.headers.get("X-Admin-Key") || "";
  const expectedKey = env.ADMIN_SECRET_KEY || "growthhikes-secure-admin-2026";

  if (adminKeyHeader === expectedKey) return true;
  if (authHeader.startsWith("Bearer ") && authHeader.slice(7) === expectedKey) return true;

  return false;
}

export async function onRequestGet({ request, env }) {
  if (!isAuthorized(request, env)) {
    return new Response(JSON.stringify({ error: "Unauthorized access. Cloudflare Zero Trust authentication or Admin Key required." }), {
      status: 401,
      headers: { "Content-Type": "application/json" }
    });
  }

  try {
    if (!env.DB) {
      return new Response(JSON.stringify({
        success: true,
        leads: [],
        notice: "D1 database binding 'DB' not detected. Connect D1 in Cloudflare Pages dashboard."
      }), {
        status: 200,
        headers: { "Content-Type": "application/json" }
      });
    }

    const { results } = await env.DB.prepare(`
      SELECT * FROM leads ORDER BY created_at DESC LIMIT 200
    `).all();

    return new Response(JSON.stringify({
      success: true,
      total: results ? results.length : 0,
      leads: results || []
    }), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
}

export async function onRequestPatch({ request, env }) {
  if (!isAuthorized(request, env)) {
    return new Response(JSON.stringify({ error: "Unauthorized access." }), {
      status: 401,
      headers: { "Content-Type": "application/json" }
    });
  }

  try {
    const { leadId, status, notes } = await request.json();
    if (!leadId) {
      return new Response(JSON.stringify({ error: "leadId is required." }), {
        status: 400,
        headers: { "Content-Type": "application/json" }
      });
    }

    if (env.DB) {
      await env.DB.prepare(`
        UPDATE leads 
        SET status = COALESCE(?, status), 
            notes = COALESCE(?, notes), 
            updated_at = CURRENT_TIMESTAMP 
        WHERE id = ?
      `).bind(status || null, notes || null, leadId).run();

      // Log interaction
      await env.DB.prepare(`
        INSERT INTO lead_interactions (id, lead_id, action, content)
        VALUES (?, ?, 'stage_change', ?)
      `).bind(
        `act_${Date.now()}`,
        leadId,
        `Status updated to: ${status}${notes ? ` | Note: ${notes}` : ''}`
      ).run();
    }

    return new Response(JSON.stringify({ success: true, message: "Lead updated successfully." }), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
}
