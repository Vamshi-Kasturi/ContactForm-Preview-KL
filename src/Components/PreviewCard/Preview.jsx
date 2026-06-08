import React from 'react'
import './Preview.css'

function Preview(props) {
  return (
    <div className="preview">
        <h1 className="title">Preview</h1>
        <div className="preview-bg">
          <p className="name">
            <i className="fa-solid fa-user"></i> {props.name || "Your name"}
          </p>
          <p className="email">
            <i className="fa-solid fa-at"></i> {props.email || "your@email.com"}
          </p>
          <p className="message">
            <i className="fa-solid fa-message"></i>
            {props.message || "Your message will appear here"}
          </p>
        </div>
      </div>
  )
}

export default Preview
