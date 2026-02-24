import logo from './logo.svg';
import './App.css';
import { TextForm } from './components/TextForm'
import { Navbar } from './components/Navbar';
import {About} from './components/About'
function App() {
  return (
    <>
     <Navbar title ="TextUtils" about ="About us"/>
        <div className="container my-3">

      <TextForm heading = "Enter the text to analyze"/>

      {/* <About/> */}
        </div>  
      
    </>
  );
}

export default App;
