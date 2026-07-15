import Card from "./Card";
import AddCard from "./AddCard";

export default function Column({
  title,
  column,
  cards,
 dispatch,
  moveCard,
}) {
  const columnCards = cards.filter(
    (card) => card.column === column
  );

  return (
    <div
      style={{
        flex: 1,
        background: "#f4f4f4",
        padding: "15px",
        borderRadius: "10px",
      }}
    >
      <h2>
        {title} ({columnCards.length})
      </h2>

      {columnCards.map((card) => (
        <Card
          key={card.id}
          card={card}
          dispatch={dispatch}
          moveCard={moveCard}
        />
      ))}

      <AddCard
        column={column}
        dispatch={dispatch}
      />
    </div>
  );
}