// routes/models.js
const fs = require("fs");
const path = require("path");

const memoryPath = path.join(__dirname, "../api_memory/memory.json");

function getMessages() {
if (!fs.existsSync(memoryPath)) return [];
const data = fs.readFileSync(memoryPath, "utf-8");
try {
return JSON.parse(data);
} catch {
return [];
}
}

function saveMessage(user, message) {
const messages = getMessages();
messages.push({ user, message, timestamp: new Date().toISOString() });
fs.writeFileSync(memoryPath, JSON.stringify(messages, null, 2));
}

module.exports = { getMessages, saveMessage };
