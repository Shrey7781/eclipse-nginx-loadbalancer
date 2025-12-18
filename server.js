const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

const replicaApp  = process.env.APP_NAME

// Serve static files from current directory
app.use(express.static(__dirname));

// Serve index.html on root
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
  console.log(`Request served by ${replicaApp}`)
  
});

// Fallback (optional, safe)
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
  console.log(`Request served by ${replicaApp}`)
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 ${replicaApp} listening at http://localhost:${PORT}`);
});
