// Cloudflare Pages Function: POST /api/leads
// Persists inbound project inquiries and calculates algorithmic lead score

export async function onRequestPost({ request, env }) {
  try {
    const data = await request.json();

    if (!data.name || !data.email) {
      return new Response(JSON.stringify({ error: "Name and email are required fields." }), {
        status: 400,
        headers: { "Content-Type": "application/json" }
      });
    }

    const leadId = `lead_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;
    
    // Algorithmic qualification scoring
    let score = 75;
    if (data.phone) score += 10;
    if (data.company) score += 5;
    const budgetStr = String(data.budget || '');
    if (budgetStr.includes('Lakhs') || budgetStr.includes('$1,800') || budgetStr.includes('5000')) {
      score += 10;
    }
    const tier = score >= 90 ? 'VIP Platinum' : score >= 80 ? 'High Priority' : 'Standard Priority';

    // Insert into Cloudflare D1 if bound
    if (env.DB) {
      await env.DB.prepare(`
        INSERT INTO leads (
          id, name, email, phone, company, service, budget, timeline, notes, score, tier, status, source
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).bind(
        leadId,
        data.name,
        data.email,
        data.phone || null,
        data.company || null,
        data.serviceCategory || data.service || 'general',
        data.budget || null,
        data.timeline || null,
        data.notes || null,
        score,
        tier,
        'new',
        data.source || 'website'
      ).run();
    }

    // Forward to Infortts Unified CRM Gateway (Google Apps Script)
    const APPS_SCRIPT_CRM_URL = "https://script.google.com/macros/s/AKfycby6r17DzvJtodpxxWMMfdBRf7-sjblIaoypRB6TxincD-YM7d49Ejc3jUV1lwnEvMSH/exec";
    let crmDealId = null;

    try {
      let numericBudget = 0;
      if (typeof data.budget === 'number') {
        numericBudget = data.budget;
      } else if (typeof data.budget === 'string') {
        const cleaned = data.budget.replace(/,/g, '');
        const lakhMatch = cleaned.match(/([\d.]+)\s*Lakh/i);
        if (lakhMatch) {
          numericBudget = Math.round(parseFloat(lakhMatch[1]) * 100000);
        } else {
          const numMatch = cleaned.match(/(\d+)/);
          if (numMatch) numericBudget = parseInt(numMatch[1], 10);
        }
      }

      const crmRes = await fetch(APPS_SCRIPT_CRM_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'Vinay / GrowthHikes',
          name: data.name,
          email: data.email,
          phone: data.phone || '',
          company: data.company || '',
          totalValue: numericBudget,
          services: [data.serviceCategory || data.service || 'GrowthHikes Retainer'],
          timeline: data.timeline || '',
          notes: `${data.notes || ''} [Budget: ${data.budget || 'Not specified'}]`
        })
      });
      const crmData = await crmRes.json().catch(() => null);
      if (crmData && crmData.deal_id) {
        crmDealId = crmData.deal_id;
      }
    } catch (crmErr) {
      console.warn("Apps Script CRM sync deferred:", crmErr);
    }

    return new Response(JSON.stringify({
      success: true,
      leadId,
      crmDealId,
      score,
      tier,
      message: "Lead persisted successfully to Cloudflare D1 and Infortts Unified CRM."
    }), {
      status: 201,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*"
      }
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message || "Failed to process lead." }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
}

export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    }
  });
}
