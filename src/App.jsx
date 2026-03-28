import Tasklist from "./components/Tasklist";
import TaskForm from "./components/TaskForm";

function App() {
  

/*   useEffect(() => {
    setTasks(data);
  }, []); */

  //recogemos el array tasks y le añadimos 
  // los nuevos datos del parámetro taskTitle
  //a través de actualizar sus datos con setTask del useState
/*   function createTask(task) {
     setTasks([...tasks, {
      title: task.title,
      id: tasks.length,
      description: task.description
     }]) 
  } */

/*   function deleteTask(taskId) {
    /* console.log(tasks)
    console.log(taskId) */
    
    //con filter le decimos q recorra tasks y
    // q por cada task.id q coincida con 
    // el taskId, lo quite y
    //deje el resto
  //  setTasks(tasks.filter(task => task.id !== taskId))
  //} */

  return (
    <section className="bg-zinc-900 h-screen">
      <div className="container mx-auto p-10">
        <TaskForm />
        <Tasklist />
      </div>
      
    </section>
  );
}

export default App;
