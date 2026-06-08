import React, { useState } from "react";
import "./ContactForm.css";
import Preview from "../PreviewCard/Preview";

function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleName = (e) => {
    console.log(e.target.value);
    setName(e.target.value);
  };

  const handleEmail = (e) => {
    console.log(e.target.value);
    setEmail(e.target.value);
  };

  const handleMessage = (e) => {
    console.log(e.target.value);
    setMessage(e.target.value);
  };

  return (
    <div className="main-div">
      <div className="form">
        <h1 className="title">Contact Form</h1>
        <form action="">
          <div>
            <label htmlFor="name">Name:</label>
            <input
              onChange={handleName}
              type="text"
              value={name}
              placeholder="Enter your name"
              required = "true"
            />
          </div>
          <div>
            <label htmlFor="name">Email:</label>
            <input
              type="email"
              onChange={handleEmail}
              value={email}
              placeholder="Enter your email"
              required = "true"
            />
          </div>
          <div className="message-div">
            <label htmlFor="Message">Message:</label>
            <textarea
              name="Message"
              id="Message"
              onChange={handleMessage}
              value={message}
              rows={5}
              cols={40}
              placeholder="Enter your message"
              required = "true"
            ></textarea>
          </div>
          <div className="button">
            <button type="submit">Submit</button>
          </div>
          
        </form>
      </div>

      <Preview name={name} email={email} message={message} />

    </div>
  );
}

export default ContactForm;
