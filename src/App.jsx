import React, { useEffect, useState } from 'react';
import { getDatabase, ref, set, push, onValue, remove } from "firebase/database";

const App = () => {
  let [task, setTask] = useState("");
  let [tasklist, setTasklist] = useState([]);
  const db = getDatabase();

  const handleChange = (e) => {
    setTask(e.target.value);    
  }
  const handleSubmit = () => {
    set(push(ref(db, 'todolist/')), {
      item: task,
    }).then(() => {
      setTask('');
    }).catch((err) => {
      console.log(err);
    })
  }
  useEffect(() => {
    const starCountRef = ref(db, 'todolist/');
    onValue(starCountRef, (snapshot) => {
      let array = [];
      snapshot.forEach((item) => {
      array.push({...item.val(),id:item.key});
      })
      setTasklist(array);
    });
  }, [])
  const handleTaskDelete=(id)=>{
    remove(ref(db, 'todolist/'+id))
  }

  return (
    <>
      {/* component */}
      <div className="h-100 w-full flex items-center justify-center bg-teal-lightest font-sans">
        <div className="bg-gray-100 rounded shadow p-6 m-4 w-full lg:w-3/4 lg:max-w-lg">
          <div className="mb-4">
            <h1 className="text-grey-darkest">Todo List</h1>
            <div className="flex mt-4">
              <input onChange={handleChange} value={task}
                className="shadow appearance-none border rounded w-full py-2 px-3 mr-4 text-grey-darker"
                placeholder="Add Todo"
              />
              <button onClick={handleSubmit} className="flex-no-shrink p-2 border-2 rounded text-teal border-teal hover:text-white hover:bg-green-500">
                Add
              </button>
            </div>
          </div>
          {/* end add button*/}
          {/* start list item component */}
          <div>
            {tasklist.map((L_item) => (
              <div className="flex mb-4 items-center bg-gray-300">
                <p className="w-full text-black-darkest pl-2">
                  {L_item.item}
                </p>
                {/* <button className="flex-no-shrink p-2 ml-4 mr-2 border-2 rounded hover:text-white hover:bg-green-500">
                  Done
                </button> */}
                <button onClick={()=>handleTaskDelete(L_item.id)} className="flex-no-shrink p-2 ml-2 border-2 rounded text-red border-red hover:text-white hover:bg-red-500">
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>
        {/*end component */}
      </div>
    </>

  )
}

export default App
