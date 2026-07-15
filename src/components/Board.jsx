import Column from "./Column";

export default function Board({
  cards,
  dispatch,
  moveCard,
}) {
  return (
    <div
      style={{
        display: "flex",
        gap: "20px",
      }}
    >
      <Column
        title="To Do"
        column="todo"
        cards={cards}
        dispatch={dispatch}
        moveCard={moveCard}
      />

      <Column
        title="In Progress"
        column="progress"
        cards={cards}
        dispatch={dispatch}
        moveCard={moveCard}
      />

      <Column
        title="Done"
        column="done"
        cards={cards}
        dispatch={dispatch}
        moveCard={moveCard}
      />
    </div>
  );
}