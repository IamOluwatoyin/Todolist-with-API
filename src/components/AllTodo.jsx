import React, { useEffect, useState } from "react";
import { AllTodoStyle, PopBoxs, LoadingBoxStyle } from "./AllTodoStyle";
import Modal from "antd/es/modal/Modal";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { TbRuler2 } from "react-icons/tb";

const AllTodo = () => {
  const [showPop, setShowPop] = useState(false);
  const [userData, setUserData] = useState(null);
  const BaseUrl = import.meta.env.VITE_BaseUrl;
  const userId = JSON.parse(localStorage.getItem(import.meta.env.VITE_USERID));
  const todoID = import.meta.env.VITE_TODOID
  const token = JSON.parse(
    localStorage.getItem(import.meta.env.VITE_USERTOKEN)
  );
  const [todoData, setTodoData] = useState({
    title: "",
    content: "",
  });
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  const getUserData = async () => {
    try {
      const res = await axios.get(`${BaseUrl}/user/one/${userId}`);
      setUserData(res?.data?.data);
    } catch (err) {
      console.log(err);
    }
  };
  
 useEffect(() => {
    getUserData();
  }, []);

  const Logout = () => {
    localStorage.removeItem(import.meta.env.VITE_USERTOKEN);
    localStorage.removeItem(import.meta.env.VITE_USERID);
    nav("/");
    window.location.reload();
  };

  const CreateTodo = async () => {
    setLoading(true);
    try {
      const res = await axios.post(`${BaseUrl}/create-content`, todoData, {
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${token}`,
        },
      });
      console.log("res", res);
      toast.success(res?.data?.message);
      setLoading(false);
      setShowPop(false);
      setTodoData({ title: "", content: "" });
    } catch (err) {
      console.log("this is the error", err);
      setLoading(false);
      if (err?.response?.data?.message.includes("sign in")) {
        Logout();
      }
      toast.error("Some error occured");
    }
  };

  console.log(userData);

 
  // const PopBox = () => {
  //   return (
      
  //   );
  // };

  const LoadingBox = () => {
    return <LoadingBoxStyle>Loading...</LoadingBoxStyle>;
  };

  const isVerified = () => {
    userData.isVerified
      ? setShowPop(true)
      : toast.error("please Verify your Email ");
  };

  const deletebyId = async(todoID)=>{
    setLoading(true)
    try{
      const res = await axios.patch(`${BaseUrl}/trash-content/${todoID}`,todoData,
        {
          headers : {
            "Content-Type" : "application/json",
            authorization: `Bearer ${token}`,
          }
        }
      )
     
      console.log('success', res?.data?.message)
       toast.success(res?.data?.message);
       setLoading(false)
    }
    catch(err){
      console.log("error occured",err)
    }
  }

  return (
    <AllTodoStyle>
      <section className="allTodoSection">
        <h2>All Tasks</h2>
        <div className="allTodos">
          {userData?.todo.map((item, index) => item.isDeleted === false && (
              <div className="singleTodo" key={index}>
                <h3>Title: {item.title}</h3>
                <p>{item.content}</p>
                <div>
                  
                  <button onClick={() => deletebyId(item._id, item)}> {loading ? <span>loading...</span> : <span>Delete</span>}</button>
                </div>
              </div>
            ))}
        </div>
      </section>
      <article className="Addtask" onClick={isVerified}>
        +
      </article>

     <Modal
        title="Add Task"
        centered
        open={showPop}
        onOk={CreateTodo}
        onCancel={() => setShowPop(false)}
      >
        <PopBoxs>
          <input
            type="text"
            placeholder="Enter Title"
            value={todoData.title}
            onChange={(e) =>
              setTodoData({ ...todoData, title: e.target.value })
            }
          />
          <textarea
            placeholder="Enter Todo"
            value={todoData.content}
            onChange={(e) =>
              setTodoData({ ...todoData, content: e.target.value })
            }
          />
        </PopBoxs>
      </Modal>
      {loading ? <LoadingBox /> : null}
    </AllTodoStyle>
  );
};

export default AllTodo;
