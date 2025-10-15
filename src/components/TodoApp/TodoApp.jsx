import React, { useState } from "react";


export default function TodoApp() {



  const [tasks, setTasks] = useState([]);

  const [newTask, setNewTask] = useState("");


//   To add a New Task or Edit
  const [editingIndex, setEditingIndex] = useState(null);
  const [editingText, setEditingText] = useState("");




  const handleAdd = () => {

    if (newTask.trim() === "") return;
    setTasks([...tasks, newTask]);
    setNewTask("");
  };

  const handleDelete = (index) => {
    const updated = tasks.filter((_, i) => i !== index);
    setTasks(updated);
  };


  const handleEdit = (index) => {
    setEditingIndex(index);
    setEditingText(tasks[index]);
  };


  const handleSave = () => {
    const updated = [...tasks];
    updated[editingIndex] = editingText;
    setTasks(updated);
    setEditingIndex(null);
    setEditingText("");
  };





//Rendering the Results
  return (

    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-md">


        <h1 className="text-2xl font-bold text-gray-800 mb-4 text-center">
          To‑Do-List
        </h1>


    
        <div className="flex gap-2 mb-6">

          <input
            type="text" value={newTask} onChange={(e) => setNewTask(e.target.value)} placeholder= "Enter a task" className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />


          <button
            onClick={handleAdd} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition btn"
          >
            Add
          </button>


        </div>





        <ul className="space-y-3">

            {/*  store task in array push/pop as map */}
          {tasks.map((task, index) => (
            <li
              key={index}
              className="flex items-center justify-between bg-gray-50 p-3 rounded-lg shadow-sm"
            >


              {editingIndex === index ? (
                <input
                  type="text" value={editingText} onChange={(e) => setEditingText(e.target.value)} className="flex-1 border border-gray-300 rounded-lg px-2 py-1 mr-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />


              ) : (
                <span className="flex-1 text-gray-800">{task}</span>
              )}



              <div className="flex gap-2">
                {editingIndex === index ? (<button onClick={handleSave} className="px-3 py-1 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
                  >
                    Save
                  </button>


                ) : (
                  <button onClick={() => handleEdit(index)} className="px-3 py-1 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition">
                    Edit
                  </button>
                )}





                <button onClick={() => handleDelete(index)} className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition">

                  Delete
                </button>


              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
