import { createContext, useState, useEffect } from "react";
import { tasks as data } from "../data/tasks";
//la función createContext nos va a
//retornar un objeto
//q vamos a denominar con el nombre
//como si fuera una constante
//y éste sería el nombre del contexto
// que estará dentro del Provider q
// va a englobar todo
export const TaskContext = createContext();

//Vamos a crear un componente q
//sirva de contexto y contenga
// a App y que todos los demás
//componentes le consulten a él
//será el Proveedor
//y vamos a usarlo para renderizar todo
export function TaskContextProvider(props) {
  //hemos pasado el estado de las tareas
  //y las funciones para crearlas y
  //eliminarlas, de App a taskContext
  const [tasks, setTasks] = useState([]);

  function createTask(task) {
    setTasks([
      ...tasks,
      {
        title: task.title,
        id: tasks.length,
        description: task.description,
      },
    ]);
  }

  function deleteTask(taskId) {
    /* console.log(tasks)
    console.log(taskId) */

    //con filter le decimos q recorra tasks y
    // q por cada task.id q coincida con
    // el taskId, lo quite y
    //deje el resto
    setTasks(tasks.filter((task) => task.id !== taskId));
  }

  useEffect(() => {
      setTasks(data);
  }, []);


  //devolvemos del context un objeto pq
  //vamos a estar pasando varias cosas
  return (
    <TaskContext.Provider
      value={{
        tasks, // esto es un array
        deleteTask, //una función
        createTask, //y una función
      }}
    >
      {props.children}
    </TaskContext.Provider>
  );
}
