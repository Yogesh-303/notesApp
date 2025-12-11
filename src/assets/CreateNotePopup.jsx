import "./CreateNotePopup.css";

const CreateNotePopup = ({ isOpen, onClose, onSave, note, setNote }) => {

  if (!isOpen) return null;

  return (
    <div className="popup-overlay" id="popup">
      <div className="popup-box">
        <h2>Create Note</h2>

        {/* Note Title Input */}
        <input
          type="text"
          value={note.noteTitle}
          onChange={(e) =>
            setNote({ ...note, noteTitle: e.target.value })
          }
          placeholder="Note Title"
          className="title-input"
        />

        {/* Note Message Input */}
        <textarea
          value={note.noteMessage}
          onChange={(e) =>
            setNote({ ...note, noteMessage: e.target.value })
          }
          placeholder="Write your note..."
        ></textarea>

        <div className="popup-actions">
          <button className="cancel" onClick={onClose}>Cancel</button>
          <button className="save" onClick={onSave}>Save</button>
        </div>
      </div>
    </div>
  );
};

export default CreateNotePopup;
