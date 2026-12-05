// server.js
// The Students REST API from Lecture 11, but now the data is saved in MongoDB.
// Setup (once): npm install        (MongoDB must be running)
// Run: node server.js
// Test with Postman or PowerShell (commands are in the README).

const express = require("express");
const { MongoClient, ObjectId } = require("mongodb");

const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017";
const port = process.env.PORT || 3000;

const client = new MongoClient(uri); 
const app = express();
app.use(express.json());

let students; // will hold the MongoDB collection once we are connected

// Every route that has :id first checks that it is a valid MongoDB ObjectId
function checkId(req, res, next) {
  if (!ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ error: "Invalid id" });
  }
  next();
}

function isValid(body) {
  return body && typeof body.name === "string" && body.name.trim() !== "" && typeof body.city === "string" && body.city.trim() !== "";
}

// READ all  (optional filter: /students?city=Karachi)
app.get("/students", async (req, res) => {
  const filter = req.query.city ? { city: req.query.city } : {};
  res.json(await students.find(filter).toArray());
});

// READ one
app.get("/students/:id", checkId, async (req, res) => {
  const student = await students.findOne({ _id: new ObjectId(req.params.id) });
  if (!student) return res.status(404).json({ error: "Student not found" });
  res.json(student);
});

// CREATE
app.post("/students", async (req, res) => {
  if (!isValid(req.body)) {
    return res.status(400).json({ error: "name and city are required" });
  }
  const student = { name: req.body.name.trim(), city: req.body.city.trim() };
  const result = await students.insertOne(student); // insertOne adds _id to our object
  res.status(201).json({ _id: result.insertedId, ...student });
});

// UPDATE
app.put("/students/:id", checkId, async (req, res) => {
  if (!isValid(req.body)) {
    return res.status(400).json({ error: "name and city are required" });
  }
  const _id = new ObjectId(req.params.id);
  const result = await students.updateOne({ _id }, { $set: { name: req.body.name.trim(), city: req.body.city.trim() } });
  if (result.matchedCount === 0) return res.status(404).json({ error: "Student not found" });
  res.json(await students.findOne({ _id }));
});

// DELETE
app.delete("/students/:id", checkId, async (req, res) => {
  const result = await students.deleteOne({ _id: new ObjectId(req.params.id) });
  if (result.deletedCount === 0) return res.status(404).json({ error: "Student not found" });
  res.status(204).end();
});

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Error handler: bad JSON from the client, or any unexpected error (like a database problem)
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON" });
  }
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

// Connect to the database FIRST, then start listening for requests
async function start() {
  try {
    await client.connect();
    students = client.db("nodejs_course").collection("api_students");
    console.log("Connected to MongoDB");
    app.listen(port, () => console.log(`Server running at http://localhost:${port}`));
  } catch (error) {
    console.log("Could not connect to MongoDB:", error.message);
    process.exit(1);
  }
}

start();
