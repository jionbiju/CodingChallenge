import React, { useState } from "react";
import deleteIcon from "../assets/delete.svg";
import TaskList from "./TaskList";

type Items = {
    task:string,
    id:string
}

const ToDoInput = () => {
    const [items,setItems] = useState<Items[]>([]);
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

        <TaskList items={items} 
        handleDelete={handleDelete}/>
    </div>
  );
};

export default ToDoInput;