import { useState, useContext } from "react";
//y ahora sólo importamos el
//nombre del contexto:
import {TaskContext} from '../context/taskContext'


export function TaskForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  //de todo el objeto TaskContext, sólo
  //queremos la función createTask y
  //la traemos así:
  const {createTask} = useContext(TaskContext)

  const handleSubmit = (e) => {
    e.preventDefault(); //para mantener el parámetro e y prevenir el default

    //cogemos la función createTask
    //q se envía como props desde App.jsx
    //y le añadimos lo q pongamos en el input
    //a través del onSubmit q maneja el handle
    createTask({
      title,
      description,
    });
    setTitle("");
    setDescription("");
  };

  return (
    <div className="max-w-md mx-auto">
      <form onSubmit={handleSubmit} 
      className="bg-slate-800 p-10 mb-4 ">
      <h1 className="text-white text-2xl font-bold mb-3">Crea tu tarea</h1>
      <input
        className="bg-slate-300 p-3 w-full mb-2"
        placeholder="Escribe tu tarea"
        onChange={(e) => setTitle(e.target.value)}
        value={title}
        autoFocus
      />
      <textarea
        className="bg-slate-300 p-3 w-full mb-2"
        placeholder="Escribe la descripción de la tarea"
        onChange={(e) => setDescription(e.target.value)}
        value={description}
      ></textarea>
      <button
      className="bg-indigo-500 px-3 py-1 text-white hover:bg-indigo-200"
      >Guardar</button>
    </form>
    </div>
  );
}

export default TaskForm;
