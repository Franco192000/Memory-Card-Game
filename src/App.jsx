import { useEffect, useState } from "react";
import { fetchMultiplePokemon } from "./services/pokermonApi";
import Card from "./components/PokemonCard";

function App() {
  const [cards, setCards] = useState([]);
  const [clickedCards, setClickedCards] = useState([]);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const load = async () => {
      const ids = [1, 4, 7, 25, 39, 52];
      const data = await fetchMultiplePokemon(ids);
      setCards(shuffle(data));
    };

    load();
  }, []);

  const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);

  const handleCardClick = (card) => {
    if (clickedCards.includes(card.id)) {
      setScore(0);
      setClickedCards([]);
    } else {
      setScore((prev) => prev + 1);
      setClickedCards((prev) => [...prev, card.id]);
    }

    setCards((prev) => shuffle(prev));
  };

  return (
    <div>
      <h2>Score: {score}</h2>

      {cards.map((card) => (
        <Card
          key={card.id}
          card={card}
          onClick={handleCardClick}
        />
      ))}
    </div>
  );
}

export default App;