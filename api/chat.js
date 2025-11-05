import fetch from "node-fetch";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Only POST requests allowed" });
  }

  const { message } = req.body;
  if (!message) {
    return res.status(400).json({ error: "No message provided" });
  }

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer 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`
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: [{ role: "user", content: message }],
      }),
    });

    const data = await response.json();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: "Request failed", details: error.message });
  }
}
