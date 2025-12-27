import cors from "cors";
import mongoose from "mongoose";
import express from "express";
import Task from "./models/Task.js";

async function main() {
  await mongoose.connect("mongodb://localhost:27017/taskmanager");
  console.log("Mongo connected");
}
main();

const app = express();
const port = 3000;

app.use(express.json());

app.use(cors());


app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/test", (req, res) => {
  res.send("TEST WORKING");
});
 

app.get("/tasks", async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});

app.post("/tasks", async (req, res) => {
  try {
    const task = await Task.create({
      title: req.body.title,
    });

    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.delete("/tasks/:id",async (req,res)=>{
    try {
    const { id } = req.params;

    const deletedTask = await Task.findByIdAndDelete(id);

    if (!deletedTask) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json({ message: "Task deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.put("/tasks/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { title } = req.body;

    const updatedTask = await Task.findByIdAndUpdate(
      id,
      { title },          // ✅ update title
      { new: true }       // return updated document
    );

    if (!updatedTask) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});



app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
