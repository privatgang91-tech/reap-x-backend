import express from "express";
import cors from "cors";
import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

// === CORS GLOBAL ===
app.use(
cors({
origin: "*",
methods: ["GET", "POST", "OPTIONS"],
allowedHeaders: ["Content-Type"],
})
);

// Répondre aux pré-requêtes OPTIONS
app.options("*", cors());

const API_KEY = process.env.OPENROUTER_API_KEY;
const MODEL = "cognitivecomputations/dolphin-mistral-24b-venice-edition:free";
const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";

app.post("/api/generate-lyrics", async (req, res) => {
const { language, style, keywords } = req.body;

const prompt = `
Tu es un écrivain spécialisé dans le rap, style REAP-X.
Tu dois écrire un couplet de 16 mesures.

Contraintes :
- Langue : ${language}
- Style : ${style}
- Mots-clés : ${keywords || "aucun"}

Règles :
- Aucun contenu violent explicite, dangereux ou haineux.
- Style : sombre, technique, métaphorique, glitch/cyberpunk.
- Répond UNIQUEMENT avec les lyrics (pas d’intro, pas d’explication).
`;

try {
const response = await fetch(OPENROUTER_URL, {
method: "POST",
headers: {
"Content-Type": "application/json",
Authorization: `Bearer ${API_KEY}`,
},
body: JSON.stringify({
model: MODEL,
messages: [{ role: "user", content: prompt }],
temperature: 0.75,
}),
});

const data = await response.json();

return res.json({
lyrics: data.choices?.[0]?.message?.content || "Aucune réponse générée.",
});
} catch (err) {
console.error("Erreur IA :", err);
return res.status(500).json({ error: err.message });
}
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
console.log("🔥 Backend opérationnel sur le port " + PORT);
});
