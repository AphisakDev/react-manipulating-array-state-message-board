function messageCard(props) {
    const { message , onDelete} = props;
    return (
    <div class="board">
    <div className="message">
      <h1>{message}</h1>
      <button className="delete-button" onClick={onDelete}>x</button>
    </div>
  </div>
  );
}

export default messageCard;