import React, {useState} from 'react'

export function TextForm(props){
    const handleUpClick =()=>{
        console.log("uppercase");
        let newText = text.toLocaleUpperCase();
        setText(newText);
        
    }
    const handleLowClick =()=>{
        console.log("lowercase");
        let newText = text.toLocaleLowerCase();
        setText(newText);
        
    }

    const handleOnChange = (event)=>{
        console.log(event.target.value);
        setText(event.target.value)
    }
    const [text, setText] = useState("Enter text here!")
    return(
        <>
        <div className="container">

    <h1>{props.heading}</h1>
<div className="mb-3">
    <textarea className="form-control" onChange = {handleOnChange}value={text} id="exampleFormControlTextarea1" rows="8"></textarea>
    <button className="btn btn-primary" onClick={handleUpClick}>convert to Uppercase</button>
    <button className="btn btn-primary mx-2 my-2" onClick={handleLowClick}>convert to Lowercase</button>
</div>
        </div>

        <div className="container">
            <h1>Your Text summary</h1>
            <p>{text.split(' ').length} Words and {text.length} characters</p>
            <p> You can read this in {0.008 * text.split(' ').length} minutes on an avrage</p>
            <h2>Preview</h2>
            <p>{text}</p>
        </div>
        </>



    );
}