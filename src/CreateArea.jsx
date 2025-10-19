import React, { useState } from "react";
import "./CreateArea.css";

const CreateArea = (props) => {
  const [note, setNote] = useState({
    title: "",
    content: ""
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setNote(prevNote => ({
      ...prevNote,
      [name]: value
    }));
  }

  const submitNote = (event) => {
    event.preventDefault();
    
   
    if (note.title.trim() === "" || note.content.trim() === "") {
      alert("Please fill in both title and content fields!");
      return;
    }
    
    props.onAdd(note);
    setNote({ title: "", content: "" });
  }

  return (
    <div  className="create-area">
      <form>
        <input
          name="title"
          onChange={handleChange}
          value={note.title}
          placeholder="Title"
        />
        <textarea
          name="content"
          onChange={handleChange}
          value={note.content}
          placeholder="Take a note..."
          rows="3"
        />
        <button onClick={submitNote} >Add</button>
      </form>
    </div>
  );
}

export default CreateArea;
