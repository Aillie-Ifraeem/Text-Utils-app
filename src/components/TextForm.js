import React, {useState} from 'react'

export function TextForm(props){
    const handleUpClick =()=>{
        console.log("uppercase");
        let newText = text.toLocaleUpperCase();
        setText(newText);
        props.showAlert("Converted to UpperCase", "success");
        
    }
    const handleLowClick =()=>{
        console.log("lowercase");
        let newText = text.toLocaleLowerCase();
        setText(newText);
        props.showAlert("Converted to LowerCase", "success");
        
    }
    
    const handleOnChange = (event)=>{
        console.log(event.target.value);
        setText(event.target.value)
    }
    
    const handleCopy= () =>{
        var text = document.getElementById("exampleFormControlTextarea1")
        text.select();
        navigator.clipboard.writeText(text.value)
        props.showAlert("Text Copied", "success");
    }

    const [text, setText] = useState("")

    return(
        <>
        <div className="container">

    <h1>{props.heading}</h1>
<div className="mb-3">
    <textarea className="form-control" style={{color: `${props.textAreaColor === "#121416" ? "white" : "#121416"} `,backgroundColor: `${props.textAreaColor}`}} onChange = {handleOnChange}value={text} id="exampleFormControlTextarea1" rows="8"></textarea>
    <button className="btn btn-primary" onClick={handleUpClick}>convert to Uppercase</button>
    <button className="btn btn-primary mx-2 my-2" onClick={handleLowClick}>convert to Lowercase</button>
    <button className="btn btn-primary mx-2 my-2" onClick={handleCopy}>Copy Text</button>
</div>
        </div>

        <div className="container">
            <h1>Your Text summary</h1>
            <p>{text.length === 0 ? "0" : text.split(' ').length} Words and {text.length} characters</p>
            <p> You can read this in {text && 0.008 * text.split(' ').length} minutes on an avrage</p>
            <h2>Preview</h2>
            <p>{text}</p>
        </div>
        </>



    );
}