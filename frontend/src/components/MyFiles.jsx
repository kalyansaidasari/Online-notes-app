import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function MyFiles() {
  const [notes, setNotes] = useState([]);
  const navigate = useNavigate();

  const fetchNotes = async () => {
    const email = localStorage.getItem("email");
    if (!email) {
      alert("You need to log in first.");
      navigate("/"); // Redirect to login/register page
      return;
    }
    const res = await axios.get(`http://localhost:1234/api/notes/user?email=${email}`);
    setNotes(res.data.reverse()); // show latest first
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this note?");
    if (confirmed) {
      await axios.delete(`http://localhost:1234/api/notes/delete/${id}`);
      fetchNotes();
    }
  };

  const handleEdit = (note) => {
    localStorage.setItem("editNoteId", note.id);
    localStorage.setItem("editNoteName", note.name);
    localStorage.setItem("editNoteContent", note.content);
    localStorage.setItem("editNoteUserEmail", note.user.email);
    navigate("/homepage"); // Navigate to homepage for editing
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Your Saved Notes</h1>
      {notes.length === 0 ? <p>No notes found.</p> : (
        <ul style={{ listStyle: "none", padding: 0, width: "300px" }}>
          {notes.map((note, index) => (
            <li key={note.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
              <span>{index + 1}. {note.name}</span>
              <div>
                <button
                  onClick={() => handleEdit(note)}
                  style={{ backgroundColor: "#2196F3", color: "white", border: "none", padding: "5px 10px", marginRight: "5px", borderRadius: "5px", cursor: "pointer" }}
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(note.id)}
                  style={{ backgroundColor: "#f44336", color: "white", border: "none", padding: "5px 10px", borderRadius: "5px", cursor: "pointer" }}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default MyFiles;
