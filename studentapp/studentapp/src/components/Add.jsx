import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'


const Add = () => {
    var navigate=useNavigate()
    var location=useLocation()
    console.log(location.state)
    const[student,setstudent]=useState({name:"",age:"",dept:"",mark:""})


    const inputHandler=(e)=>{
         setstudent({...student,[e.target.name]: e.target.value})
        console.log(student)
    }


    const addstudent =()=>{
        if(location.state !==null){
            //update
            axios.put("http://localhost:3000/edit/"+location.state._id,student)
        .then((res)=>{
            alert(res.data)
            navigate("/")
        })
           
        }
        else{
            //add
       
        axios.post("http://localhost:3000/add",student)
        .then((res)=>{
            alert(res.data)
            navigate("/")
        })
        }
    }


    useEffect(()=>{
        if(location.state !== null){
                setstudent({
                    ...student,
                    name:location.state.name,
                    age:location.state.age,
                    dept:location.state.dept,
                    mark:location.state.mark,


                })
        }
    },[])


  return (
    <div class="flex flex-col items-center p-10 space-y-4">
        <h2>Add student </h2>
       
        <input class='rounded outline p-2'  type="text"
        placeholder='enter Name'
        name='name' value={student.name} onChange={inputHandler} />
       
        <input class='rounded outline p-2'  type="number"
        placeholder='enter Age'
        name='age'  value={student.age} onChange={inputHandler}/>


        <input class='rounded outline p-2'  type="text"
        placeholder='enter Department'
        name='dept' value={student.dept} onChange={inputHandler}/>


        <input class='rounded outline p-2'  type="number"
        placeholder='enter mark'
        name='mark' value={student.mark} onChange={inputHandler}/>


        <button class="bg-green-500 text-white
        px-2 py-1 rounded" onClick={addstudent}>submit</button>


    </div>
  )
}


export default Add



