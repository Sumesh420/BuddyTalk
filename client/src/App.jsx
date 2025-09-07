import React,{lazy} from 'react'
import {createBrowserRouter, createRoutesFromElements, Route, RouterProvider} from "react-router-dom"
import ProtectedRoute from './components/auth/ProtectedRoute'
import NotFound from './pages/NotFound'
const Home=lazy(()=>import("./pages/Home"))
const Login=lazy(()=>import("./pages/Login"))
const Chat=lazy(()=>import("./pages/Chat"))
const Groups=lazy(()=>import("./pages/Groups"))
export default function App() {
  let user=true
  const router=createBrowserRouter(
    createRoutesFromElements(
      <Route>
        <Route element={<ProtectedRoute user={user}/>}>
           <Route path="/" element={<Home/>}/>
           <Route path="/chat/:chatId" element={<Chat/>}/>
           <Route path="/groups" element={<Groups/>}/>
        </Route>
       
        <Route path="/login" element={
          <ProtectedRoute user={!user} redirect="/"><Login/></ProtectedRoute>}
          />
          <Route path="*"  element={<NotFound/>}/>
        </Route>
      
    )
  )
  return (
    <RouterProvider router={router}/>
  )
}
