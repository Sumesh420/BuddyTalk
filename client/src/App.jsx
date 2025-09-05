import React from 'react'
import {createBrowserRouter, createRoutesFromElements, Route, RouterProvider} from "react-router-dom"
export default function App() {
  const router=createBrowserRouter(
    createRoutesFromElements(
      <Route>
        <Route path="/" element={<h1>I am homePage</h1>}/>
        <Route path="/about" element={<h2>I am about to go</h2>}/>
      </Route>
    )
  )
  return (
    <RouterProvider router={router}/>
  )
}
