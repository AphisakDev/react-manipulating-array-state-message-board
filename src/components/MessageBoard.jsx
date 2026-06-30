import MessageCard from "./MessageCard";
import { useState } from "react";

function MessageBoard() {
  const [messageText, setMessageText] = useState("");
  const [messages, setMessages] = useState([]);
  
  function handleSubmit(event) {
    event.preventDefault();
    if (messageText.trim() === "") {
      return;
    }
    setMessages([...messages, messageText]);
    setMessageText("");
  }
  function handleDelete(index) {
    const newMessages = messages.filter ((item, MessageIndex) =>
    MessageIndex !== index);
    setMessages(newMessages);
  }
  return (
    <form className="app-wrapper" onSubmit={handleSubmit}>
      <h1 class="app-title">Message board</h1>
      <div class="message-input-container">
        <label>
          <input
            id="message-text"
            name="message-text"
            type="text"
            placeholder="Enter message here"
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
          />
        </label>
        <button type="button" className="submit-message-button" onClick={handleSubmit}>Submit</button>
      </div>
       {messages.map((message, index) => (
        <MessageCard key={index} message={message} 
        onDelete={() => handleDelete(index)}
        />

       ))}
   </form>
  );
}

export default MessageBoard;
