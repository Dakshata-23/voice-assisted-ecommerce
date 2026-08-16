const fs = require('fs');

async function test() {
    const fetch = (await import('node-fetch')).default;
    require('dotenv').config();
    const apiKey = process.env.OPENROUTER_API_KEY;

    const payload = {
        model: "openai/gpt-4o-audio-preview",
        stream: true,
        modalities: ["text", "audio"],
        audio: { voice: "alloy", format: "pcm16" },
        messages: [{ role: "user", content: "Hello" }]
    };

    const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
            "Authorization": `Bearer ${apiKey}`,
            "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
    });

    if (!res.ok) {
        console.error("HTTP ERROR:", res.status, await res.text());
    } else {
        console.log("SUCCESS");
    }
}
test();
