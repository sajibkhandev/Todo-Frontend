import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { ToastContainer, toast } from 'react-toastify';

const App = () => {
  let [input, setInput] = useState('')
  let [arr, setArr] = useState([])
  let [id, setId] = useState("")
  let [condition,setConditon]=useState(false)


  let handleTodo = async () => {
    let data = await axios.post('http://localhost:3000/createtodo', {
      name: input

    })
    
    if(data.data.error=="please enter a name"){
      toast.error("Please enter a name")
    }else if(data.data.success=="Data Created"){
      setInput("")
      toast.success("Data Created")
    }
    
  }







  useEffect(() => {
    async function myData() {
      let data = await axios.get('http://localhost:3000/findtodo')
      setArr(data.data);


    }

    myData()



  }, [arr])


  let handleDelete= async (id)=>{
    // console.log(id);

    let data=await axios.post("http://localhost:3000/deletetodo",{
      id

    })
    if(data.data.success=="Data Deleted"){
      toast.success("Data Deleted")
    }
    
    
    
  }
  let handleEdit= async (item)=>{

    // console.log(item);
    setInput(item.name)
    setId(item._id)
    setConditon(true)
    
    
    
    
  }

  let handleUpdte=async()=>{
    let data=await axios.post("http://localhost:3000/edittodo",{
      id:id,
      newname:input

    })
    if(data.data.success=="Data updated"){
      setConditon(false)
      toast.success("Data updated")
      setInput("")
    }
    
  }


  return (
    <div>
      <input value={input} onChange={(e) => setInput(e.target.value)} type="text" placeholder='Name' />
     
     {
      condition 
      ?
      <button onClick={handleUpdte}>Edit Todo</button>
       :
      <button onClick={handleTodo}>Add Todo</button>
     }
     
      {
        arr.map(item => (
          <li>{item.name} <button onClick={()=>handleEdit(item)}>edit</button> <button onClick={()=>handleDelete(item._id)}>delete</button> </li>
        ))
      }




      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"

      />
    </div>
  )
}

export default App