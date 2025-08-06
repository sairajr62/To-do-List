import { useEffect, useState } from "react";
import { AiFillDelete } from "react-icons/ai";
import { FaEdit } from "react-icons/fa";
import Navbar from "./components/Navbar";
import { v4 as uuidv4 } from "uuid";

function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [showFinished, setShowFinished] = useState(true);
  
  useEffect(() =>{
    let todoString = localStorage.getItem("todos")
    if(todoString){
    let todos = JSON.parse(localStorage.getItem("todos"))
    setTodos(todos)
    }
  },[])

  const savetoLS = (params) => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }
  
  const handledit = (e,id) => {
    let t = todos.filter(i=>i.id === id)
    setTodo(t[0].todo)
    let newtodos = todos.filter((item) => {
      return item.id !== id;
    });
    setTodos(newtodos);
    savetoLS()
  };

  const handledelete = (e, id) => {
    let newtodos = todos.filter((item) => {
      return item.id !== id;
    });
    setTodos(newtodos);
    savetoLS()
  };

  const handlechange = (e) => {
    setTodo(e.target.value);
  };
  
  const togglefinished =(e)=>{
    setShowFinished(!showFinished)
  }

  const handleAdd = () => {
    setTodos([...todos, { id: uuidv4(), todo, iscompleted: false }]);
    setTodo("");
    savetoLS()
  };

  const handlecheckbox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex((item) => {
      return item.id === id;
    });
    let newtodos = [...todos];
    newtodos[index].isCompleted = !newtodos[index].iscompleted;
    setTodos(newtodos);
    savetoLS()
  };

  return (
    <>
      <Navbar />
      <div className="mx-3 md:container md:mx-auto my-5 p-5 rounded-xl bg-violet-100 min-h-[80vh] md:w-[35%]">
        <h1 className="font-bold text-center text-3xl">itask-All your todos at one place</h1>
        <div className="addTodo my-5 flex flex-col gap-4">
          <h2 className="text-2xl font-bold">Add a todo</h2>
          <div className="flex">
          <input
            onChange={handlechange}
            value={todo}
            type="text"
            className="w-full rounded-lg px-5 py-1"
          />
          <button
            onClick={handleAdd} disabled={todo.length<=3}
            className="bg-violet-800 mx-2 cursor-pointer rounded-full disabled:bg-violet-700 hover:bg-violet-950 p-3 py-1 text-white font-bold"
          >
            Save
          </button>
          </div>
        </div>
        <input onChange={togglefinished} type="checkbox" checked={showFinished} />
        <label className="mx-2" htmlFor="show" >Show Finished</label>
        <div className="h-[1px] bg-black opacity-15 w-[90%] mx-auto my-2"></div>
        <h1 className="text-2xl font-bold">Your Todos</h1>
        <div className="todos">
          {todos.length === 0 && <div className="m-5">No todos to display</div>}
          {todos.map((item) => {
            return(showFinished || !item.isCompleted) && (
              <div
                key={item.id}
                className="todo flex md:w-1/2  my-3 justify-between"
              >
                <div className="flex gap-5">
                <input
                  name={item.id}
                  onChange={handlecheckbox}
                  type="checkbox"
                  value={item.isCompleted}
                  id=""
                /> 
                </div>
                <div className={item.isCompleted ? "line-through" : ""}>
                  {item.todo}
                </div>
                <div className="buttons flex w-full">
                  <button
                    onClick={(e) => handledit(e, item.id)}
                    className="bg-violet-800 hover:bg-violet-950 p-3 py-1 text-white font-bold rounded-md mx-1"
                  >
                    <FaEdit />
                  </button>
                  <button
                    onClick={(e) => handledelete(e, item.id)}
                    className="bg-violet-800 hover:bg-violet-950 p-3 py-1 text-white font-bold rounded-md mx-1"
                  >
                    <AiFillDelete />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
export default App;
