const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const NoteModel = require("./models/note");

const app = express();
app.use(cors());
app.use(express.json());

mongoose
  .connect(
    "mongodb+srv://richardafanyu5_db_user:RjezRxnAf45nV6cY@notesdb.e6bonss.mongodb.net/?retryWrites=true&w=majority&appName=notesdb"
  )
  .then(() => console.log("✅ Connected to MongoDB Atlas"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

app.get("/get", (req, res) => {
  NoteModel.find()
    .then((result) => res.json(result))
    .catch((err) => res.json(err));
});

// Add a new note
app.post("/api/notes", async (req, res) => {
  try {
    const { note, status, duedate } = req.body;

    const newNote = new NoteModel({
      note,
      status,
      duedate,
    });

    await newNote.save();
    res.status(201).json(newNote);
  } catch (err) {
    console.error("Error adding note:", err);
    res.status(500).json({ error: "Failed to add note" });
  }
});

// UPDATE note status
app.put("/api/notes/:id/status", async (req, res) => {
  try {
    const { id } = req.params;
    const note = await NoteModel.findById(id);

    if (!note) {
      return res.status(404).json({ error: "Note not found" });
    }

    // Logic to toggle status
    let newStatus;
    if (note.status === "not-started") newStatus = "started";
    else if (note.status === "started") newStatus = "done";
    else newStatus = "not-started"; // optional: cycle back if needed

    note.status = newStatus;
    await note.save();

    res.json({ message: "✅ Status updated", note });
  } catch (err) {
    console.error("❌ Error updating note:", err);
    res.status(500).json({ error: "Failed to update note" });
  }
});

// DELETE a note by ID
app.delete("/api/notes/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deletedNote = await NoteModel.findByIdAndDelete(id);

    if (!deletedNote) {
      return res.status(404).json({ error: "Note not found" });
    }

    res.json({ message: "✅ Note deleted successfully" });
  } catch (err) {
    console.error("❌ Error deleting note:", err);
    res.status(500).json({ error: "Failed to delete note" });
  }
});

// app.listen(3001, () => {
//   console.log("server is running on port 3001");
// });
