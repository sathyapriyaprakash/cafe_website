const { MongoClient } = require('mongodb');
const dns = require('dns');
dns.setServers(['8.8.8.8']);

const uri = "mongodb+srv://sathyapriyaprakash09_db_user:YrtfowmKj0dPRKzZ@cluster0.1ucxoeo.mongodb.net/saancafe?retryWrites=true&w=majority";

async function run() {
  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 10000 });
  try {
    console.log("Connecting...");
    await client.connect();
    console.log("✅ Successfully connected to Atlas!");
    const db = client.db("saancafe");
    const collection = db.collection("menuitems");
    const count = await collection.countDocuments();
    console.log(`Found ${count} items.`);
  } catch (err) {
    console.error("❌ Connection failed!");
    console.error(err);
  } finally {
    await client.close();
  }
}

run();
