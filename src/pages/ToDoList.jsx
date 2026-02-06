import {useState} from 'react';

export default function ToDoList(){

    const [tasks, setTasks] = useState(["Walk","GYM"]);

    const [newTask, setNewTask] = useState("");

    function handleInputchange(event){
        setNewTask(event.target.value);
    }

    function addTask()
    {
        if(newTask !== ""){
        setTasks(t => [...t,newTask]);
        }
        setNewTask("");
    }

    function deleteTask(index){
        const d = tasks.filter((_,i) => i!==index);
        setTasks(d);
    }

    function moveUp(index){
        if (index === 0) return; // can't move first item up
            const updatedTasks = [...tasks];
            [updatedTasks[index - 1], updatedTasks[index]] = [updatedTasks[index], updatedTasks[index - 1]];
            setTasks(updatedTasks);

        
    }

    function moveDown(index) {
        if (index === tasks.length - 1) return; // can't move last item down
        const updatedTasks = [...tasks];
        [updatedTasks[index + 1], updatedTasks[index]] = [updatedTasks[index], updatedTasks[index + 1]];
        setTasks(updatedTasks);a
}


    return(

        <div className="flex flex-col items-center justify-center min-h-screen bg-black">
            <div className="max-w-sm mx-auto p-6 w-100 bg-green-500 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300">    
            <h1 className="font-extrabold text-yellow-200">To Do List</h1>
            <input id="myInput" className="border-2 m-2" placeholder="Enter a task..." type="text" value={newTask} onChange={handleInputchange}></input>
            <button onClick={addTask} className="bg-white text-black m-1 w-10 h-7">Add</button>
            <ol>
                {tasks.map(
                    (task,index) => <li className="bg-teal-300 p flex justify-center text-2xl text-amber-900 font-extrabold m-3 rounded-4xl" key={index}>{task}
                    <span className="m-1 bg-black text-white rounded-full p-2 ml-10">
                        <button onClick={() => deleteTask(index)}>Delete</button>
                    </span>
                    <span className="m-1 bg-black text-white rounded-full p-2">
                        <button onClick={() => moveUp(index)}>☝️</button>
                    </span>
                    <span className="m-1 bg-black text-white rounded-full p-2">                        
                        <button onClick={() => moveDown(index)}>👇</button>
                    </span>
                    </li>
                    )}
                    
            </ol>

            

            
            </div>
            
            
        </div>
    )
}