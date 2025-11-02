import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Task1 from './Task1'
import Task2 from './Task2'
import Task3 from './Task3'
import Task4 from './Task4'
import NavBar from './NavBar'

const AppRouting = () => {
  return (
    <>
    <NavBar/>
        <Routes>
            <Route path='/task1' element={<Task1/>}/>
            <Route path='/task2' element={<Task2/>}/>
            <Route path='/task3' element={<Task3/>}/>
            <Route path='/task4' element={<Task4/>}/>
        </Routes>
    </>
  )
}

export default AppRouting
