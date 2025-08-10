import React, { useRef, useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
  const editorRef = useRef(null);
  const nav = useNavigate();

  const [noteName, setNoteName] = useState("");
  const [activeFormats, setActiveFormats] = useState({
    bold: false,
    italic: false,
    underline: false
  });

  const fontList = [
    "Arial", "Verdana", "Tahoma", "Trebuchet MS", "Times New Roman",
    "Georgia", "Garamond", "Courier New", "Brush Script MT", "Lucida Console",
    "Comic Sans MS", "Impact", "Palatino Linotype", "Segoe UI", "Optima",
    "Candara", "Franklin Gothic Medium", "Century Gothic", "Baskerville", "Futura",
    "Geneva", "Calibri", "Cambria", "Rockwell", "Bookman",
    "Consolas", "Copperplate", "Didot", "Lucida Sans", "Monaco"
  ];

  const execCommand = (command, value = null) => {
    editorRef.current.focus();
    document.execCommand(command, false, value);
    updateActiveFormats();
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      const sel = window.getSelection();
      if (!sel.rangeCount) return;
      sel.deleteFromDocument();
      sel.getRangeAt(0).insertNode(document.createTextNode(text));
    } catch (err) {
      alert("Paste not allowed! Press Ctrl+V instead.");
    }
  };

  const updateActiveFormats = () => {
    setActiveFormats({
      bold: document.queryCommandState("bold"),
      italic: document.queryCommandState("italic"),
      underline: document.queryCommandState("underline")
    });
  };

  const handleNew = () => {
    if (window.confirm("Clear current document?")) {
      editorRef.current.innerHTML = "";
      setNoteName("");
      setActiveFormats({ bold: false, italic: false, underline: false });
      localStorage.removeItem("editNoteId");
      localStorage.removeItem("editNoteName");
      localStorage.removeItem("editNoteContent");
      localStorage.removeItem("editNoteUserEmail");
    }
  };

  const handleDownload = () => {
    const content = editorRef.current.innerText;
    const blob = new Blob([content], {
      type: "text/plain;charset=utf-8",
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = noteName.trim() ? `${noteName}.txt` : "note.txt";
    a.click();
  };

  const handleSaveToDB = async () => {
    const name = noteName.trim();
    const content = editorRef.current.innerHTML;
    const id = localStorage.getItem("editNoteId");
    const email = localStorage.getItem("email");

    if (!name) {
      alert("Please enter a file name before saving.");
      return;
    }

    try {
      if (id) {
        await axios.put(`http://localhost:1234/api/notes/update/${id}`, {
          name,
          content,
          user: { email }
        });
        alert("Note updated successfully!");
      } else {
        await axios.post("http://localhost:1234/api/notes/save", {
          name,
          content,
          user: { email }
        });
        alert("Note saved to database!");
      }

      localStorage.removeItem("editNoteId");
      localStorage.removeItem("editNoteName");
      localStorage.removeItem("editNoteContent");
      localStorage.removeItem("editNoteUserEmail");
      setNoteName("");
      editorRef.current.innerHTML = "";
    } catch (error) {
      console.error("Save error:", error);
      alert("Failed to save note.");
    }
  };

  const goToMyFiles = () => {
    nav("/myfiles");
  };

  useEffect(() => {
    const editor = editorRef.current;
    if (!editor) return;
    editor.addEventListener('keyup', updateActiveFormats);
    editor.addEventListener('mouseup', updateActiveFormats);
    return () => {
      if (editor) {
        editor.removeEventListener('keyup', updateActiveFormats);
        editor.removeEventListener('mouseup', updateActiveFormats);
      }
    };
  }, []);

  useEffect(() => {
    const currentEmail = localStorage.getItem("email");
    const id = localStorage.getItem("editNoteId");
    const name = localStorage.getItem("editNoteName");
    const content = localStorage.getItem("editNoteContent");
    const savedEmail = localStorage.getItem("editNoteUserEmail");

    if (id && name && content && savedEmail === currentEmail) {
      setNoteName(name);
      if (editorRef.current) {
        editorRef.current.innerHTML = content;
      }
    } else {
      localStorage.removeItem("editNoteId");
      localStorage.removeItem("editNoteName");
      localStorage.removeItem("editNoteContent");
      localStorage.removeItem("editNoteUserEmail");

      setNoteName("");
      if (editorRef.current) {
        editorRef.current.innerHTML = "";
      }
    }
  }, []);

  const applyFontSize = (fontSize) => {
    const selection = window.getSelection();
    if (!selection.rangeCount) return;

    const range = selection.getRangeAt(0);
    const span = document.createElement("span");
    span.style.fontSize = `${fontSize}px`;
    span.appendChild(range.extractContents());
    range.deleteContents();
    range.insertNode(span);
  };

  return (
    <div className="dashboard">
      <div className="toolbar">
        <input
          className="filename"
          placeholder="Enter note name"
          value={noteName}
          onChange={(e) => setNoteName(e.target.value)}
        />
        <button title="New" onClick={handleNew}>➕ New</button>
        <button title="My Files" onClick={goToMyFiles}>📁 My Files</button>
        <button title="Save" onClick={handleSaveToDB}>💾 Save</button>
        <button title="Download" onClick={handleDownload}>⬇️ Download</button>
        <button title="Cut" onClick={() => execCommand("cut")}>✂️ Cut</button>
        <button title="Copy" onClick={() => execCommand("copy")}>📋 Copy</button>
        <button title="Paste" onClick={handlePaste}>📥 Paste</button>
        <button title="Undo" onClick={() => execCommand("undo")}>↩️</button>
        <button title="Redo" onClick={() => execCommand("redo")}>↪️</button>
        <button
          title="Bold"
          onClick={() => execCommand("bold")}
          className={activeFormats.bold ? "active" : ""}
        ><b>B</b></button>
        <button
          title="Italic"
          onClick={() => execCommand("italic")}
          className={activeFormats.italic ? "active" : ""}
        ><i>I</i></button>
        <button
          title="Underline"
          onClick={() => execCommand("underline")}
          className={activeFormats.underline ? "active" : ""}
        ><u>U</u></button>

        <label className="label">Font:
          <select
            onChange={(e) => execCommand("fontName", e.target.value)}
            defaultValue=""
          >
            <option value="" disabled>Choose Font</option>
            {fontList.map((font) => (
              <option key={font} value={font}>{font}</option>
            ))}
          </select>
        </label>

        <label className="label">Size:
          <select onChange={(e) => applyFontSize(e.target.value)} defaultValue="">
            <option value="" disabled>Choose Size</option>
            {[8, 10, 12, 14, 16, 18, 20, 24, 28, 32, 36].map((size) => (
              <option key={size} value={size}>{size}px</option>
            ))}
          </select>
        </label>

        <div
          className="profile-icon"
          title="Profile"
          onClick={() => nav("/profile")}
        ></div>
      </div>

      <div
        className="editor"
        contentEditable
        ref={editorRef}
        suppressContentEditableWarning={true}
      ></div>

      <style>{`
        * { box-sizing: border-box; }
        html, body {
          margin: 0;
          padding: 0;
          width: 100vw;
          height: 100vh;
          overflow: hidden;
          background-color: #f0f0f0;
        }
        .dashboard {
          position: absolute;
          top: 0;
          left: 0;
          display: flex;
          flex-direction: column;
          height: 100vh;
          width: 100vw;
        }
        .toolbar {
          display: flex;
          flex-wrap: wrap;
          background: #e0e0e0;
          border-bottom: 1px solid #ccc;
          align-items: center;
          gap: 10px;
          padding: 10px;
        }
        .toolbar button,
        .toolbar select,
        .filename {
          padding: 5px 10px;
          font-size: 14px;
          cursor: pointer;
          background: none;
          border: none;
          color: black;
          border-radius: 4px;
          transition: background 0.2s, color 0.2s;
        }
        .toolbar button:hover {
          background: black;
          color: white;
        }
        .toolbar button.active {
          background: black;
          color: white;
        }
        .toolbar select {
          background: white;
          border: 1px solid #ccc;
        }
        .toolbar .filename {
          width: 200px;
          border: 1px solid #ccc;
        }
        .label {
          display: flex;
          align-items: center;
          font-size: 14px;
          gap: 5px;
        }
        .editor {
          flex: 1;
          width: 100%;
          height: 100%;
          background: white;
          color: black;
          outline: none;
          overflow-y: auto;
          padding: 0 10px;
          margin: 0;
          border: none;
          text-align: left;
          line-height: 1.4;
          white-space: pre-wrap;
        }
        .profile-icon {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background-color: white;
          background-image: url("https://upload.wikimedia.org/wikipedia/commons/9/99/Sample_User_Icon.png");
          background-size: cover;
          background-position: center;
          border: 1px solid #ccc;
          margin-left: auto;
          cursor: pointer;
        }
      `}</style>
    </div>
  );
};

export default HomePage;
