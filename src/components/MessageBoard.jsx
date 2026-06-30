import React, { useState } from "react";

function MessageBoard() {
  const [inputValue, setInputValue] = useState("");
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello all ! This is first message." },
  ]);

  const handleInputChange = (event) => {
    setInputValue(event.target.value);
  };

  const handleSendMessage = () => {
    if (inputValue.trim() !== "") {
      const newMessage = {
        id: Date.now() + Math.random(),
        text: inputValue,
      };
      setMessages([...messages, newMessage]);
      setInputValue("");
    }
  };

  const handleDeleteMessage = (id) => {
    setMessages(messages.filter((message) => message.id !== id));
  };

  return (
    <div className="app-wrapper">
      <h1 class="app-title">Message board</h1>
      <div class="message-input-container">
        <label>
          <input
            id="message-text"
            name="message-text"
            type="text"
            placeholder="Enter message here"
            value={inputValue}
            onChange={handleInputChange}
          />
        </label>
        <button className="submit-message-button" onClick={handleSendMessage}>Submit</button>
      </div>
      <div class="board">
        {messages.map((message) => (
          <div key={message.id} className="message">
            <h1>{message.text}</h1>
            <button className="delete-button" onClick={() => handleDeleteMessage(message.id)}>x</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MessageBoard;

