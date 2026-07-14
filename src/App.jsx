import { useState } from 'react'

import './App.css'
import AddLog from './components/AddLog'
import ViewLogs from './components/ViewLogs'
import { BrowserRouter,Route,Routes } from 'react-router-dom'

function App() {
 

  return (
    <>
       <BrowserRouter>
        <Routes>
          <Route path='/' element={<AddLog/>}/>
         
          <Route path='/view' element={<ViewLogs/>}/>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
