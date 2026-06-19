import React from 'react'
import { Link } from 'react-router-dom'


const Navbar = () => {
  return (
    <div>
        <nav class="bg-blue-600 text-white p-2 flex items-center">
            <h5 class="text-xl flex-grow">STUDENT APP</h5>


            <Link to="/Add">
                <button class="bg-white text-blue-600
                px-2 py-1 rounded">Add</button>
            </Link> &nbsp;&nbsp;
       
            <Link to="/">
                <button class="bg-white text-blue-600
                px-2 py-1 rounded">view</button>
            </Link>&nbsp;&nbsp;
        </nav>
    </div>
  )
}


export default Navbar

