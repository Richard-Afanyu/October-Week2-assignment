const mongoose = require("mongoose");

const NoteSchema = new mongoose.Schema({
  note: String,
  duedate: String,
  status: {
    type: String,
    default: "not-started",
  },
});

const NoteModel = mongoose.model("notesdb", NoteSchema);
module.exports = NoteModel;
