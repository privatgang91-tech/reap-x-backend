// routes/chat.js
const express = require("express");
const router = express.Router();
const { saveMessage, getMessages } = require("./models.js");

router.get("/", (req, res) => {
const messages = getMessages();
res.json(messages);
});

router.post("/", (req, res) => {
const { user, message } = req.body;
if (!user || !message) return res.status(400).json({ error: "Missing fields" });
saveMessage(user, message);
res.json({ success: true });
});

module.exports = router;