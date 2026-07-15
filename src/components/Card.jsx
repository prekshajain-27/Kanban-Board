import { useState } from "react";

const order = ["todo", "progress", "done"];

export default function Card({ card, dispatch, moveCard }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(card.title);

  const saveEdit = () => {
    dispatch({
      type: "EDIT_CARD",
      payload: {
        id: card.id,
        title,
      },
    });

    setEditing(false);
  };

  const deleteCard = () => {
    if (window.confirm("Delete this card?")) {
      dispatch({
        type: "DELETE_CARD",
        payload: card.id,
      });
    }
  };

  const move = (dir) => {
    const index = order.indexOf(card.column);
    const newIndex = index + dir;

    if (newIndex < 0 || newIndex > 2) return;

    moveCard(card.id, order[newIndex]);
  };

  return (
    <div
      style={{
        background: "#fff",
        padding: "10px",
        marginBottom: "10px",
        borderRadius: "8px",
      }}
    >
      {editing ? (
        <>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button onClick={saveEdit}>Save</button>
        </>
      ) : (
        <>
          <h4>{card.title}</h4>

          <button onClick={() => setEditing(true)}>
            Edit
          </button>

          <button onClick={deleteCard}>
            Delete
          </button>

          <br /><br />

          <button onClick={() => move(-1)}>
            ←
          </button>
-
          <button onClick={() => move(1)}>
            →
          </button>
        </>
      )}
    </div>
  );
}