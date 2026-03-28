import TaskCard from './TaskCard'
import {useContext} from 'react'
//sólo importamos el nombre del contexto:
import {TaskContext} from '../context/taskContext'

function Tasklist() {

  //sólo importamos de TaskContext
  //el array de las tareas:
  const {tasks} = useContext(TaskContext)

  if (tasks.length === 0) {
    return <h1 className='text-white text-4xl font-bold text-center'>No hay tareas aún</h1>;
  }

  return (
    <div className='grid grid-cols-4 gap-2'>
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}
    </div>
  );
}

export default Tasklist;
