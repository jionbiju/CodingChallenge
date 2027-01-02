import deleteIcon from "../assets/delete.svg";

type Items = {
    task:string,
    id:string
}

type TaskListProps = {
    items:Items[],
    handleDelete:(id:string) => void
}

const TaskList = ({items,handleDelete} : TaskListProps) => {
  return (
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
  )
}

export default TaskList
