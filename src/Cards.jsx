export default function Cards({ cards, onClick }) {
  return (
    <div className="grid grid-cols-4 gap-4 max-w-3xl mx-auto">
      {cards.map((card) => (
        <li
          key={card.id}
          onClick={() => onClick(card.id)}
          className="list-none bg-gray-800 rounded-xl p-3 flex flex-col items-center gap-2 cursor-pointer hover:bg-gray-700"
        >
          <img
            src={card.image}
            alt={card.name}
            className="w-full rounded-lg object-cover"
          />
          <p className="text-sm font-semibold capitalize">{card.name}</p>
        </li>
      ))}
    </div>
  );
}
