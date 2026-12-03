// 01-connect.js
// Connect Node.js to MongoDB and check that the connection works.
// Setup (once): npm install        (MongoDB must be running on your computer)
// Run: node 01-connect.js

const { MongoClient } = require("mongodb");

// Connection string = where the database lives. Local MongoDB uses port 27017 by default.
const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017";
const client = new MongoClient(uri);

async function main() {
  try {
    await client.connect(); // open the connection
    console.log("Connected to MongoDB");

    // "ping" is a small command that proves the server answers
    const result = await client.db("nodejs_course").command({ ping: 1 });
    console.log("Ping result:", result.ok === 1 ? "OK" : "failed");
  } catch (error) {
    console.log("Could not connect:", error.message);
  } finally {
    await client.close(); // always close the connection when we are done
    console.log("Connection closed");
  }
}

main();
