# 🛡️ cf_ai_process_sentinel

**AI-powered security analyzer for Linux processes.** Developed for the **Cloudflare Summer 2026 Software Engineering Internship**.

---

## 📖 Overview
This project is a specialized tool for **Cybersecurity** students and professionals. It allows users to send process metadata (name, user, and command) from a **Kali Linux** machine to an AI engine on the Edge. The AI analyzes the data to determine if the process is a legitimate system operation or a potential threat (like a Reverse Shell or Malware).

## 🛠️ How it Works
1. **Frontend/Input:** Receives process data via POST requests.
2. **Brain (Workers AI):** Uses the `Llama 3` model to perform forensic analysis.
3. **Memory (KV Storage):** Saves every analysis into a persistent database to track system health over time.
4. **Environment:** Designed and tested on **Kali Linux**.

## 🚀 Technologies Used
* **Cloudflare Workers:** Serverless backend logic.
* **Workers AI:** Running `@cf/meta/llama-3-8b-instruct`.
* **Cloudflare KV:** Persistent state/memory for analysis logs.
* **Wrangler CLI:** Development and deployment tool.

## 📝 Usage
Send a JSON payload to the worker URL

```bash
curl -X POST https://cf-ai-process-sentinel.tapiasdavidjose.workers.dev \
  -H "Content-Type: application/json" \
  -d '{
    "name": "msfvenom_payload",
    "user": "root",
    "cmd": "python3 -c \"import socket...\""
  }'
