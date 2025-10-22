import React, { useState } from "react";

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
    <div  className="max-w-2xl mx-auto mt-12 bg-white rounded-2xl shadow-lg p-6 sm:p-8">
      <form className="flex flex-col gap-5">
        <input
          name="title"
          onChange={handleChange}
          value={note.title}
          placeholder="Title"
          className="px-4 h-12 border-2 border-gray-200 rounded-xl text-lg outline-none focus:border-amber-400 focus:shadow-[0_0_8px_rgba(251,188,4,0.3)]"
        />
        <textarea
          name="content"
          onChange={handleChange}
          value={note.content}
          placeholder="Take a note..."
          rows="5"
          className="px-4 py-3 border-2 border-gray-200 rounded-xl text-lg outline-none focus:border-amber-400 focus:shadow-[0_0_8px_rgba(251,188,4,0.3)] resize-none"
        />
        <button onClick={submitNote} className="h-12 w-full bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-base font-medium transition">Add</button>
      </form>
    </div>
  );
}

export default CreateArea;
