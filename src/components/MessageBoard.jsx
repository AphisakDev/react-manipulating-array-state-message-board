import { useState } from "react";

function MessageBoard(props) {
  const {onDeleteMessage} = props;
  const [messages, setMessages] = useState([]);
  const [messageText, setMessageText] = useState("");
  //messageText is for storing input message and setMessageText is from when user type input
  function handleAddMessage(e) {
    e.preventDefault();
    if (messageText.trim() === "") {
      return;
    }
    setMessages([...messages,messageText ]);
    setMessageText("");
  }
  function handleDeleteMessage(index) {
    const newMessages = messages.filter((item,messageIndex) => 
      messageIndex !== index);
    //index is an index of a message that we want to delete
    //messageIndex is an index of a message that we want to keep
    //เก็บ new array ที่ filter message ทุกอันที่ไม่ต้องการจะลบ 
    setMessages(newMessages);
  }
  return (
    <div className="app-wrapper">
      <h1 class="app-title">Message board</h1>
      <div class="message-input-container">
        <form onSubmit={handleAddMessage}>
          <label>
            <input
              id="message-text"
              name="message-text"
              type="text"
              placeholder="Enter message here"
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)} //storing user's input
            />
          </label>
          <button className="submit-message-button">Submit</button>
        </form>
      </div>
      <div class="board">
        {messages.map((message, index) => (
          <div className="message" key={index} message ={message.message} onDelete= {onDeleteMessage}> 
          {/* index is for deleting message which require an index to locate the message */}
            {message}
            <button className="delete-button" onClick={() => handleDeleteMessage(index)}>x</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MessageBoard;
