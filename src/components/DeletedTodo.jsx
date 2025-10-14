import axios from "axios";
import React, { useEffect, useState } from "react";
import "./DeletedTodo.css"
import { toast } from "react-toastify";

const DeletedTodo = () => {
const BaseUrl = import.meta.env.VITE_BaseUrl
const [trashAll, setTrashAll] = useState(null)
const [loading, setloading] = useState(false)
const token = JSON.parse(
    localStorage.getItem(import.meta.env.VITE_USERTOKEN)
  );
  const getdelete = async ()=>{
    setloading(true)
   try {
    const res = await axios.get(`${BaseUrl}/all-trash-content`,
      {
        headers:{
          "Content-Type" : "application/json",
            authorization: `Bearer ${token}`,
        }
      }
    ) 
    console.log('working', res.data.data)
    setTrashAll(res.data.data)
   
   } catch (error) {
    console.log('error occured', error)
    toast.error("error occurred")
   }
  } 
  

  useEffect (()=>{
     getdelete()
  },[])

  const deleteTodo = async(todoID)=>{
    setloading(true)
     try{
       const res = await axios.delete(`${BaseUrl}/delete-content/${todoID}`,
         {
           headers : {
             "Content-Type" : "application/json",
             authorization: `Bearer ${token}`,
           }
         }
       )
      
       console.log('success', res?.data?.message)
        toast.success(res?.data?.message);
         setloading(false)
     }

     catch(err){
       console.log("error occured",err)
       toast.error("something went wrong")
     }
   }
  return( 
        
        <div className="Todo-container">
          <h1>Deleted todos</h1>
          <div className="todosCategory">
             {trashAll?.map((item) => (
              <div className="todo" key={item._id}>
              <h3>Title {item.title}</h3>
              <p>{item.content}</p>
               <button className="btn" onClick={()=>deleteTodo(item._id)}> {loading ? <span>Permanently Delete</span>: <span>loading....</span>}</button>
              </div>
           
          ))}
           </div>
        </div>
        
)};

export default DeletedTodo;
