
import './App.css';
import { TextForm } from './components/TextForm'
import {About} from './components/About'
import { Navbar } from './components/Navbar';
import React, { useState } from 'react'
import { Alert } from './components/Alert';
import {
  Routes,
  Route,
  Link
} from "react-router-dom";


function App() {
  const [Mode, setMode] = useState("light")
  const [textAreaColor, setTextAreaColor]= useState("white")
  const [alert, setAlert] = useState(null);

  const showAlert= (message, type)=>{

    setAlert({
      msg: message,
      type: type
    })

    setTimeout(() => {
      setAlert(null);
    }, 3000);

  }
  
  const toggleMode = ()=>{
    if(Mode === "light"){
      setMode("dark")
      document.body.style.backgroundColor = "#121416";
      document.body.style.color = "white";
      setTextAreaColor("#121416")
      showAlert("Dark mode has been enbled","success");
    }else{
      setMode("light")
      document.body.style.backgroundColor = "white";
      document.body.style.color = "#121416";
      setTextAreaColor("white")
      showAlert("Dark mode has been disabled","success");
    }
  }

  
  return (
    <>
      <Navbar title ="TextUtils" about ="About us" mode={Mode} toggleMode={toggleMode}/>
        <div className="container my-3">

      <Alert alert={alert}/>

      <Routes>
      <Route path='/' element ={ <TextForm showAlert={showAlert} heading = "Enter the text to analyze" textAreaColor={textAreaColor}/>} />
      <Route path='/about' element={<About />} />
      
      </Routes>
        </div>  
      
    </>
  );
}

export default App;
