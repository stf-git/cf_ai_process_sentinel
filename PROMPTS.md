# AI Interaction Logs

En cumplimiento con las instrucciones del "Optional Assignment", este archivo detalla la interacción con la IA (Gemini) para el desarrollo de **CF AI Process Sentinel**.

## 1. Fase de Ideación
**Prompt inicial:** > "Estudio ciberseguridad y quiero crear una IA en Cloudflare que analice procesos de sistema y determine si son maliciosos o sospechosos."

**Resultado:** La IA sugirió una arquitectura usando Workers AI (Llama 3), KV para memoria y un enfoque en metadatos de procesos (usuario, comando, path).

## 2. Configuración Técnica y Debugging
**Prompts clave durante el desarrollo:**
- *"¿Cómo configuro el archivo wrangler.toml para usar Workers AI y KV al mismo tiempo?"*
- *"Me da error 'Cannot read properties of undefined (reading run)', ¿cómo lo soluciono?"*
- *"El modelo Llama 3.3 me da error 5007, ¿qué alternativa estable puedo usar?"*

**Resultado:** Se resolvieron problemas de bindings, configuración del modo `--remote` en Kali Linux y se ajustó el modelo a `@cf/meta/llama-3-8b-instruct` para mayor estabilidad.

## 3. Refinamiento del "System Prompt"
**Prompt:** > "Crea un system prompt que convierta a la IA en un analista forense senior de Linux, que detecte Reverse Shells y el uso indebido de root."

**Resultado:** Se generó el prompt de seguridad que ahora reside en el motor del Worker.
## 4. Generar lista de PROMPTS.md
**Prompt:** > "Crea una lista con todos los prompts que te he hecho en esta conversacion y las respuestas generales a estos. Esto se usara en el apartado de prompts.md por lo que intenta que sea de forma general y representa las ideas principales"
**Resultado:** Se generó PROMPTS.md.

······················································································································································································································································································································································································································································································

As the work was done completly in spanish because I didn't though about doing it in english, here is the translation of the prompts(this is human, not IA):

# AI Interaction Logs

In compliance with the "Optional Assignment" instructions, this file details the interaction with the AI ​​(Gemini) for the development of **CF AI Process Sentinel**.

## 1. Ideation Phase
**Initial Message:** > "I study cybersecurity and want to create an AI on Cloudflare that analyzes system processes and determines if they are malicious or suspicious."

**Result:** The AI ​​suggested an architecture using AI Workers (Llama 3), Key Values ​​for memory, and a focus on process metadata (user, command, path).

## 2. Technical Configuration and Debugging
**Key questions during development:**
- *"How do I configure the wrangler.toml file to use AI Workers and KV simultaneously?"*
- *"I'm getting the error 'Unable to read properties of undefined (read execution)', how do I fix this?"*
- *"The Llama 3.3 model is giving me error 5007, what stable alternative can I use?"*

**Result:** Linking issues were resolved, `--remote` mode was configured in Kali Linux, and the model was adjusted to `@cf/meta/llama-3-8b-instruct` for greater stability.

## 3. Refinement of the "System Warning"
**Question:** > "Create a system warning that will turn AI into a senior Linux forensic analyst, detecting Reverse Shells and root misuse."

**Result:** The security alert was generated and is now stored in the Worker's engine.

## 4. Generate PROMPTS.md list
**Question:** > "Create a list of all the alerts I've sent you in this conversation and the general responses to them. This will be used in the PROMPTS.md section, so try to keep it general and represent the main ideas."
**Result:** PROMPTS.md was generated.
