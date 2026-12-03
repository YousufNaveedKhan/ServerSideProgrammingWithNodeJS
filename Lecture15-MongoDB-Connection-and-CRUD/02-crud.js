// 02-crud.js
// CRUD operations (Create, Read, Update, Delete) with the MongoDB Node.js driver.
// Run: node 02-crud.js

const { MongoClient } = require("mongodb");

const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017";
const client = new MongoClient(uri);

async function main() {
  try {
    await client.connect();
    const students = client.db("nodejs_course").collection("students");

    await students.deleteMany({}); // start from an empty collection so the output is the same every time

    // ---- CREATE ----
    const one = await students.insertOne({ name: "Ali", city: "Karachi", marks: 72 });
    console.log("insertOne  -> acknowledged:", one.acknowledged);

    const many = await students.insertMany([
      { name: "Sara", city: "Lahore", marks: 88 },
      { name: "Bilal", city: "Karachi", marks: 35 },
      { name: "Hina", city: "Quetta", marks: 91 },
    ]);
    console.log("insertMany -> inserted:", many.insertedCount);

    // ---- READ ----
    console.log("\nAll students:");
    const all = await students.find().toArray(); // find() gives a cursor, toArray() makes it an array
    all.forEach((s) => console.log(`  ${s.name} (${s.city}) - ${s.marks}`));

    const sara = await students.findOne({ name: "Sara" });
    console.log("\nfindOne Sara ->", sara.city, sara.marks);

    const karachi = await students.find({ city: "Karachi" }).toArray();
    console.log("Filter city = Karachi ->", karachi.map((s) => s.name));

    const passed = await students.find({ marks: { $gte: 40 } }).sort({ marks: -1 }).toArray();
    console.log("marks >= 40, highest first ->", passed.map((s) => `${s.name}:${s.marks}`));

    const top2 = await students.find({}, { projection: { _id: 0, name: 1 } }).sort({ marks: -1 }).limit(2).toArray();
    console.log("Top 2 (only names) ->", top2);

    console.log("Total students ->", await students.countDocuments());

    // ---- UPDATE ----
    const upd = await students.updateOne({ name: "Bilal" }, { $set: { marks: 55 } });
    console.log("\nupdateOne Bilal -> matched:", upd.matchedCount, "modified:", upd.modifiedCount);

    const updMany = await students.updateMany({ city: "Karachi" }, { $inc: { marks: 5 } });
    console.log("updateMany Karachi (+5 marks) -> modified:", updMany.modifiedCount);

    const bilal = await students.findOne({ name: "Bilal" });
    console.log("Bilal now has", bilal.marks, "marks");

    // ---- DELETE ----
    const del = await students.deleteOne({ name: "Hina" });
    console.log("\ndeleteOne Hina -> deleted:", del.deletedCount);

    const delMany = await students.deleteMany({ marks: { $lt: 70 } });
    console.log("deleteMany marks < 70 -> deleted:", delMany.deletedCount);

    console.log("Left ->", (await students.find().toArray()).map((s) => s.name));
  } catch (error) {
    console.log("Error:", error.message);
  } finally {
    await client.close();
  }
}

main();