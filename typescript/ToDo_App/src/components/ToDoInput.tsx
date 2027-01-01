import React, { useState } from "react";
import deleteIcon from "../assets/delete.svg";

type Items = {
    task:string,
    id:string
}

const ToDoInput = () => {
    const [items,setItems] = useState<Items[]>([{}]);
    const [value,setValue] = useState<string>("");

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        setItems((prev) => [...prev,{task:value, id:Date.now().toString()}]);
        setValue("");
    }
    
    const handleDelete = (id: string) => {
        setItems((oldVal) => oldVal.filter((value) => value.id !== id));
    }

  return (
    <div className="flex flex-col justify-center items-center ">

        <form className="flex justify-center items-center gap-3 mt-6" onSubmit={handleSubmit}>
        <input 
        className="w-100 p-3 border rounded-2xl bg-amber-50 text-black" 
        type="text" 
        placeholder="Enter your tasks" 
        value={value}
        onChange={(e) => {setValue(e.target.value)}} />
        <button className="w-24 bg-amber-50 p-2 rounded-xl hover:cursor-pointer" type="submit">Add</button>
        </form>

        <div className="bg-amber-200  w-2xl rounded-xl mt-10  p-4 min-h-52 max-h-80 overflow-y-auto">
            {items.map((data) => (
                <div key={data.id} className="flex flex-row items-center gap-2 border justify-between rounded-3xl p-4 h-14 mt-2">
                <p className="text-black break-all" >{data.task}</p>
                <button onClick={() => handleDelete(data.id)}>
                    <img className="w-6 h-6 hover:cursor-pointer" src={deleteIcon} alt="image could not able to fetch" />
                </button>
            </div>
            ))}
            
        </div>
    </div>
  );
};

export default ToDoInput;