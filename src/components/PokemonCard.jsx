function Card({ card, onClick }) {
  return (
    <img
      src={card.image}
      alt={card.name}
      width="100"
      onClick={() => onClick(card)}
      style={{ cursor: "pointer" }}
    />
  );
}

export default Card;