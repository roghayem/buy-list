import { useEffect,useState } from "react";
function BuyList(){
    const [item, setItem] = useState("");
    const [list,setList] = useState(()=>{
         const saveList = localStorage.getItem("my list")
        return saveList ? JSON.parse(saveList) : []
    })

   function addList() {
    const items = item.trim();

    if (items === "") return;

    setList([...list, {
    name: items,
    completed: false
}]);
    setItem("");
}

function deleteItem(index){
    const newItem = list.filter((item,i)=>{
        return i!== index
    })
    setList(newItem)
}
    function toggleItem(index) {
    const newList = [...list];
    newList[index].completed = !newList[index].completed;
    setList(newList);
}
const [filter, setFilter] = useState("All");
const filteredList = list.filter(item => {
    if (filter === "All") {
        return true;
    }

    if (filter === "Active") {
        return item.completed === false;
    }

    if (filter === "Completed") {
        return item.completed === true;
    }
});

useEffect(()=>{
    localStorage.setItem("my list" , JSON.stringify(list))
},[list])
return(
        <>
        <header className="header">
            <div className="logo">
               <i className="fa-solid fa-cart-shopping"></i>Buy List
            </div>
            <h2 className="logo-name">My Shopping List</h2>
        </header>
        <div className="container">
            <div className="title">
            <h2 className="title-name">Let's go shopping!</h2>
            <p className="subtitle">keep your shopping simple and organized.</p>
        </div>
        <div className="add-item">
            <input type="text" placeholder="What do you need?" 
            value={item}
            onChange={(e)=>setItem(e.target.value)}/>
            <i className="fa-solid fa-plus" onClick={addList}></i>
        </div>
        <div className="buttons">
            <button
    className={filter === "All" ? "all active" : "all"}
    onClick={() => setFilter("All")}> All</button>
            <button className={filter === "Active" ? "Active active" : "Active"} onClick={() => setFilter("Active")}>Active</button>
            <button className={filter === "Completed" ? "completed active" : "Active"} onClick={() => setFilter("Completed")}>Completed</button>
        </div>
        <ul className="lists">
            {filteredList.map((item,index)=>(
                <li key={index}>
                    <input type="checkbox" className="item-checkbox" 
                    checked={item.completed}
                    onChange={() => toggleItem(index)}/>
                   <span className={item.completed ? "item-name completed-item" : "item-name"}>
                    {item.name}
                    </span>
                <button className="delete-btn" onClick={()=>deleteItem(index)}><i className="fa-solid fa-trash"></i></button>
                </li>
            ))}
        </ul>
        </div>
        
        </>
    );
}
export default BuyList