import { useState } from "react";
import Cards from "./Cards";

export default function App() {
  const cards = [
    { id: 1, name: "Atago", image: "atago.png" },
    {
      id: 2,
      name: "August",
      image: "august.png",
    },
    { id: 3, name: "azuma", image: "azuma.png" },
    { id: 4, name: "baltimore", image: "baltimore.png" },
    { id: 5, name: "belfast", image: "belfast.png" },
    { id: 6, name: "bismarck", image: "bismarck.png" },
    { id: 7, name: "enterprise", image: "enterprise.png" },
    { id: 8, name: "eugene", image: "eugene.png" },
    { id: 9, name: "formidable", image: "formidable.png" },
    { id: 10, name: "indomitable", image: "indomitable.png" },
    { id: 11, name: "kearsarge", image: "kearsarge.png" },
    { id: 12, name: "monarch", image: "monarch.png" },
    { id: 13, name: "new jersey", image: "new jersey.png" },
    { id: 14, name: "shinano", image: "shinano.png" },
    { id: 15, name: "taihou", image: "taihou.png" },
    { id: 16, name: "chenhai", image: "chenhai.png" },
  ];

  const [clickedIds, setClickedIds] = useState([]);
  const [currentScore, setCurrentScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [gameCards, setgameCards] = useState(cards);

  const handleCardClick = (id) => {
    if (clickedIds.includes(id)) {
      setGameOver(true);
      setBestScore(currentScore);
      alert("Game telah berakhir");

      setCurrentScore(0);
      setGameOver(false);
      setgameCards(cards);
      setClickedIds([]);
    } else {
      setClickedIds([...clickedIds, id]);
      setCurrentScore(currentScore + 1);
      shuffle(cards);
    }
  };

  function shuffle(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const random = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[random]] = [arr[random], arr[i]];
    }
    setgameCards(arr);
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <h1 className="text-3xl font-bold text-center mb-4">Memory Game</h1>
      <div className="flex justify-center gap-8 mb-8">
        <p className="text-lg">
          Current Score: <span className="font-bold">{currentScore}</span>
        </p>
        <p className="text-lg">
          Best Score: <span className="font-bold">{bestScore}</span>
        </p>
      </div>
      <Cards
        cards={gameCards}
        onClick={handleCardClick}
        clickedIds={clickedIds}
      />
    </div>
  );
}
