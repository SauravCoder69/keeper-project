import React from 'react'

const Note = (props) => {
  const handleClick = () => {
    props.onDelete(props.id);
  }
  return (
    <div className='bg-white rounded-lg shadow-md p-4 relative min-h-[150px] hover:-translate-y-1 hover:shadow-lg transition duration-200'>
        <h1 className='text-lg font-semibold mb-2 pr-14 break-words'>{props.title}</h1>
        <p className='text-gray-700 leading-relaxed break-words'>{props.content}</p>
        <button className='absolute top-2 right-2 bg-red-600 hover:bg-red-700 text-white text-sm px-3 py-1 rounded-md transition' onClick={handleClick}>Delete</button>
    </div>
  )
}

export default Note;