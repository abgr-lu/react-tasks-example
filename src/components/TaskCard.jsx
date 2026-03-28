//para poder usar el valor q creo en taskContext
//puedo llamarlo desde cualquier página
//con useContext:
import {useContext} from 'react'
import {TaskContext} from '../context/taskContext'


function TaskCard({ task }) {
  /* function mostrarAlerta() {
    alert('Eliminando tarea...')
  } */
  
  //llamamos al contexto por su nombre
  //el q le dimos al nombre de la constante
  //q iba a ser el nombre del contexto
  //y q importamos al princpio.
  //E importamos la función deleteTask:
  const {deleteTask} = useContext(TaskContext)
  

  return (
  //  <TaskContext>
      <div className='bg-gray-800 text-white p-2 rounded-md'>
        <h1 className='text-xl font-bold capitalize'>{task.title}</h1>
        <p className='text-gray-500 text-sm'>{task.description}</p>
        <button className='bg-red-500 px-2 py-1 rounded-md mt-4 hover:bg-red-400' onClick={() => deleteTask(task.id)}>Eliminar tarea</button>
      </div>
  //  </TaskContext>
  );
}

export default TaskCard;
