import React, { useState, useEffect } from "react";
import CreatePop from "./assets/CreateNotePopup.jsx";
import "./App.css";

function App() {
  const [isOpen, setIsOpen] = useState(false);

  const [noteData, setNote] = useState({
    noteTitle: "",
    noteMessage: "",
    noteTime: ""
  });

  const [notesList, setNotesList] = useState(() => {
    const saved = localStorage.getItem("notes");
    return saved ? JSON.parse(saved) : [];
  });

  // Save notes whenever notesList changes
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notesList));
  }, [notesList]);

  // Save note function
  const saveNote = () => {
    if (noteData.noteTitle.trim() === "" || noteData.noteMessage.trim() === "") {
      alert("Please fill title and message");
      return;
    }

    const newNote = {
      ...noteData,
      noteTime: new Date().toLocaleString()
    };

    setNotesList([...notesList, newNote]);

    // Clear input after save
    setNote({
      noteTitle: "",
      noteMessage: "",
      noteTime: ""
    });

    setIsOpen(false);
  };

  // delete note
  const deleteNote = (index) => {
    const updated = notesList.filter((_, i) => i !== index);
    setNotesList(updated);
  };

  return (
    <>
      <div className="noteSection">
        <div className="headerWrapper">
          <div className="col HeadSection">
            <div className="headTitle">My Notes</div>
          </div>

          <div className="col addNoteSection">
            <span className="addNote" onClick={() => setIsOpen(true)}>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                className="icon">
                <path stroke="none" d="M0 0h24v24H0z" />
                <path d="M12 5v14" />
                <path d="M5 12h14" />
              </svg>
            </span>
          </div>
        </div>

        <div className="bodyWrapper">
          <div className="stickyNotes">
            {notesList.map((item, index) => (
              <div key={index} className="stickyNote">
                <div className="title">{item.noteTitle}</div>
                <div className="message">{item.noteMessage}</div>
                <div className="dateTime">{item.noteTime}</div>

                <div className="deleteSticky" onClick={() => deleteNote(index)}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                    viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                    className="icon">
                    <path stroke="none" d="M0 0h24v24H0z" />
                    <path d="M4 7h16" />
                    <path d="M10 11v6" />
                    <path d="M14 11v6" />
                    <path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12" />
                    <path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <CreatePop
        isOpen={isOpen}
        onSave={saveNote}
        onClose={() => setIsOpen(false)}
        note={noteData}
        setNote={setNote}
      />
    </>
  );
}

export default App;
