import React from 'react'
import {BrowserRouter,Routes,Route} from "react-router-dom";
import Navbar from './components/Navbar';
import Home from './components/Home';
import Feedback from './components/Feedback';
import About from './components/About';
import ThemeProvider from './context/ThemeContext';
import Login from './components/Login';

const App = () => {
  return (
    <ThemeProvider>
      <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/feedback' element={<Feedback/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/login' element={<Login/>}/>
      </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App