import React, { useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");

  const [notes, setNotes] = useState(
  JSON.parse(localStorage.getItem("notes")) || []
);

  const addNote = () => {


    if (!title || !details) return;

    const newNote = {
      id: Date.now(),
      title,
      details,
    };

    

    const updatedNotes = [...notes, newNote];

    setNotes(updatedNotes);

    localStorage.setItem(
      "notes",
      JSON.stringify(updatedNotes)
    );

    setTitle("");
    setDetails("");
  };


  const deleteNote = (id) => {
  const updatedNotes = notes.filter(
    (note) => note.id !== id
  );

  setNotes(updatedNotes);

  localStorage.setItem(
    "notes",
    JSON.stringify(updatedNotes)
  );
  };




  return (
    <div className="min-h-screen bg-black text-white flex flex-col lg:flex-row">
      
      {/* Left */}
      <div className="w-full lg:w-1/2 px-10 pt-16">
        <h1 className="text-5xl font-bold mb-10">Add Notes</h1>

        <input
          type="text"
          placeholder="Enter Notes Heading"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full h-20 border-4 border-white rounded-lg px-6 bg-transparent text-2xl"
        />

        <textarea
          placeholder="Write Details"
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          className="w-full h-60 mt-6 border-4 border-white rounded-lg p-6 bg-transparent text-2xl resize-none"
        />

        <button
          onClick={addNote}
          className="w-full h-20 mt-6 bg-white text-black text-2xl font-bold rounded-lg"
        >
          Add Note
        </button>
      </div>

      {/* Divider */}
      <div className="hidden lg:block w-[2px] bg-white"></div>

      {/* Right */}
      <div className="w-full lg:w-1/2 px-10 pt-16">
        <h1 className="text-5xl font-bold mb-10">Recent Notes</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {notes.map((note) => (
            <div
              key={note.id}
              className=" text-black rounded-2xl p-5 w-[200px] h-[250px] flex flex-col  bg-[url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSe1HDmYJpZj0lHU6f2Y_tojFJscoKi1_jBqQ&s')]"
            >
              <h2 className="text-3xl font-bold mb-4">
                {note.title}
              </h2>

              <p className="text-lg text-gray-800 break-words flex-1 overflow-auto ">
                {note.details}
              </p>

              <button

                onClick={() => deleteNote(note.id)}                
                className="bg-red-500 text-white px-4 py-2 rounded-lg mt-auto w-full "
              >
                delet
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;