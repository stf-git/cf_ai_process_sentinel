// src/index.js
var index_default = {
  async fetch(request, env) {
    console.log("\xBFIA configurada?:", !!env.AI);
    if (request.method !== "POST") {
      return new Response("Env\xEDa un proceso por POST para analizarlo.");
    }
    try {
      const data = await request.json();
      const {name, user, cmd} = data;
      const systemPrompt = `You are a Senior Linux Forensic and Malware Analysis expert. 
      
Analyze the following suspicious process detected on a Kali Linux machine:
- Process Name: ${name}
- User: ${user}
- Command executed: ${cmd}

Provide a risk assessment (Low, Medium, High) and explain why it is suspicious. 
YOUR ENTIRE RESPONSE MUST BE IN ENGLISH.`;
      const aiResponse = await env.AI.run("@cf/meta/llama-3-8b-instruct", {
        messages: [{ role: "system", content: systemPrompt }]
      });
      const logId = `kali_log_${Date.now()}`;
      await env.SENTINEL_KV.put(logId, JSON.stringify({
        name: data.name,
        risk: aiResponse.response
      }));
      return new Response(JSON.stringify({
        status: "Analizado",
        reporte: aiResponse.response
      }), { headers: { "Content-Type": "application/json" } });
    } catch (e) {
      return new Response("Error procesando los datos: " + e.message, { status: 400 });
    }
  }
};
export {
  index_default as default
};
//# sourceMappingURL=index.js.map
