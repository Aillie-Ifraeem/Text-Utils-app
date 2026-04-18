import React, { useState } from "react";

export function TextForm(props) {
  const [text, setText] = useState("");

  // Uppercase
  const handleUpClick = () => {
    let newText = text.toUpperCase();
    setText(newText);
    props.showAlert("Converted to UpperCase", "success");
  };

  // Lowercase
  const handleLowClick = () => {
    let newText = text.toLowerCase();
    setText(newText);
    props.showAlert("Converted to LowerCase", "success");
  };

  // Clear text
  const handleClear = () => {
    setText("");
    props.showAlert("Text Cleared", "success");
  };

  // Remove extra spaces
  const handleRemoveSpaces = () => {
    let newText = text.split(/\s+/).join(" ").trim();
    setText(newText);
    props.showAlert("Extra spaces removed", "success");
  };

  // Reverse text
  const handleReverse = () => {
    let newText = text.split("").reverse().join("");
    setText(newText);
    props.showAlert("Text Reversed", "success");
  };

  // Copy text
  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    props.showAlert("Text Copied", "success");
  };

  // Download text file
  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob([text], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = "myText.txt";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);

    props.showAlert("File Downloaded", "success");
  };

  // Handle input change
  const handleOnChange = (event) => {
    setText(event.target.value);
  };

  // Word count (fixed)
  const wordCount = text.trim().length === 0 
    ? 0 
    : text.trim().split(/\s+/).length;

  return (
    <>
      <div className="container">
        <h1>{props.heading}</h1>

        <div className="mb-3">
          <textarea
            className="form-control"
            style={{
              color: props.textAreaColor === "#121416" ? "white" : "#121416",
              backgroundColor: props.textAreaColor,
            }}
            onChange={handleOnChange}
            value={text}
            id="exampleFormControlTextarea1"
            rows="8"
          ></textarea>

          <button className="btn btn-primary my-2" onClick={handleUpClick}>
            Uppercase
          </button>

          <button className="btn btn-primary mx-2 my-2" onClick={handleLowClick}>
            Lowercase
          </button>

          <button className="btn btn-primary mx-2 my-2" onClick={handleCopy}>
            Copy Text
          </button>

          <button className="btn btn-danger mx-2 my-2" onClick={handleClear}>
            Clear Text
          </button>

          <button className="btn btn-primary mx-2 my-2" onClick={handleRemoveSpaces}>
            Remove Spaces
          </button>

          <button className="btn btn-primary mx-2 my-2" onClick={handleReverse}>
            Reverse Text
          </button>

          <button className="btn btn-success mx-2 my-2" onClick={handleDownload}>
            Download Text
          </button>
        </div>
      </div>

      {/* Summary */}
      <div className="container">
        <h1>Your Text Summary</h1>
        <p>
          {wordCount} words and {text.length} characters
        </p>
        <p>
          Estimated reading time: {0.008 * wordCount} minutes
        </p>

        <h2>Preview</h2>
        <p>{text.length > 0 ? text : "Nothing to preview"}</p>
      </div>
    </>
  );
}