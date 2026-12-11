// Cloudflare Worker: secure OpenAI-compatible assistant proxy.
// Set OPENAI_API_KEY as a Worker secret. Never place it in the mobile app.
export default {
 async fetch(request, env) {
  const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type" };
  if (request.method === "OPTIONS") return new Response(null, { headers: cors });
  if (request.method !== "POST") return Response.json({ error: "Method not allowed" }, { status: 405, headers: cors });
  if (!env.OPENAI_API_KEY) return Response.json({ error: "AI service is not configured" }, { status: 503, headers: cors });
  try {
   const body = await request.json();
   const context = body.context || {};
   const message = String(body.message || "").slice(0, 4000);
   const summary = JSON.stringify(context).slice(0, 12000);
   const upstream = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: { "Authorization": "Bearer " + env.OPENAI_API_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({ model: env.OPENAI_MODEL || "gpt-4o-mini", messages: [
     { role: "system", content: "Você é o assistente do CreatorFlow. Ajude a organizar produção de conteúdo usando o contexto fornecido. Não invente dados. Responda em português brasileiro." },
     { role: "user", content: "Contexto atual do CreatorFlow: " + summary + "\n\nPedido: " + message }
    ], max_tokens: 700 })
   });
   const result = await upstream.json();
   if (!upstream.ok) return Response.json({ error: result.error?.message || "AI provider error" }, { status: 502, headers: cors });
   return Response.json({ reply: result.choices?.[0]?.message?.content || "" }, { headers: cors });
  } catch (error) { return Response.json({ error: "Invalid request" }, { status: 400, headers: cors }); }
 }
};
