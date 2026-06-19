import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'


const View = () => {
    const[student,setstudent]=useState([])
    var navigate=useNavigate()


    axios.get("http://localhost:3000/view")
    .then((res)=>{
        setstudent(res.data)
    })


    const deletefunction=(id)=>{
        axios.delete("http://localhost:3000/remove/"+id)
        .then((res)=>{
        alert(res.data)
    })
    }


    const updatefunction=(val)=>{
        navigate("/add",{state:val})
    }


  return (
        <div  class="flex flex-col items-center p-4">
        <h2>View Students</h2>


        <table class="border border-gray-300 ">
            <tr class="bg-black text-white">
                <th class="border p-2">Name</th>
                <th class="border p-2">Age</th>
                <th class="border p-2">Department</th>
                <th class="border p-2">Mark</th>
                <th></th>
            </tr>
            {student.map((val)=>{
                return(
            <tr>
                <td class="border p-2">{val.name}</td>
                <td class="border p-2">{val.age}</td>
                <td class="border p-2">{val.dept}</td>
                <td class="border p-2">{val.mark}</td>


                <td class="border p-2">
                <button class="bg-red-500 text-white
                px-2 py-1 rounded" onClick={()=>{deletefunction(val._id)}}>
                    delete</button>
                </td>


                <td class="border p-2">
                <button class="bg-yellow-500 text-white
                px-2 py-1 rounded" onClick={()=>{updatefunction(val)}}>
                    update</button>
                </td>
            </tr>
            )
            })}


        </table>
    </div>
  )
}


export default View



