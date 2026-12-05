const express = require('express');
const dns = require('dns');
dns.setServers(['8.8.8.8']);
const { MongoClient } = require('mongodb');
const dotenv = require('dotenv');
const cors = require('cors');

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const uri = process.env.MONGO_URI;
const client = new MongoClient(uri);

app.get('/api/menu', async (req, res) => {
  try {
    const db = client.db("saancafe");
    const items = await db.collection("menuitems").find({}).toArray();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/', (req, res) => res.send('SAAN CAFE RAW API is running...'));

const start = async () => {
  try {
    console.log("📡 Connecting to Atlas with MongoClient...");
    await client.connect();
    console.log("✅ MongoClient Connected!");
    app.listen(5000, () => console.log("🚀 Server running on port 5000"));
  } catch (err) {
    console.error("❌ Failed to connect:", err);
  }
};

start();
