import logo from './logo.svg';
import './App.css';
import { TextForm } from './components/TextForm'
import { Navbar } from './components/Navbar';

function App() {
  return (
    <>
     <Navbar title ="TextUtils" about ="About us"/>
        <div className="container my-3">

      <TextForm heading = "Enter the text to analyze"/>
        </div>
      
    </>
  );
}

export default App;
