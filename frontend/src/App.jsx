import { useState } from 'react'
import Login from '../pages/Login'
import Signup from '../pages/Signup';
import HomePage from '../pages/HomePage';
import BoardPage from '../pages/BoardPage';
import {Routes , Route} from "react-router-dom";
import './App.css'

function App() {


  return (
    <>
      <Routes>
        <Route path='/' element={<Login/>} />
        <Route path='/signup' element={<Signup />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/board/:boardId" element={<BoardPage />}/>
      </Routes>
    </>
  )
}

export default App
