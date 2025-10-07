import { useState, useEffect } from "react";
import "./App.css";
import axios from "axios";

function App() {
  const filterOptions = [
    {
      id: "1",
      title: "All",
      text: "all",
    },
    {
      id: "2",
      title: "Not Started",
      text: "not-started",
    },
    {
      id: "3",
      title: "Started",
      text: "started",
    },
    {
      id: "4",
      title: "Done",
      text: "done",
    },
  ];

  const [open, setOpen] = useState(false);
  const [filterOption, setFilterOption] = useState("all");
  const [noteInfo, setNoteInfo] = useState({
    note: "",
    duedate: "",
    status: "not-started",
  });
  const [notes, setNotes] = useState([]);

  const handleAdd = async () => {
    try {
      const res = await axios.post(
        "http://server-tau-one-41.vercel.app/api/notes",
        noteInfo
      );
      alert("Note added successfully!");

      // clear form
      setNoteInfo({
        note: "",
        status: "not-started",
        duedate: "",
      });
    } catch (err) {
      console.error(" Error adding note:", err);
      alert("Failed to add note. Check console for details.");
    }
  };

  const handleUpdate = async (id) => {
    try {
      const res = await axios.put(
        `http://server-tau-one-41.vercel.app/api/notes/${id}/status`
      );
      const updatedNote = res.data.note;

      // update local state
      setNotes((prev) =>
        prev.map((n) => (n._id === updatedNote._id ? updatedNote : n))
      );
    } catch (err) {
      console.error("❌ Error updating status:", err);
      alert("Failed to update status. Check console for details.");
    }
  };

  const handleRemove = async (id) => {
    try {
      await axios.delete(`http://server-tau-one-41.vercel.app/api/notes/${id}`);
      alert("Note deleted successfully!");
      // refresh the list
      setNotes(notes.filter((note) => note._id !== id));
    } catch (err) {
      console.error("❌ Error deleting note:", err);
      alert("Failed to delete note. Check console for details.");
    }
  };

  useEffect(() => {
    axios
      .get("http://server-tau-one-41.vercel.app/get")
      .then((result) => setNotes(result.data))
      .catch((err) => console.log(err));
  }, [notes]);

  let displayData = notes;
  if (filterOption === "not-started") {
    displayData = notes.filter((item) => item.status === "not-started");
  } else if (filterOption === "started") {
    displayData = notes.filter((item) => item.status === "started");
  } else if (filterOption === "done") {
    displayData = notes.filter((item) => item.status === "done");
  } else {
    displayData = notes;
  }

  const handleSetFilter = (e) => {
    setFilterOption(e);
  };

  const handleNoteAdd = (e) => {
    e.preventDefault();

    const form = document.querySelector("form");
    if (!form) return;
    form.reset();
  };

  return (
    <div className="App">
      <div className="container">
        {/* top section */}
        <div className="topSection">
          <h2>Note app finale</h2>
          <p>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ducimus
            molestiae voluptatem sint. Architecto, asperiores pariatur.
          </p>
        </div>

        {/* filter section */}
        <div className="filterOptions">
          {filterOptions.map((item) => (
            <button
              key={item.id}
              onClick={() => handleSetFilter(item.text)}
              className="filterButton"
            >
              {item.title}
            </button>
          ))}
          <button onClick={() => setOpen((prev) => !prev)}>Add Note</button>
        </div>

        {/* add new note section */}
        {open ? (
          <div>
            <h3 className="newNoteTitle">Add new note</h3>
            <form onSubmit={(e) => handleNoteAdd(e)} className="form">
              <input
                type="text"
                placeholder="Enter the note"
                required
                onChange={(e) =>
                  setNoteInfo((prev) => {
                    return {
                      ...prev,
                      note: e.target.value,
                    };
                  })
                }
              />
              <input
                type="date"
                required
                onChange={(e) =>
                  setNoteInfo((prev) => {
                    return {
                      ...prev,
                      duedate: e.target.value,
                    };
                  })
                }
              />
              <select
                name="status"
                id="status"
                onChange={(e) =>
                  setNoteInfo((prev) => {
                    return {
                      ...prev,
                      status: e.target.value,
                    };
                  })
                }
              >
                <option value="not-started">Not Started</option>
                <option value="started">Started</option>
                <option value="done">Done</option>
              </select>
              <button type="submit" onClick={handleAdd}>
                Add note
              </button>
            </form>
          </div>
        ) : (
          <div></div>
        )}

        {/* display notes section */}
        <div>
          {displayData.length === 0 ? (
            <h2 className="noNotesHeading">No notes</h2>
          ) : (
            <div className="notes">
              {displayData.map((item) => (
                <div key={item._id} className="noteCard">
                  {/* left side */}
                  <div className="leftSide">
                    <h4>{item.note}</h4>
                    <p>{item.duedate}</p>
                    <p
                      className={
                        item.status === "not-started"
                          ? "notStarted"
                          : item.status === "started"
                          ? "started"
                          : "done"
                      }
                    >
                      {item.status}
                    </p>
                  </div>
                  {/* right side */}
                  <div className="buttons">
                    {/* make sure to change the params passed to item._id */}
                    {item.status === "done" ? (
                      <></>
                    ) : (
                      <button onClick={() => handleUpdate(item._id)}>
                        Update
                      </button>
                    )}

                    <button onClick={() => handleRemove(item._id)}>
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
