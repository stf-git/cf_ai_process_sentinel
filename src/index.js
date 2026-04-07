export default {
	async fetch(request, env) {
		console.log("¿IA configurada?:", !!env.AI);
		if (request.method !== "POST") {
			return new Response("Envía un proceso por POST para analizarlo.");
		}

		try {
			const data = await request.json();

			const systemPrompt = `Eres un experto en Malware Analisis y Ciberseguridad Forense para Linux.
			Analiza el siguiente proceso sospechoso detectado en una maquina Kali:
			- Proceso: ${data.name}
			- Usuario: ${data.user}
			- Comando ejecutado: ${data.cmd}
			
			Indica nivel de riesgo (Bajo, Medio, Alto) y por qué es sospechoso.`;

			const aiResponse = await env.AI.run('@cf/meta/llama-3-8b-instruct', {
				messages: [{ role: 'system', content: systemPrompt }]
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
	},
};
