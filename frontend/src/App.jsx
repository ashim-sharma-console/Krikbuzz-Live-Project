import React from 'react'
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Dashboard from './pages/Dashboard';


const router=createBrowserRouter([
  {
    path:"/",
    element:<>
    <Dashboard/>

    </>
  }
])

function App() {
  return (
     <>
      <RouterProvider router={router} />
      <ToastContainer position="top-right" autoClose={2000} />
    </>
  )
}

export default App