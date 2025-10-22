import React, { useState } from 'react'
import Header from './Header';
import Footer from './Footer';
import Note from './Note';
import notes from './notes'; 
import CreateArea from './CreateArea';


const App = () => {
  const [notes,setNotes] = useState([])
  
  const addNote = (newNote) => {
    setNotes(prevNotes => {
      return [...prevNotes, newNote];
    })
  }
  
  const deleteNote = (id) => {
    setNotes (prevNotes => {
      return prevNotes.filter((noteItem, index) => {
        return index !== id;
      });
    });
  }
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8">
        <CreateArea onAdd = {addNote} />
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
        {notes.map((noteItem,index) => {
          return (
            <Note
              key={index}
              id = {index}
              title={noteItem.title}
              content={noteItem.content}
              onDelete = {deleteNote}
            />
          );
        })}
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default App