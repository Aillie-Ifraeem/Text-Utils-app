import React, {useState} from 'react'

export function TextForm(props){
    const handleUpClick =()=>{
        console.log("uppercase");
        let newText = text.toLocaleUpperCase();
        setText(newText);
        
    }

    const handleOnChange = (event)=>{
        console.log(event.target.value);
        setText(event.target.value)
    }
    const [text, setText] = useState("Enter text here!")
    return(
        
<div className="mb-3">
    <h1>{props.heading}</h1>
    <textarea className="form-control" onChange = {handleOnChange}value={text} id="exampleFormControlTextarea1" rows="8"></textarea>
    <button className="btn btn-primary" onClick={handleUpClick}>convert to Uppercase</button>
</div>

    );
}